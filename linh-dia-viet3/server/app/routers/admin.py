"""Màn 12: Hệ thống quản trị theo địa phương.

Admin: toàn mạng lưới. Editor có cổng: chỉ di tích, yêu cầu, câu hỏi của cổng mình.
Editor không cổng (biên tập mạng lưới): sửa hồ sơ công khai, duyệt đóng góp; KHÔNG xem dữ liệu khách lễ.
"""
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import services as S
from ..db import get_db
from ..models import ROLES, VERIFY, Contribution, Portal, Question, ServiceRequest, Shrine, User
from ..security import check_csrf, hash_password
from ..web import flash, render, require_admin, require_editor, u

router = APIRouter(prefix="/quan-tri")


def _scope_shrines(db: Session, user: User) -> list[Shrine]:
    allsh = S.all_shrines(db)
    if user.is_admin or user.portal_id is None:
        return allsh
    return [s for s in allsh if s.portal_id == user.portal_id]


def _service_scope(db: Session, user: User):
    """Yêu cầu dịch vụ + câu hỏi trong phạm vi (dữ liệu nội bộ, phân vùng theo cổng)."""
    reqs = db.scalars(select(ServiceRequest).order_by(ServiceRequest.id.desc())).all()
    qs = db.scalars(select(Question).order_by(Question.id.desc())).all()
    reqs = [r for r in reqs if user.can_manage_services(r.shrine)]
    qs = [q for q in qs if q.shrine and user.can_manage_services(q.shrine)]
    return reqs, qs


@router.get("")
def dashboard(request: Request, db: Session = Depends(get_db), user: User = Depends(require_editor)):
    shrines = _scope_shrines(db, user)
    reqs, qs = _service_scope(db, user)
    contribs = db.scalars(select(Contribution).order_by(Contribution.id.desc())).all()
    if not (user.is_admin or user.portal_id is None):
        ids = {s.id for s in shrines}
        contribs = [c for c in contribs if c.shrine_id in ids]
    stats = {
        "shrines": len(shrines), "coords": sum(s.has_coords for s in shrines),
        "open_reqs": sum(r.status not in S.CLOSED for r in reqs), "done": sum(r.status == "hoan_thanh" for r in reqs),
        "fees": sum(r.fee or 0 for r in reqs if r.status == "hoan_thanh"),
        "unanswered": sum(q.answer is None for q in qs), "contribs": sum(c.status == "moi" for c in contribs),
    }
    portals = db.scalars(select(Portal)).all()
    return render(request, "admin/dashboard.html", {
        "stats": stats, "reqs": reqs[:20], "qs": qs[:20], "contribs": contribs[:20], "portals": portals,
        "shrines": shrines, "scope_all": user.is_admin or user.portal_id is None, "nav": "me"})


@router.get("/diem-tho/{code}")
def edit_shrine_page(code: str, request: Request, db: Session = Depends(get_db), user: User = Depends(require_editor)):
    s = S.shrine_by_code(db, code)
    if not user.can_edit_shrine(s):
        raise HTTPException(403, "Điểm thờ ngoài phạm vi cổng quản lý của bạn")
    return render(request, "admin/shrine_edit.html", {"s": s, "VERIFY": VERIFY, "nav": "me",
                                                      "portals": db.scalars(select(Portal)).all()})


def _float(v: str) -> float | None:
    try:
        return float(v.replace(",", ".")) if v.strip() else None
    except ValueError:
        raise HTTPException(400, "Tọa độ không hợp lệ")


@router.post("/diem-tho/{code}", dependencies=[Depends(check_csrf)])
def edit_shrine(code: str, request: Request, intro: str = Form(""), phone: str = Form(""), address: str = Form(...),
                lat: str = Form(""), lng: str = Form(""), coord_status: str = Form(""), verify_status: str = Form(...),
                merit_account: str = Form(""), services_enabled: str = Form(""), portal_id: str = Form(""),
                db: Session = Depends(get_db), user: User = Depends(require_editor)):
    s = S.shrine_by_code(db, code)
    if not user.can_edit_shrine(s):
        raise HTTPException(403, "Điểm thờ ngoài phạm vi cổng quản lý của bạn")
    la, ln = _float(lat), _float(lng)
    if (la is None) != (ln is None) or (la is not None and not (8 <= la <= 24 and 102 <= ln <= 110)):
        raise HTTPException(400, "Cần đủ vĩ độ và kinh độ trong lãnh thổ Việt Nam")
    s.intro, s.phone, s.address = intro.strip() or None, phone.strip() or None, address.strip()
    s.lat, s.lng, s.coord_status = la, ln, coord_status.strip() or s.coord_status
    if verify_status in VERIFY:
        s.verify_status = verify_status
    if merit_account.strip() != (s.merit_account or ""):
        s.merit_account = merit_account.strip() or None
        s.merit_verified = False  # đổi tài khoản → mất xác minh, chờ quản trị xác minh lại
    if user.is_admin:
        s.portal_id = int(portal_id) if portal_id.isdigit() else None
        s.services_enabled = services_enabled == "1"
    db.commit()
    flash(request, "Đã lưu hồ sơ điểm thờ.")
    return RedirectResponse(u(f"/quan-tri/diem-tho/{s.code}"), 303)


