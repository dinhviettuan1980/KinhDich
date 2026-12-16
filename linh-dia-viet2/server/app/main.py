import logging
from contextlib import asynccontextmanager
from urllib.parse import quote

from fastapi import FastAPI, Request
from fastapi.exception_handlers import http_exception_handler
from fastapi.responses import JSONResponse, PlainTextResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.middleware.sessions import SessionMiddleware

from . import db as dbmod
from .config import BASE_DIR, get_settings
from .routers import assistant, auth, network, public, services
from .web import LoginRequired, render, u

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")


def create_app() -> FastAPI:
    settings = get_settings()
    if dbmod.engine is None:
        dbmod.init_engine()
    dbmod.create_all()

    @asynccontextmanager
    async def lifespan(app: FastAPI):
        from .services import purge_expired
        with dbmod.SessionLocal() as db:
            purge_expired(db)
        yield

    app = FastAPI(title="Đạo Mẫu – Linh Địa Việt 2", lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)
    p = settings.prefix
    app.add_middleware(SessionMiddleware, secret_key=settings.secret_key, session_cookie="dm_session",
                       path=p or "/", same_site="lax", https_only=settings.session_https_only, max_age=14 * 24 * 3600)
    app.mount(f"{p}/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")
    for r in (public.router, services.router, assistant.router, network.router, auth.router):
        app.include_router(r, prefix=p)

    @app.get(f"{p}/healthz", include_in_schema=False)
    def healthz():
        return PlainTextResponse("ok")

    @app.get(f"{p}/manifest.webmanifest", include_in_schema=False)
    def manifest():
        icon = lambda n, s: {"src": u(f"/static/icons/{n}"), "sizes": f"{s}x{s}", "type": "image/png"}  # noqa: E731
        return JSONResponse({
            "name": "Đạo Mẫu – Tam Phủ Công Đồng, Tứ Phủ Vạn Linh", "short_name": "Đạo Mẫu", "lang": "vi",
            "description": "Gìn giữ di sản • Kiến tạo mạng lưới • Phục vụ cộng đồng",
            "id": u("/"), "start_url": u("/"), "scope": u("/"), "display": "standalone",
            "background_color": "#faf5ea", "theme_color": "#b31d27",
            "icons": [icon("icon-192.png", 192), icon("icon-512.png", 512)],
        }, media_type="application/manifest+json")

    if p:
        @app.get("/", include_in_schema=False)
        def root():
            return RedirectResponse(u("/"))

        @app.get(p, include_in_schema=False)
        def bare():
            return RedirectResponse(u("/"))

    @app.exception_handler(LoginRequired)
    async def _login_required(request: Request, exc: LoginRequired):
        nxt = request.url.path + (f"?{request.url.query}" if request.url.query else "")
        return RedirectResponse(u("/dang-nhap") + "?next=" + quote(nxt), 303)

    @app.exception_handler(StarletteHTTPException)
    async def _http_error(request: Request, exc: StarletteHTTPException):
        if "text/html" in request.headers.get("accept", "") and exc.status_code in (400, 403, 404, 409, 429):
            if not hasattr(request.state, "user"):
                request.state.user = None
            return render(request, "error.html", {"code": exc.status_code, "detail": exc.detail}, status_code=exc.status_code)
        return await http_exception_handler(request, exc)

    return app


app = create_app()
