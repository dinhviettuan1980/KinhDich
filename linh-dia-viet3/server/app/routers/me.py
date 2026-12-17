"""Màn 09–11: Tâm nguyện, Dâng lễ – Dịch vụ từ xa, Đồng hành – Công đức; chi tiết yêu cầu."""
from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import services as S
from ..db import get_db
from ..models import (SERVICE_KINDS, WISH_TOPICS, Contribution, Favorite, Question, ServiceRequest, Shrine,
                      Subscription, User)
from ..security import check_csrf, rate_limit
from ..web import current_user, flash, render, require_user, u

router = APIRouter()


def _service_shrines(db: Session) -> list[Shrine]:
    return [s for s in S.all_shrines(db) if s.services_enabled and s.is_managed]


@router.get("/tam-nguyen")
def wish_form(request: Request, diem: str = "LDV-001", db: Session = Depends(get_db),
              user: User | None = Depends(current_user)):
    return render(request, "wish.html", {"shrines": _service_shrines(db), "diem": diem, "topics": WISH_TOPICS,
                                         "nav": "home"})


@router.get("/dang-le")
def offer_form(request: Request, loai: str = "", diem: str = "LDV-001", db: Session = Depends(get_db),
               user: User | None = Depends(current_user)):
    kinds = {k: v for k, v in SERVICE_KINDS.items() if k != "tam_nguyen"}
    return render(request, "offer.html", {"shrines": _service_shrines(db), "diem": diem, "kinds": kinds,
                                          "loai": loai if loai in kinds else "", "nav": "home"})


@router.post("/yeu-cau", dependencies=[Depends(check_csrf), Depends(rate_limit("yeu-cau", 10, 600))])
async def submit(request: Request, db: Session = Depends(get_db), user: User = Depends(require_user)):
    form = await request.form()
    kind = str(form.get("kind", ""))
    if kind not in SERVICE_KINDS:
        raise HTTPException(400, "Loại dịch vụ không hợp lệ")
    shrine = S.shrine_by_code(db, str(form.get("diem", "")))
    topics = [t for t in form.getlist("topics") if t in WISH_TOPICS]
    r = S.create_request(db, user, shrine, kind, topics, str(form.get("so_name", "")), str(form.get("content", "")),
                         form.get("consent") == "1", str(form.get("wanted_date", "")))
    flash(request, "Đã gửi đăng ký {code}. Nhà đền sẽ xác nhận chi phí và thời gian.", code=r.code)
    return RedirectResponse(u(f"/yeu-cau/{r.code}"), 303)


def _get_request(db: Session, code: str, user: User) -> ServiceRequest:
    r = db.scalar(select(ServiceRequest).filter_by(code=code))
    if not r or not (r.user_id == user.id or user.can_manage_services(r.shrine)):
        raise HTTPException(404, "Không tìm thấy yêu cầu")
    return r


@router.get("/yeu-cau/{code}")
def request_detail(code: str, request: Request, db: Session = Depends(get_db), user: User = Depends(require_user)):
    r = _get_request(db, code, user)
    return render(request, "request.html", {"r": r, "step": S.flow_index(r.status), "is_owner": r.user_id == user.id,
                                            "can_manage": user.can_manage_services(r.shrine), "nav": "me"})


@router.post("/yeu-cau/{code}/chuyen", dependencies=[Depends(check_csrf)])
def request_move(code: str, request: Request, to: str = Form(...), note: str = Form(""), fee: str = Form(""),
                 db: Session = Depends(get_db), user: User = Depends(require_user)):
    r = _get_request(db, code, user)
    fee_v = int(fee.replace(".", "").replace(",", "")) if fee.strip().replace(".", "").replace(",", "").isdigit() else None
    S.transition(db, r, user, to, note or None, fee_v)
    from ..i18n import req_lang, t
    flash(request, "Đã cập nhật: {status}", status=t(req_lang(request), r.status_label))
    return RedirectResponse(u(f"/yeu-cau/{r.code}"), 303)


@router.post("/yeu-cau/{code}/xoa-rieng-tu", dependencies=[Depends(check_csrf)])
def request_purge(code: str, request: Request, db: Session = Depends(get_db), user: User = Depends(require_user)):
    r = _get_request(db, code, user)
    if r.user_id != user.id:
        raise HTTPException(403, "Chỉ người gửi được xóa")
    r.so_name = r.content = None
    r.purged = True
    db.commit()
    flash(request, "Đã xóa nội dung tâm nguyện và họ tên trên sớ.")
    return RedirectResponse(u(f"/yeu-cau/{r.code}"), 303)


# ---------- 11. Đồng hành – Công đức ----------
@router.get("/dong-hanh")
def companion(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    ctx = {"nav": "me", "central": S.shrine_by_code(db, "LDV-001")}
    if user:
        ctx["favs"] = db.scalars(select(Favorite).filter_by(user_id=user.id)).all()
        subs = db.scalars(select(Subscription).filter_by(user_id=user.id)).all()
        ctx["subs"] = subs
        ctx["my_cal"] = [i for i in S.upcoming(db, shrine_ids={x.shrine_id for x in subs}) if i["kind"] != "le_ky"] if subs else []
        ctx["reqs"] = db.scalars(select(ServiceRequest).filter_by(user_id=user.id).order_by(ServiceRequest.id.desc())).all()
        ctx["contribs"] = db.scalars(select(Contribution).filter_by(user_id=user.id).order_by(Contribution.id.desc())).all()
        ctx["questions"] = db.scalars(select(Question).filter_by(user_id=user.id).order_by(Question.id.desc())).all()
    return render(request, "companion.html", ctx)


@router.post("/dong-hanh/dong-gop", dependencies=[Depends(check_csrf), Depends(rate_limit("dong-gop", 10, 600))])
def contribute(request: Request, title: str = Form(...), body: str = Form(...), link: str = Form(""),
               diem: str = Form(""), db: Session = Depends(get_db), user: User = Depends(require_user)):
    shrine = S.shrine_by_code(db, diem) if diem else None
    db.add(Contribution(user_id=user.id, shrine_id=shrine.id if shrine else None, title=title.strip()[:255],
                        body=body.strip()[:5000], link=link.strip()[:500] or None))
    db.commit()
    flash(request, "Cảm ơn quý khách đã đóng góp tư liệu. Ban biên tập sẽ rà soát trước khi công bố.")
    return RedirectResponse(u("/dong-hanh") + "#dong-gop", 303)


@router.post("/dong-hanh/hoi", dependencies=[Depends(check_csrf), Depends(rate_limit("hoi", 10, 600))])
def ask_temple(request: Request, text: str = Form(...), db: Session = Depends(get_db), user: User = Depends(require_user)):
    central = S.shrine_by_code(db, "LDV-001")
    db.add(Question(user_id=user.id, shrine_id=central.id, text=text.strip()[:1000]))
    db.commit()
    flash(request, "Đã gửi tới ban quản lý nhà đền.")
    return RedirectResponse(u("/dong-hanh") + "#ket-noi", 303)
