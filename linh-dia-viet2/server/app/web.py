"""Tiện ích dùng chung: template, phiên đăng nhập, quyền, flash."""
from datetime import date, datetime
from functools import lru_cache
from zoneinfo import ZoneInfo

from fastapi import Depends, HTTPException, Request
from fastapi.templating import Jinja2Templates
from markupsafe import Markup, escape
from sqlalchemy.orm import Session

from . import lunar
from .config import BASE_DIR, get_settings
from .db import get_db
from .models import PHU, User
from .security import csrf_token

templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))


def u(path: str = "/") -> str:
    return get_settings().prefix + (path if path.startswith("/") else "/" + path)


@lru_cache(maxsize=128)
def asset(path: str) -> str:
    f = BASE_DIR / path.lstrip("/")
    v = int(f.stat().st_mtime) if f.exists() else 0
    return f"{u(path)}?v={v}"


def fmt_vnd(n: int | None) -> str:
    return "" if n is None else f"{n:,}".replace(",", ".") + " ₫"


def fmt_local(dt: datetime | None, fmt: str = "%H:%M %d/%m/%Y") -> str:
    if not dt:
        return ""
    return dt.astimezone(ZoneInfo(get_settings().default_timezone)).strftime(fmt)


def fmt_date(d: date | None) -> str:
    if not d:
        return ""
    lu = lunar.solar_to_lunar(d)
    thu = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"][d.weekday()]
    return f"{thu}, {d.strftime('%d/%m/%Y')} ({lu.short()})"


def paragraphs(text: str | None) -> Markup:
    """Văn bản nhiều dòng → các đoạn <p>; giữ an toàn (escape)."""
    if not text:
        return Markup("")
    blocks = [b.strip() for b in str(text).split("\n\n") if b.strip()]
    return Markup("".join(f"<p>{escape(b).replace(chr(10), Markup('<br>'))}</p>" for b in blocks))


def today_local() -> date:
    return datetime.now(ZoneInfo(get_settings().default_timezone)).date()


templates.env.globals.update(u=u, asset=asset, fmt_vnd=fmt_vnd, fmt_local=fmt_local, fmt_date=fmt_date,
                             settings=get_settings, PHU=PHU, today_local=today_local)
templates.env.filters["paras"] = paragraphs


class LoginRequired(Exception):
    pass


def render(request: Request, name: str, ctx: dict | None = None, status_code: int = 200):
    ctx = dict(ctx or {})
    ctx.setdefault("user", getattr(request.state, "user", None))
    ctx["csrf_token"] = csrf_token(request)
    return templates.TemplateResponse(request, name, ctx, status_code=status_code)


def current_user(request: Request, db: Session = Depends(get_db)) -> User | None:
    uid = request.session.get("uid")
    user = db.get(User, uid) if uid else None
    if user is not None and not user.active:
        request.session.clear()
        user = None
    request.state.user = user
    return user


def require_user(user: User | None = Depends(current_user)) -> User:
    if not user:
        raise LoginRequired()
    return user


def require_staff(user: User = Depends(require_user)) -> User:
    if not (user.is_staff or user.is_admin):
        raise HTTPException(403, "Chỉ dành cho thủ nhang, điều phối viên và quản trị")
    return user


def require_admin(user: User = Depends(require_user)) -> User:
    if not user.is_admin:
        raise HTTPException(403, "Chỉ dành cho quản trị viên")
    return user


def can_manage(user: User | None, temple_id: int | None) -> bool:
    if not user:
        return False
    return user.is_admin or (user.is_staff and temple_id is not None and user.temple_id == temple_id)


def flash(request: Request, msg: str, kind: str = "ok") -> None:
    request.session.setdefault("flash", []).append([kind, msg])


def pop_flash(request: Request) -> list:
    return request.session.pop("flash", [])


templates.env.globals.update(pop_flash=pop_flash, can_manage=can_manage)
