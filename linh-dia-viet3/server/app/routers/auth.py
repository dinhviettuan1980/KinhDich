from datetime import datetime, timezone

from fastapi import APIRouter, Depends, Form, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_db
from ..models import User
from ..security import check_csrf, hash_password, rate_limit, verify_password
from ..web import current_user, flash, render, u

router = APIRouter()
DEMO = [("khach@demo", "Khách lễ"), ("banquanly@demo", "Ban quản lý xã TVV"), ("bientap@demo", "Biên tập mạng lưới")]


def _safe_next(nxt: str) -> str:
    return nxt if nxt.startswith(u("/")) and not nxt.startswith("//") else u("/")


def _login(request: Request, db: Session, user: User, nxt: str):
    request.session.pop("chat", None)
    request.session["uid"] = user.id
    user.last_login = datetime.now(timezone.utc)
    db.commit()
    return RedirectResponse(_safe_next(nxt), 303)


@router.get("/dang-nhap")
def login_page(request: Request, next: str = "", user: User | None = Depends(current_user)):
    return render(request, "login.html", {"next": next, "demo": DEMO if get_settings().demo_login else [], "nav": "me"})


@router.post("/dang-nhap", dependencies=[Depends(check_csrf), Depends(rate_limit("login", 10, 300))])
def login(request: Request, username: str = Form(...), password: str = Form(...), next: str = Form(""),
          db: Session = Depends(get_db)):
    user = db.scalar(select(User).filter_by(username=username.strip()))
    if not user or not user.active or not verify_password(password, user.password_hash):
        flash(request, "Sai tên đăng nhập hoặc mật khẩu", "err")
        return RedirectResponse(u("/dang-nhap") + (f"?next={next}" if next else ""), 303)
    return _login(request, db, user, next)


@router.post("/dang-nhap/demo", dependencies=[Depends(check_csrf)])
def login_demo(request: Request, username: str = Form(...), next: str = Form(""), db: Session = Depends(get_db)):
    if not get_settings().demo_login or username not in {d for d, _ in DEMO}:
        flash(request, "Tài khoản demo đã tắt", "err")
        return RedirectResponse(u("/dang-nhap"), 303)
    user = db.scalar(select(User).filter_by(username=username))
    return _login(request, db, user, next or (u("/quan-tri") if user.is_editor else u("/dong-hanh")))


@router.get("/dang-ky")
def register_page(request: Request, user: User | None = Depends(current_user)):
    return render(request, "register.html", {"nav": "me"})


@router.post("/dang-ky", dependencies=[Depends(check_csrf), Depends(rate_limit("register", 5, 600))])
def register(request: Request, username: str = Form(...), password: str = Form(...), full_name: str = Form(""),
             db: Session = Depends(get_db)):
    username = username.strip().lower()
    if len(username) < 3 or len(password) < 6:
        flash(request, "Tên đăng nhập ≥ 3 ký tự, mật khẩu ≥ 6 ký tự", "err")
        return RedirectResponse(u("/dang-ky"), 303)
    if db.scalar(select(User).filter_by(username=username)):
        flash(request, "Tên đăng nhập đã có người dùng", "err")
        return RedirectResponse(u("/dang-ky"), 303)
    user = User(username=username[:50], password_hash=hash_password(password), role="Viewer",
                full_name=full_name.strip()[:255] or None)
    db.add(user)
    db.commit()
    flash(request, "Đã tạo tài khoản.")
    return _login(request, db, user, u("/dong-hanh"))


@router.post("/dang-xuat", dependencies=[Depends(check_csrf)])
def logout(request: Request):
    request.session.clear()
    return RedirectResponse(u("/"), 303)
