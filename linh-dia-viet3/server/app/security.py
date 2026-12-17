import hmac
import secrets
import threading
import time
from collections import defaultdict, deque
from datetime import datetime, timedelta, timezone

import bcrypt
import jwt
from fastapi import HTTPException, Request

from .config import get_settings


def hash_password(pw: str) -> str:
    return bcrypt.hashpw(pw.encode()[:72], bcrypt.gensalt()).decode()


def verify_password(pw: str, hashed: str | None) -> bool:
    if not hashed:
        return False
    try:
        return bcrypt.checkpw(pw.encode()[:72], hashed.encode())
    except ValueError:
        return False


# ---- JWT (API_Documentation.md: OAuth2 password → Bearer) ----

def create_token(username: str, role: str) -> str:
    s = get_settings()
    exp = datetime.now(timezone.utc) + timedelta(minutes=s.jwt_minutes)
    return jwt.encode({"sub": username, "role": role, "exp": exp}, s.secret_key, algorithm="HS256")


def decode_token(token: str) -> str | None:
    try:
        return jwt.decode(token, get_settings().secret_key, algorithms=["HS256"]).get("sub")
    except jwt.PyJWTError:
        return None


# ---- CSRF: token gắn với phiên, gửi qua field "csrf_token" hoặc header X-CSRF-Token ----

def csrf_token(request: Request) -> str:
    tok = request.session.get("csrf")
    if not tok:
        tok = secrets.token_urlsafe(24)
        request.session["csrf"] = tok
    return tok


async def check_csrf(request: Request) -> None:
    if request.method in ("GET", "HEAD", "OPTIONS"):
        return
    expected = request.session.get("csrf")
    sent = request.headers.get("x-csrf-token")
    if not sent:
        ctype = request.headers.get("content-type", "")
        if ctype.startswith(("application/x-www-form-urlencoded", "multipart/form-data")):
            form = await request.form()
            sent = form.get("csrf_token")
    if not expected or not sent or not hmac.compare_digest(str(sent), expected):
        raise HTTPException(403, "CSRF token không hợp lệ")


# ---- Rate limit đơn giản trong bộ nhớ (1 tiến trình API) ----

class RateLimiter:
    def __init__(self):
        self._hits: dict[str, deque] = defaultdict(deque)
        self._lock = threading.Lock()

    def hit(self, key: str, limit: int, window_s: float) -> bool:
        now = time.monotonic()
        with self._lock:
            q = self._hits[key]
            while q and now - q[0] > window_s:
                q.popleft()
            if len(q) >= limit:
                return False
            q.append(now)
            return True

    def reset(self):
        with self._lock:
            self._hits.clear()


limiter = RateLimiter()


def client_ip(request: Request) -> str:
    # Sau reverse proxy: chạy uvicorn --proxy-headers --forwarded-allow-ips=<ip proxy>
    # thay vì tự đọc X-Forwarded-For (tránh bị giả mạo để né rate limit).
    return request.client.host if request.client else "?"


def rate_limit(name: str, limit: int, window_s: float):
    def dep(request: Request):
        if not limiter.hit(f"{name}:{client_ip(request)}", limit, window_s):
            raise HTTPException(429, "Bạn thao tác quá nhanh, vui lòng thử lại sau ít phút.")
    return dep
