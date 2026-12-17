"""Tiện ích dùng chung cho giao diện web: template, phiên đăng nhập, quyền, flash, tìm kiếm không dấu."""
import re
import unicodedata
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
from .models import FESTIVAL_KIND, HERITAGE_KINDS, SERVICE_KINDS, STATUS, VERIFY, WISH_TOPICS, FLOW, User
from .security import csrf_token

templates = Jinja2Templates(directory=str(BASE_DIR / "templates"))


def u(path: str = "/") -> str:
    return get_settings().prefix + (path if path.startswith("/") else "/" + path)


@lru_cache(maxsize=128)
def asset(path: str) -> str:
    f = BASE_DIR / path.lstrip("/")
    v = int(f.stat().st_mtime) if f.exists() else 0
    return f"{u(path)}?v={v}"


def plain(s: str | None) -> str:
    """Bỏ dấu, chữ thường: 'Đền Độc Bộ' → 'den doc bo'."""
    s = unicodedata.normalize("NFD", (s or "").replace("đ", "d").replace("Đ", "D"))
    return re.sub(r"\s+", " ", "".join(c for c in s if unicodedata.category(c) != "Mn").lower()).strip()


def matches(query: str, *fields: str | None) -> bool:
    hay = plain(" ".join(f or "" for f in fields))
    return all(w in hay for w in plain(query).split())


def fmt_vnd(n: int | None) -> str:
    return "" if n is None else f"{n:,}".replace(",", ".") + " ₫"


def fmt_local(dt: datetime | None, fmt: str = "%H:%M %d/%m/%Y") -> str:
    if not dt:
        return ""
    if dt.tzinfo is None:
        from datetime import timezone
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(ZoneInfo(get_settings().default_timezone)).strftime(fmt)


def fmt_date(d: date | None) -> str:
    if not d:
        return ""
    lu = lunar.solar_to_lunar(d)
    thu = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"][d.weekday()]
    return f"{thu}, {d.strftime('%d/%m/%Y')} ({lu.short()})"


def paragraphs(text: str | None) -> Markup:
    if not text:
        return Markup("")
    blocks = [b.strip() for b in str(text).split("\n\n") if b.strip()]
    return Markup("".join(f"<p>{escape(b).replace(chr(10), Markup('<br>'))}</p>" for b in blocks))


def today_local() -> date:
    return datetime.now(ZoneInfo(get_settings().default_timezone)).date()


def source_link(src: str | None) -> Markup:
    if not src:
        return Markup("")
    if src.startswith("http"):
        short = re.sub(r"^https?://(www\.)?", "", src)[:48]
        return Markup(f'<a href="{escape(src)}" target="_blank" rel="noopener">{escape(short)}</a>')
    return escape(src)


class LoginRequired(Exception):
    pass


def flash(request: Request, msg: str, kind: str = "ok", **kw) -> None:
    from .i18n import req_lang, t
    request.session.setdefault("flash", []).append([kind, t(req_lang(request), msg, **kw)])


def pop_flash(request: Request) -> list:
    return request.session.pop("flash", [])


templates.env.globals.update(
    u=u, asset=asset, fmt_vnd=fmt_vnd, fmt_local=fmt_local, fmt_date=fmt_date, today_local=today_local,
    settings=get_settings, pop_flash=pop_flash, source_link=source_link, VERIFY=VERIFY, HERITAGE_KINDS=HERITAGE_KINDS,
    SERVICE_KINDS=SERVICE_KINDS, STATUS=STATUS, FLOW=FLOW, WISH_TOPICS=WISH_TOPICS, FESTIVAL_KIND=FESTIVAL_KIND)
templates.env.filters["paras"] = paragraphs


def render(request: Request, name: str, ctx: dict | None = None, status_code: int = 200):
    from functools import partial

    from .i18n import LANGS, fmt_date as i18n_date, req_lang, t
    ctx = dict(ctx or {})
    lang = req_lang(request)
    ctx.update(lang=lang, LANGS=LANGS, _=partial(t, lang), fmt_date=partial(i18n_date, lang))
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


def require_editor(user: User = Depends(require_user)) -> User:
    if not user.is_editor:
        raise HTTPException(403, "Chỉ dành cho ban quản lý di tích và quản trị")
    return user


def require_admin(user: User = Depends(require_user)) -> User:
    if not user.is_admin:
        raise HTTPException(403, "Chỉ dành cho quản trị nền tảng")
    return user
