from urllib.parse import urlparse

from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_db
from ..models import ServiceRequest, User
from ..security import check_csrf, hash_password, rate_limit, verify_password
from ..seed import DEMO_USERS
from ..web import current_user, flash, render, require_user, u

router = APIRouter()


def _safe_next(nxt: str | None) -> str:
    if not nxt:
        return u("/ca-nhan")
    p = urlparse(nxt)
    if p.scheme or p.netloc or not nxt.startswith(get_settings().prefix + "/"):
        return u("/ca-nhan")
    return nxt


def _login(request: Request, user: User):
    request.session.clear()
    request.session["uid"] = user.id


@router.get("/dang-nhap")
def login_form(request: Request, next: str = "", user=Depends(current_user)):
    demo = DEMO_USERS if get_settings().demo_login else []
    return render(request, "auth/login.html", {"next": next, "demo": demo})


@router.post("/dang-nhap", dependencies=[Depends(check_csrf), Depends(rate_limit("login", 10, 300))])
def login(request: Request, login: str = Form(...), password: str = Form(...), next: str = Form(""),
          db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.login == login.strip().lower()))
    if not user or not user.active or not verify_password(password, user.password_hash):
        flash(request, "Sai tài khoản hoặc mật khẩu.", "err")
        return RedirectResponse(u("/dang-nhap") + (f"?next={next}" if next else ""), 303)
    _login(request, user)
    return RedirectResponse(_safe_next(next), 303)


@router.post("/dang-nhap/demo", dependencies=[Depends(check_csrf)])
def demo_login(request: Request, login: str = Form(...), db: Session = Depends(get_db)):
    if not get_settings().demo_login:
        raise HTTPException(404)
    user = db.scalar(select(User).where(User.login == login, User.demo.is_(True)))
    if not user:
        raise HTTPException(404, "Không có tài khoản demo này")
    _login(request, user)
    flash(request, f"Đang dùng thử với vai trò: {user.name}.")
    return RedirectResponse(u("/nha-den") if user.is_staff else u("/"), 303)


@router.get("/dang-ky")
def register_form(request: Request, next: str = "", user=Depends(current_user)):
    return render(request, "auth/register.html", {"next": next})


@router.post("/dang-ky", dependencies=[Depends(check_csrf), Depends(rate_limit("register", 5, 600))])
def register(request: Request, name: str = Form(...), login: str = Form(...), phone: str = Form(""),
             password: str = Form(...), next: str = Form(""), db: Session = Depends(get_db)):
    login = login.strip().lower()
    if len(password) < 6:
        flash(request, "Mật khẩu cần ít nhất 6 ký tự.", "err")
        return RedirectResponse(u("/dang-ky"), 303)
    if not name.strip() or not login:
        flash(request, "Vui lòng nhập họ tên và email/số điện thoại.", "err")
        return RedirectResponse(u("/dang-ky"), 303)
    if db.scalar(select(User).where(User.login == login)):
        flash(request, "Tài khoản này đã tồn tại, vui lòng đăng nhập.", "err")
        return RedirectResponse(u("/dang-nhap"), 303)
    user = User(login=login, name=name.strip()[:120], phone=phone.strip()[:30] or (login if login[:1].isdigit() else ""),
                password_hash=hash_password(password))
    db.add(user)
    db.commit()
    _login(request, user)
    flash(request, "Đăng ký thành công.")
    return RedirectResponse(_safe_next(next), 303)


@router.post("/dang-xuat", dependencies=[Depends(check_csrf)])
def logout(request: Request):
    request.session.clear()
    return RedirectResponse(u("/"), 303)


@router.get("/ca-nhan")
def profile(request: Request, user: User = Depends(require_user), db: Session = Depends(get_db)):
    reqs = db.scalars(select(ServiceRequest).where(ServiceRequest.user_id == user.id)
                      .order_by(ServiceRequest.id.desc())).all()
    return render(request, "auth/profile.html", {"reqs": reqs})


@router.post("/ca-nhan", dependencies=[Depends(check_csrf)])
def profile_save(request: Request, name: str = Form(...), phone: str = Form(""), user: User = Depends(require_user),
                 db: Session = Depends(get_db)):
    user.name = name.strip()[:120] or user.name
    user.phone = phone.strip()[:30]
    db.merge(user)
    db.commit()
    flash(request, "Đã lưu thông tin.")
    return RedirectResponse(u("/ca-nhan"), 303)
