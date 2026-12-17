"""Đa ngôn ngữ: Tiếng Việt (gốc), English, 한국어, 日本語.

- Khóa dịch là chính câu tiếng Việt (vi không cần bản dịch); thiếu bản dịch → hiện tiếng Việt.
- Chọn ngôn ngữ: ?lang=xx (lưu cookie tvv_lang 1 năm) → cookie → Accept-Language (WebView Android gửi theo
  ngôn ngữ máy) → tiếng Việt.
- Tên riêng (đền, địa danh, nhân vật) giữ nguyên tiếng Việt; nội dung tư liệu dịch trong content_i18n.py.
"""
from datetime import date

from .catalog import CATALOG

LANGS = {"vi": "Tiếng Việt", "en": "English", "ko": "한국어", "ja": "日本語"}
DEFAULT = "vi"
COOKIE = "tvv_lang"


def pick(query: str | None, cookie: str | None, accept: str | None) -> str:
    for v in (query, cookie):
        if v in LANGS:
            return v
    best, best_q = DEFAULT, -1.0
    for part in (accept or "").split(","):
        bits = part.strip().split(";")
        code = bits[0].strip().lower()[:2]
        q = 1.0
        for b in bits[1:]:
            if b.strip().startswith("q="):
                try:
                    q = float(b.strip()[2:])
                except ValueError:
                    q = 0
        if code in LANGS and q > best_q:
            best, best_q = code, q
    return best


def t(lang: str, text: str | None, **kw) -> str:
    if not text:
        return text or ""
    out = text if lang == "vi" else CATALOG.get(text, {}).get(lang, text)
    return out.format(**kw) if kw else out


class LangMiddleware:
    """Đặt scope['state']['lang']; ?lang=xx thì ghi cookie."""

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)
        from urllib.parse import parse_qs
        headers = {k.decode().lower(): v.decode() for k, v in scope.get("headers", [])}
        q = parse_qs(scope.get("query_string", b"").decode()).get("lang", [None])[0]
        cookie = None
        for c in headers.get("cookie", "").split(";"):
            k, _, v = c.strip().partition("=")
            if k == COOKIE:
                cookie = v
        lang = pick(q, cookie, headers.get("accept-language"))
        scope.setdefault("state", {})["lang"] = lang
        set_cookie = q in LANGS and q != cookie

        async def _send(msg):
            if set_cookie and msg["type"] == "http.response.start":
                from .config import get_settings
                path = get_settings().prefix or "/"
                msg.setdefault("headers", []).append(
                    (b"set-cookie", f"{COOKIE}={q}; Path={path}; Max-Age=31536000; SameSite=Lax".encode()))
            await send(msg)

        await self.app(scope, receive, _send)


def req_lang(request) -> str:
    return getattr(request.state, "lang", DEFAULT)


WEEKDAYS = {
    "vi": ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ nhật"],
    "en": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "ko": ["월", "화", "수", "목", "금", "토", "일"],
    "ja": ["月", "火", "水", "木", "金", "土", "日"],
}


def fmt_date(lang: str, d: date | None) -> str:
    if not d:
        return ""
    from . import lunar
    lu = lunar.solar_to_lunar(d)
    wd = WEEKDAYS[lang][d.weekday()]
    leap = {"vi": " nhuận", "en": " (leap)", "ko": "(윤)", "ja": "(閏)"}[lang]
    lm = f"{lu.day}/{lu.month}{leap if lu.leap else ''}"
    if lang == "en":
        return f"{wd}, {d.strftime('%d/%m/%Y')} (lunar {lm})"
    if lang == "ko":
        return f"{d.year}년 {d.month}월 {d.day}일 ({wd}) · 음력 {lu.month}월 {lu.day}일{'(윤)' if lu.leap else ''}"
    if lang == "ja":
        return f"{d.year}年{d.month}月{d.day}日（{wd}）· 旧暦{lu.month}月{lu.day}日{'(閏)' if lu.leap else ''}"
    return f"{wd}, {d.strftime('%d/%m/%Y')} ({lm} âm lịch)"
