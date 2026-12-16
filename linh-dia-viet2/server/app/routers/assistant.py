"""Trợ lý nhà đền: bảng điều hành cho thủ nhang / điều phối viên — phê duyệt yêu cầu, lịch, hồ sơ di sản, đối soát, báo cáo."""
import secrets
from collections import Counter
from datetime import date, timedelta

from fastapi import APIRouter, Depends, File, Form, HTTPException, Request, UploadFile
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import services
from ..config import get_settings
from ..db import get_db
from ..models import (OPEN_STATUSES, PAYMENT, REQUEST_TYPES, STATUSES, Festival, Keeper, OralHistory, ServiceRequest,
                      Temple, User)
from ..security import check_csrf
from ..web import can_manage, flash, render, require_staff, today_local, u

router = APIRouter(prefix="/nha-den")

FILTERS = {
    "can-xu-ly": ("Cần xử lý", ("moi", "dang_xem")),
    "cho-khach": ("Chờ khách phản hồi", ("dieu_chinh",)),
    "da-xac-nhan": ("Đã xác nhận", ("xac_nhan",)),
    "da-dong": ("Đã kết thúc", ("hoan_tat", "tu_choi", "huy")),
}


def _temple_for(db: Session, user: User, request: Request) -> Temple:
    if user.is_admin:
        slug = request.query_params.get("den") or request.session.get("admin_temple") or "phu-chinh"
        t = db.scalar(select(Temple).where(Temple.slug == slug)) or db.scalar(select(Temple).order_by(Temple.sort))
        request.session["admin_temple"] = t.slug
        return t
    return db.get(Temple, user.temple_id)


def _req(db: Session, code: str, user: User) -> ServiceRequest:
    r = db.scalar(select(ServiceRequest).where(ServiceRequest.code == code))
    if not r or not can_manage(user, r.temple_id):
        raise HTTPException(404, "Không tìm thấy yêu cầu")
    return r


