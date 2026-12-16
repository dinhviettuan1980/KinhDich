"""Mạng lưới Tam Phủ Công Đồng – Tứ Phủ Vạn Linh (đề cử, khảo sát, đồng thuận) và trang quản trị."""
from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..models import NOMINATION_STATUSES, ROLES, Nomination, Temple, User
from ..security import check_csrf
from ..web import current_user, flash, render, require_admin, require_user, u

router = APIRouter(dependencies=[Depends(current_user)])


@router.get("/mang-luoi")
def network(request: Request, db: Session = Depends(get_db)):
    hub = db.scalars(select(Temple).where(Temple.network_status == "hat_nhan").order_by(Temple.sort)).all()
    cluster = db.scalars(select(Temple).where(Temple.network_status != "hat_nhan").order_by(Temple.sort)).all()
    noms = db.scalars(select(Nomination).where(Nomination.status != "tu_choi").order_by(Nomination.id)).all()
    return render(request, "network/index.html", {"hub": hub, "cluster": cluster, "noms": noms,
                                                  "statuses": NOMINATION_STATUSES})


@router.get("/mang-luoi/gioi-thieu")
def nominate_form(request: Request, user: User = Depends(require_user), db: Session = Depends(get_db)):
    return render(request, "network/nominate.html", {})


@router.post("/mang-luoi/gioi-thieu", dependencies=[Depends(check_csrf)])
def nominate(request: Request, name: str = Form(...), kind: str = Form("đền"), address: str = Form(""),
             keeper_name: str = Form(""), contact: str = Form(""), reason: str = Form(""),
             user: User = Depends(require_user), db: Session = Depends(get_db)):
    if not name.strip():
        raise HTTPException(400, "Cần nhập tên điểm thờ")
    db.add(Nomination(name=name.strip()[:160], kind=kind.strip()[:40] or "đền", address=address.strip()[:255],
                      keeper_name=keeper_name.strip()[:160], contact=contact.strip()[:120], reason=reason.strip()[:2000],
                      from_temple_id=user.temple_id, created_by_id=user.id))
    db.commit()
    flash(request, "Đã gửi phiếu giới thiệu. Đội dự án sẽ liên hệ khảo sát; điểm thờ được giới thiệu tự quyết định tham gia.")
    return RedirectResponse(u("/mang-luoi"), 303)


# ---------- Quản trị ----------

@router.get("/quan-tri")
def admin_home(request: Request, user: User = Depends(require_admin), db: Session = Depends(get_db)):
    users = db.scalars(select(User).order_by(User.role, User.id)).all()
    temples = db.scalars(select(Temple).order_by(Temple.sort)).all()
    noms = db.scalars(select(Nomination).order_by(Nomination.id.desc())).all()
    return render(request, "admin/index.html", {"users": users, "temples": temples, "noms": noms, "roles": ROLES,
                                                "nstatuses": NOMINATION_STATUSES})


@router.post("/quan-tri/nguoi-dung/{uid}", dependencies=[Depends(check_csrf)])
def admin_user(request: Request, uid: int, role: str = Form(...), temple_id: str = Form(""), is_backup: str = Form(""),
               active: str = Form(""), user: User = Depends(require_admin), db: Session = Depends(get_db)):
    target = db.get(User, uid)
    if not target or role not in ROLES:
        raise HTTPException(400)
    if target.id == user.id and role != "admin":
        raise HTTPException(400, "Không thể tự bỏ quyền quản trị của chính mình")
    target.role = role
    target.temple_id = int(temple_id) if temple_id.isdigit() and role in ("keeper", "coordinator") else None
    target.is_backup = is_backup == "1"
    target.active = active == "1" or target.id == user.id
    db.commit()
    flash(request, f"Đã cập nhật {target.name}.")
    return RedirectResponse(u("/quan-tri"), 303)


@router.post("/quan-tri/de-cu/{nid}", dependencies=[Depends(check_csrf)])
def admin_nomination(request: Request, nid: int, status: str = Form(...), survey_note: str = Form(""),
                     user: User = Depends(require_admin), db: Session = Depends(get_db)):
    n = db.get(Nomination, nid)
    if not n or status not in NOMINATION_STATUSES:
        raise HTTPException(400)
    n.status = status
    n.survey_note = survey_note.strip()[:2000]
    if status == "chinh_thuc" and not n.temple_id:
        import re
        import unicodedata
        base = re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", n.name.replace("đ", "d").replace("Đ", "D"))
                      .encode("ascii", "ignore").decode().lower()).strip("-") or f"diem-tho-{n.id}"
        slug, i = base, 2
        while db.scalar(select(Temple).where(Temple.slug == slug)):
            slug, i = f"{base}-{i}", i + 1
        t = Temple(slug=slug, name=n.name, kind=n.kind, address=n.address, tagline="Điểm thờ trong mạng lưới.",
                   network_status="thanh_vien", introduced_by_id=n.from_temple_id, services_open=False,
                   history="Hồ sơ đang được thu thập cùng nhà đền.")
        db.add(t)
        db.flush()
        n.temple_id = t.id
        flash(request, f"Đã tạo hồ sơ điểm thờ \"{t.name}\" (chưa mở nhận yêu cầu — nhà đền tự bật khi sẵn sàng).")
    db.commit()
    flash(request, "Đã cập nhật phiếu đề cử.")
    return RedirectResponse(u("/quan-tri#de-cu"), 303)
