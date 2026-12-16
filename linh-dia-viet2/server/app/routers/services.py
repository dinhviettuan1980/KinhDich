"""Bốn nhóm dịch vụ từ xa (VẤN HẦU • DÂNG LỄ • TÂM NGUYỆN • CÔNG ĐỨC) và theo dõi yêu cầu của khách."""
from datetime import date

from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import FileResponse, RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import services, vietqr
from ..config import get_settings
from ..db import get_db
from ..models import (DANG_LE_FORMS, DATE_HINTS, PAYMENT, TAM_NGUYEN_KINDS, VAN_HAU_NEEDS, ServiceRequest, Temple,
                      User)
from ..security import check_csrf, rate_limit
from ..web import can_manage, current_user, flash, render, require_user, today_local, u

router = APIRouter(dependencies=[Depends(current_user)])


def _open_temples(db: Session):
    return db.scalars(select(Temple).where(Temple.services_open.is_(True)).order_by(Temple.sort)).all()


def _pick_temple(db: Session, temple_id: int) -> Temple:
    t = db.get(Temple, temple_id)
    if not t or not t.services_open:
        raise HTTPException(400, "Điểm thờ này chưa mở nhận yêu cầu từ xa")
    return t


def _parse_date(s: str) -> date | None:
    try:
        return date.fromisoformat(s) if s else None
    except ValueError:
        return None


def _ctx(db, request, **kw):
    sel = request.query_params.get("d")
    temples = _open_temples(db)
    chosen = next((t for t in temples if t.slug == sel), temples[0] if temples else None)
    return {"temples": temples, "chosen": chosen, "today": today_local(), **kw}


@router.get("/dich-vu")
def services_home(request: Request):
    return render(request, "services/index.html")


@router.get("/dich-vu/van-hau")
def van_hau_form(request: Request, db: Session = Depends(get_db)):
    return render(request, "services/van_hau.html", _ctx(db, request, needs=VAN_HAU_NEEDS))


@router.get("/dich-vu/dang-le")
def dang_le_form(request: Request, db: Session = Depends(get_db)):
    return render(request, "services/dang_le.html", _ctx(db, request, forms=DANG_LE_FORMS, hints=DATE_HINTS,
                                                        form_sel=request.query_params.get("hinh-thuc", "")))


@router.get("/dich-vu/tam-nguyen")
def tam_nguyen_form(request: Request, db: Session = Depends(get_db)):
    return render(request, "services/tam_nguyen.html", _ctx(db, request, kinds=TAM_NGUYEN_KINDS))


@router.post("/dich-vu/gui", dependencies=[Depends(check_csrf), Depends(rate_limit("request", 20, 600))])
async def submit(request: Request, db: Session = Depends(get_db), user: User = Depends(require_user)):
    f = await request.form()
    type_ = f.get("type", "")
    if type_ not in ("van_hau", "dang_le", "tam_nguyen"):
        raise HTTPException(400, "Loại yêu cầu không hợp lệ")
    t = _pick_temple(db, int(f.get("temple_id") or 0))
    private_text = (f.get("private_text") or "").strip()[:3000]
    consent = f.get("private_consent") == "1"
    back = u({"van_hau": "/dich-vu/van-hau", "dang_le": "/dich-vu/dang-le", "tam_nguyen": "/dich-vu/tam-nguyen"}[type_])
    if private_text and not consent:
        flash(request, "Vui lòng đánh dấu đồng ý để nhà đền được đọc nội dung riêng tư của bạn.", "err")
        return RedirectResponse(back, 303)
    pdate = _parse_date(f.get("preferred_date", ""))
    if pdate and pdate < today_local():
        flash(request, "Ngày dự kiến không được ở quá khứ.", "err")
        return RedirectResponse(back, 303)
    req = ServiceRequest(type=type_, temple_id=t.id, user_id=user.id, code=services.new_code(db, type_),
                         contact_name=(f.get("contact_name") or user.name).strip()[:120],
                         contact_phone=(f.get("contact_phone") or user.phone).strip()[:30],
                         preferred_date=pdate, preferred_slot=(f.get("preferred_slot") or "").strip()[:40],
                         private_text=private_text, private_consent=consent and bool(private_text),
                         allow_media=f.get("allow_media") == "1")
    if type_ == "van_hau":
        req.needs = [n for n in f.getlist("needs") if n in VAN_HAU_NEEDS]
        if not pdate:
            flash(request, "Vui lòng chọn ngày dự kiến vấn hầu.", "err")
            return RedirectResponse(back, 303)
    elif type_ == "dang_le":
        sub = f.get("subtype", "")
        if sub not in DANG_LE_FORMS:
            flash(request, "Vui lòng chọn hình thức đăng ký.", "err")
            return RedirectResponse(back, 303)
        req.subtype = sub
        req.date_hint = f.get("date_hint") if f.get("date_hint") in DATE_HINTS else "ngay_khac"
        req.offerings = (f.get("offerings") or "").strip()[:1000]
    else:
        req.subtype = f.get("subtype") if f.get("subtype") in TAM_NGUYEN_KINDS else "loi_cau"
        if not private_text:
            flash(request, "Vui lòng nhập nội dung tâm nguyện hoặc câu hỏi.", "err")
            return RedirectResponse(back, 303)
    db.add(req)
    db.flush()
    services.log(db, req, user, "gui", "Gửi yêu cầu")
    db.commit()
    flash(request, f"Đã gửi yêu cầu {req.code} đến {t.name}. Nhà đền sẽ xem xét và phản hồi.")
    return RedirectResponse(u(f"/yeu-cau/{req.code}"), 303)