@router.get("")
def dashboard(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    services.purge_expired(db)
    t = _temple_for(db, user, request)
    todo = db.scalars(select(ServiceRequest).where(ServiceRequest.temple_id == t.id,
                                                   ServiceRequest.status.in_(("moi", "dang_xem")))
                      .order_by(ServiceRequest.created_at)).all()
    upcoming = db.scalars(select(ServiceRequest).where(ServiceRequest.temple_id == t.id, ServiceRequest.status == "xac_nhan")
                          .order_by(ServiceRequest.confirmed_date)).all()
    staff = db.scalars(select(User).where(User.temple_id == t.id, User.active.is_(True))).all()
    temples = db.scalars(select(Temple).order_by(Temple.sort)).all() if user.is_admin else []
    return render(request, "assistant/dashboard.html", {"t": t, "c": services.staff_counts(db, t.id), "todo": todo,
                                                        "upcoming": upcoming[:5], "staff": staff, "temples": temples})


@router.get("/yeu-cau")
def request_list(request: Request, loc: str = "can-xu-ly", loai: str = "", db: Session = Depends(get_db),
                 user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    label, sts = FILTERS.get(loc, FILTERS["can-xu-ly"])
    stmt = select(ServiceRequest).where(ServiceRequest.temple_id == t.id, ServiceRequest.status.in_(sts))
    if loai in REQUEST_TYPES:
        stmt = stmt.where(ServiceRequest.type == loai)
    rows = db.scalars(stmt.order_by(ServiceRequest.id.desc())).all()
    return render(request, "assistant/requests.html", {"t": t, "rows": rows, "loc": loc, "loai": loai, "filters": FILTERS,
                                                       "types": REQUEST_TYPES})


@router.get("/yeu-cau/{code}")
def request_detail(request: Request, code: str, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    r = _req(db, code, user)
    services.mark_viewed(db, r, user)
    return render(request, "assistant/request.html", {"r": r, "payment": PAYMENT, "moves": services.STAFF_MOVES})


def _int(s: str) -> int | None:
    digits = "".join(ch for ch in (s or "") if ch.isdigit())
    return int(digits) if digits else None


@router.post("/yeu-cau/{code}/xu-ly", dependencies=[Depends(check_csrf)])
async def request_act(request: Request, code: str, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    r = _req(db, code, user)
    f = await request.form()
    action = f.get("action", "")
    if action == "da_nhan":
        if r.payment not in ("cho", "khach_bao"):
            raise HTTPException(409, "Không có khoản cần đối soát")
        r.payment = "da_nhan"
        services.log(db, r, user, "da_nhan", "Nhà đền xác nhận đã nhận chi phí dịch vụ")
        db.commit()
        flash(request, "Đã ghi nhận nhà đền nhận tiền.")
        return RedirectResponse(u(f"/nha-den/yeu-cau/{code}"), 303)
    if action not in services.STAFF_MOVES:
        raise HTTPException(400, "Thao tác không hợp lệ")
    cdate = None
    if f.get("confirmed_date"):
        try:
            cdate = date.fromisoformat(f.get("confirmed_date"))
        except ValueError:
            cdate = None
    services.staff_action(db, r, user, action, note=f.get("note", ""), cost_vnd=_int(f.get("cost_vnd", "")),
                          cost_note=f.get("cost_note", ""), confirmed_date=cdate, confirmed_slot=f.get("confirmed_slot", ""))
    db.commit()
    flash(request, {"xac_nhan": "Đã xác nhận yêu cầu.", "dieu_chinh": "Đã gửi đề nghị điều chỉnh cho khách.",
                    "tu_choi": "Đã từ chối yêu cầu.", "hoan_tat": "Đã xác nhận hoàn tất."}[action])
    return RedirectResponse(u(f"/nha-den/yeu-cau/{code}"), 303)


@router.post("/yeu-cau/{code}/anh", dependencies=[Depends(check_csrf)])
async def request_photo(request: Request, code: str, photo: UploadFile = File(...), db: Session = Depends(get_db),
                        user: User = Depends(require_staff)):
    r = _req(db, code, user)
    if not r.allow_media:
        raise HTTPException(403, "Khách chưa đồng ý nhận ảnh/video xác nhận")
    data = await photo.read(get_settings().max_upload_bytes + 1)
    if len(data) > get_settings().max_upload_bytes:
        raise HTTPException(400, "Ảnh quá lớn")
    ext = {b"\xff\xd8": ".jpg", b"\x89P": ".png"}.get(data[:2])
    if not ext and data[8:12] == b"WEBP":
        ext = ".webp"
    if not ext:
        raise HTTPException(400, "Chỉ nhận ảnh JPG, PNG hoặc WEBP")
    folder = get_settings().data_dir / "evidence"
    folder.mkdir(parents=True, exist_ok=True)
    name = f"{r.code}-{secrets.token_hex(6)}{ext}"
    (folder / name).write_bytes(data)
    r.evidence = [*(r.evidence or []), name]
    services.log(db, r, user, "anh", "Gửi ảnh xác nhận")
    db.commit()
    flash(request, "Đã gửi ảnh xác nhận cho khách.")
    return RedirectResponse(u(f"/nha-den/yeu-cau/{code}"), 303)


@router.get("/lich")
def schedule(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    today = today_local()
    rows = db.scalars(select(ServiceRequest).where(ServiceRequest.temple_id == t.id,
                                                   ServiceRequest.status.in_(("xac_nhan", "dieu_chinh", "dang_xem", "moi")))
                      .order_by(ServiceRequest.confirmed_date, ServiceRequest.preferred_date)).all()
    by_day: dict = {}
    undated = []
    for r in rows:
        d = r.confirmed_date or r.preferred_date
        if d and d >= today - timedelta(days=1):
            by_day.setdefault(d, []).append(r)
        elif not d:
            undated.append(r)
    fests = db.scalars(select(Festival).where((Festival.temple_id == t.id) | (Festival.temple_id.is_(None)))).all()
    return render(request, "assistant/schedule.html", {"t": t, "days": sorted(by_day.items()), "undated": undated,
                                                       "fests": fests})


@router.post("/lich/tiec", dependencies=[Depends(check_csrf)])
def add_festival(request: Request, name: str = Form(...), lunar_month: int = Form(...), lunar_day: int = Form(...),
                 lunar_day_end: str = Form(""), description: str = Form(""), db: Session = Depends(get_db),
                 user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    if not (1 <= lunar_month <= 12 and 1 <= lunar_day <= 30):
        raise HTTPException(400, "Ngày âm lịch không hợp lệ")
    end = _int(lunar_day_end)
    db.add(Festival(temple_id=t.id, name=name.strip()[:200], lunar_month=lunar_month, lunar_day=lunar_day,
                    lunar_day_end=end if end and lunar_day < end <= 30 else None, kind="nha_den",
                    description=description.strip()[:1000], verified=True))
    db.commit()
    flash(request, "Đã thêm ngày lễ của nhà đền vào Lịch tiệc Thánh.")
    return RedirectResponse(u("/nha-den/lich"), 303)


@router.get("/doi-soat")
def reconcile(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    rows = db.scalars(select(ServiceRequest).where(ServiceRequest.temple_id == t.id, ServiceRequest.cost_vnd.is_not(None),
                                                   ServiceRequest.status.in_(("xac_nhan", "hoan_tat")))
                      .order_by(ServiceRequest.id.desc())).all()
    sums = Counter()
    for r in rows:
        sums[r.payment] += r.cost_vnd or 0
    return render(request, "assistant/reconcile.html", {"t": t, "rows": rows, "sums": sums, "payment": PAYMENT})


@router.get("/bao-cao")
def report(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    rows = db.scalars(select(ServiceRequest).where(ServiceRequest.temple_id == t.id)).all()
    by_type = Counter(r.type for r in rows)
    by_status = Counter(r.status for r in rows)
    by_month = Counter(r.created_at.strftime("%m/%Y") for r in rows)
    # Thời gian xác nhận: từ lúc gửi đến lần xác nhận / điều chỉnh / từ chối đầu tiên của nhà đền.
    waits = []
    for r in rows:
        first = next((lg for lg in r.logs if lg.action in ("xac_nhan", "dieu_chinh", "tu_choi")), None)
        if first:
            waits.append((first.at - r.created_at).total_seconds() / 3600)
    waits.sort()
    median = waits[len(waits) // 2] if waits else None
    done = by_status.get("hoan_tat", 0)
    closed_ok = done + by_status.get("xac_nhan", 0)
    customers = len({r.user_id for r in rows})
    return render(request, "assistant/report.html", {
        "t": t, "total": len(rows), "by_type": by_type, "by_status": by_status, "by_month": sorted(by_month.items()),
        "median": median, "done": done, "closed_ok": closed_ok, "customers": customers, "types": REQUEST_TYPES,
        "statuses": STATUSES})


@router.get("/ho-so")
def profile(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    oral = db.scalars(select(OralHistory).where(OralHistory.temple_id == t.id).order_by(OralHistory.id.desc())).all()
    return render(request, "assistant/profile.html", {"t": t, "oral": oral})


@router.post("/ho-so", dependencies=[Depends(check_csrf)])
async def profile_save(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    f = await request.form()
    for field, n in (("tagline", 255), ("address", 255), ("history", 8000), ("architecture", 8000),
                     ("festivals", 8000), ("sources", 4000), ("phone", 30), ("zalo", 30)):
        if field in f:
            setattr(t, field, str(f.get(field)).strip()[:n])
    t.services_open = f.get("services_open") == "1"
    t.verified = f.get("verified") == "1"
    bank_changed = any(str(f.get(k, "")).strip() != (getattr(t, k) or "")
                       for k in ("bank_bin", "bank_name", "bank_account", "bank_owner"))
    for k, n in (("bank_bin", 10), ("bank_name", 80), ("bank_account", 40), ("bank_owner", 160)):
        setattr(t, k, str(f.get(k, "")).strip()[:n])
    if bank_changed:
        t.bank_verified = False  # đổi tài khoản → phải xác minh lại (chỉ quản trị dự án xác minh)
    if user.is_admin:
        t.bank_verified = f.get("bank_verified") == "1"
    db.commit()
    flash(request, "Đã lưu hồ sơ điểm thờ." + (" Tài khoản công đức mới cần được xác minh lại." if bank_changed and not user.is_admin else ""))
    return RedirectResponse(u("/nha-den/ho-so"), 303)


@router.post("/thu-nhang", dependencies=[Depends(check_csrf)])
async def keeper_save(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    f = await request.form()
    kid = _int(f.get("id", ""))
    k = db.get(Keeper, kid) if kid else Keeper(temple_id=t.id)
    if k.temple_id != t.id:
        raise HTTPException(404)
    if f.get("delete") == "1" and kid:
        db.delete(k)
        db.commit()
        flash(request, "Đã xóa hồ sơ.")
        return RedirectResponse(u(f"/diem-tho/{t.slug}/thu-nhang"), 303)
    name = str(f.get("name", "")).strip()
    if not name:
        raise HTTPException(400, "Cần nhập họ tên")
    k.name = name[:160]
    for field, n in (("alias", 120), ("period", 120), ("life", 120), ("contributions", 6000), ("memories", 6000),
                     ("verification", 255), ("verified_by", 160), ("note", 255)):
        setattr(k, field, str(f.get(field, "")).strip()[:n])
    k.current = f.get("current") == "1"
    k.publish_scope = "internal" if f.get("publish_scope") == "internal" else "public"
    if not kid:
        db.add(k)
    db.commit()
    flash(request, "Đã lưu hồ sơ thủ nhang.")
    return RedirectResponse(u(f"/diem-tho/{t.slug}/thu-nhang/{k.id}"), 303)


@router.get("/thu-nhang/{kid}")
def keeper_edit(request: Request, kid: int, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    k = db.get(Keeper, kid) if kid else Keeper(temple_id=t.id, verification="Chờ xác nhận")
    if not k or k.temple_id != t.id:
        raise HTTPException(404)
    return render(request, "assistant/keeper_edit.html", {"t": t, "k": k})


@router.post("/tu-lieu", dependencies=[Depends(check_csrf)])
async def oral_save(request: Request, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    f = await request.form()
    oid = _int(f.get("id", ""))
    o = db.get(OralHistory, oid) if oid else OralHistory(temple_id=t.id)
    if o.temple_id != t.id:
        raise HTTPException(404)
    title = str(f.get("title", "")).strip()
    if not title:
        raise HTTPException(400, "Cần nhập tiêu đề")
    o.title = title[:200]
    o.kind = f.get("kind") if f.get("kind") in ("loi_ke", "hinh_anh", "tu_lieu") else "loi_ke"
    for field, n in (("teller", 160), ("recorded_on", 40), ("content", 20000), ("source", 255), ("rights", 255),
                     ("reviewer", 160)):
        setattr(o, field, str(f.get(field, "")).strip()[:n])
    o.status = f.get("status") if f.get("status") in ("draft", "reviewed", "public") else "draft"
    if o.status == "public" and not o.reviewer:
        o.status = "reviewed" if o.reviewer else "draft"
        flash(request, "Cần ghi người rà soát trước khi công bố tư liệu.", "err")
    kid = _int(f.get("keeper_id", ""))
    o.keeper_id = kid if kid and db.get(Keeper, kid) and db.get(Keeper, kid).temple_id == t.id else None
    if not oid:
        db.add(o)
    db.commit()
    flash(request, "Đã lưu tư liệu.")
    return RedirectResponse(u("/nha-den/ho-so#tu-lieu"), 303)


@router.get("/tu-lieu/{oid}")
def oral_edit(request: Request, oid: int, db: Session = Depends(get_db), user: User = Depends(require_staff)):
    t = _temple_for(db, user, request)
    o = db.get(OralHistory, oid) if oid else OralHistory(temple_id=t.id, kind="loi_ke", status="draft",
                                                         rights="Chưa có văn bản đồng ý sử dụng")
    if not o or o.temple_id != t.id:
        raise HTTPException(404)
    keepers = db.scalars(select(Keeper).where(Keeper.temple_id == t.id).order_by(Keeper.sort)).all()
    return render(request, "assistant/oral_edit.html", {"t": t, "o": o, "keepers": keepers})


__all__ = ["router", "OPEN_STATUSES"]