@router.post("/diem-tho/{code}/xac-minh-cong-duc", dependencies=[Depends(check_csrf)])
def verify_merit(code: str, request: Request, db: Session = Depends(get_db), user: User = Depends(require_admin)):
    s = S.shrine_by_code(db, code)
    s.merit_verified = bool(s.merit_account)
    db.commit()
    flash(request, "Đã xác minh tài khoản công đức." if s.merit_verified else "Chưa có tài khoản để xác minh.")
    return RedirectResponse(u(f"/quan-tri/diem-tho/{s.code}"), 303)


@router.post("/cau-hoi/{qid}", dependencies=[Depends(check_csrf)])
def answer_question(qid: int, request: Request, answer: str = Form(...), db: Session = Depends(get_db),
                    user: User = Depends(require_editor)):
    q = db.get(Question, qid)
    if not q or not q.shrine or not user.can_manage_services(q.shrine):
        raise HTTPException(404, "Không tìm thấy câu hỏi")
    q.answer, q.answered_by, q.answered_at = answer.strip()[:2000], user.id, datetime.now(timezone.utc)
    db.commit()
    flash(request, "Đã trả lời.")
    return RedirectResponse(u("/quan-tri") + "#cau-hoi", 303)


@router.post("/dong-gop/{cid}", dependencies=[Depends(check_csrf)])
def review_contribution(cid: int, request: Request, status: str = Form(...), db: Session = Depends(get_db),
                        user: User = Depends(require_editor)):
    c = db.get(Contribution, cid)
    if not c or status not in ("da_nhan", "khong_dung"):
        raise HTTPException(404, "Không tìm thấy")
    if c.shrine and not user.can_edit_shrine(c.shrine):
        raise HTTPException(403, "Ngoài phạm vi")
    c.status = status
    db.commit()
    return RedirectResponse(u("/quan-tri") + "#dong-gop", 303)


# ---------- Cổng + tài khoản (Admin) ----------
@router.get("/tai-khoan")
def users_page(request: Request, db: Session = Depends(get_db), user: User = Depends(require_admin)):
    return render(request, "admin/users.html", {"users": db.scalars(select(User).order_by(User.id)).all(),
                                                "portals": db.scalars(select(Portal)).all(), "roles": ROLES, "nav": "me"})


@router.post("/tai-khoan", dependencies=[Depends(check_csrf)])
def create_user(request: Request, username: str = Form(...), password: str = Form(...), role: str = Form("Viewer"),
                full_name: str = Form(""), portal_id: str = Form(""), db: Session = Depends(get_db),
                user: User = Depends(require_admin)):
    if role not in ROLES or len(password) < 6 or db.scalar(select(User).filter_by(username=username.strip())):
        flash(request, "Dữ liệu không hợp lệ hoặc tên đăng nhập đã tồn tại", "err")
    else:
        db.add(User(username=username.strip()[:50], password_hash=hash_password(password), role=role,
                    full_name=full_name.strip() or None, portal_id=int(portal_id) if portal_id.isdigit() else None))
        db.commit()
        flash(request, "Đã tạo tài khoản.")
    return RedirectResponse(u("/quan-tri/tai-khoan"), 303)


@router.post("/tai-khoan/{uid}/khoa", dependencies=[Depends(check_csrf)])
def toggle_user(uid: int, request: Request, db: Session = Depends(get_db), user: User = Depends(require_admin)):
    t = db.get(User, uid)
    if not t or t.id == user.id:
        raise HTTPException(400, "Không thể khóa tài khoản này")
    t.active = not t.active
    db.commit()
    return RedirectResponse(u("/quan-tri/tai-khoan"), 303)


@router.post("/cong", dependencies=[Depends(check_csrf)])
def create_portal(request: Request, name: str = Form(...), authority: str = Form(...), slug: str = Form(...),
                  db: Session = Depends(get_db), user: User = Depends(require_admin)):
    from ..seed import slugify
    sl = slugify(slug or name)
    if db.scalar(select(Portal).filter_by(slug=sl)):
        flash(request, "Mã cổng đã tồn tại", "err")
    else:
        db.add(Portal(slug=sl, name=name.strip(), authority=authority.strip(), is_open=True))
        db.commit()
        flash(request, "Đã mở cổng mới. Gán điểm thờ vào cổng trong trang sửa từng điểm thờ.")
    return RedirectResponse(u("/quan-tri") + "#cong", 303)


@router.post("/cong/{pid}/dong-mo", dependencies=[Depends(check_csrf)])
def toggle_portal(pid: int, request: Request, db: Session = Depends(get_db), user: User = Depends(require_admin)):
    p = db.get(Portal, pid) or (_ for _ in ()).throw(HTTPException(404))
    p.is_open = not p.is_open
    db.commit()
    return RedirectResponse(u("/quan-tri") + "#cong", 303)