@router.get("/dich-vu/cong-duc")
def cong_duc(request: Request, db: Session = Depends(get_db)):
    temples = db.scalars(select(Temple).order_by(Temple.sort)).all()
    sel = request.query_params.get("d")
    t = next((x for x in temples if x.slug == sel), temples[0] if temples else None)
    qr = None
    if t and t.bank_bin and t.bank_account:
        qr = vietqr.svg(vietqr.payload(t.bank_bin, t.bank_account, note="CONG DUC"), scale=5)
    return render(request, "services/cong_duc.html", {"temples": temples, "t": t, "qr": qr})


# ---------- Yêu cầu của tôi ----------

def _own(db: Session, code: str, user: User) -> ServiceRequest:
    req = db.scalar(select(ServiceRequest).where(ServiceRequest.code == code))
    if not req or (req.user_id != user.id and not can_manage(user, req.temple_id)):
        raise HTTPException(404, "Không tìm thấy yêu cầu")
    return req


@router.get("/yeu-cau")
def my_requests(user: User = Depends(require_user)):
    return RedirectResponse(u("/ca-nhan"), 303)


@router.get("/yeu-cau/{code}")
def my_request(request: Request, code: str, db: Session = Depends(get_db), user: User = Depends(require_user)):
    req = _own(db, code, user)
    if req.user_id != user.id:
        return RedirectResponse(u(f"/nha-den/yeu-cau/{code}"), 303)
    return render(request, "services/request.html", {"r": req, "payment": PAYMENT})


@router.post("/yeu-cau/{code}/{action}", dependencies=[Depends(check_csrf)])
def my_request_action(request: Request, code: str, action: str, db: Session = Depends(get_db),
                      user: User = Depends(require_user)):
    req = _own(db, code, user)
    if req.user_id != user.id:
        raise HTTPException(403)
    if action in ("huy", "dong_y"):
        services.customer_action(db, req, user, action)
        flash(request, "Đã hủy yêu cầu." if action == "huy" else "Đã đồng ý phương án của nhà đền.")
    elif action == "da-chuyen":
        if req.payment != "cho":
            raise HTTPException(409, "Yêu cầu không ở trạng thái chờ chuyển khoản")
        req.payment = "khach_bao"
        services.log(db, req, user, "bao_chuyen", "Khách báo đã chuyển khoản trực tiếp cho nhà đền")
        flash(request, "Đã báo nhà đền. Nhà đền sẽ đối soát và xác nhận.")
    elif action == "xoa-rieng-tu":
        services.purge_private(db, req, user, "Khách tự xóa nội dung riêng tư")
        flash(request, "Đã xóa nội dung riêng tư.")
    else:
        raise HTTPException(404)
    db.commit()
    return RedirectResponse(u(f"/yeu-cau/{code}"), 303)


@router.get("/yeu-cau/{code}/anh/{name}")
def evidence(code: str, name: str, db: Session = Depends(get_db), user: User = Depends(require_user)):
    req = _own(db, code, user)
    if name not in (req.evidence or []):
        raise HTTPException(404)
    path = get_settings().data_dir / "evidence" / name
    if not path.exists():
        raise HTTPException(404)
    return FileResponse(path, headers={"Cache-Control": "private, max-age=3600"})
