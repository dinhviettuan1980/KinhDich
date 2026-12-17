import logging
from contextlib import asynccontextmanager
from urllib.parse import quote

from fastapi import FastAPI, Request
from fastapi.exception_handlers import http_exception_handler
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, PlainTextResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from starlette.exceptions import HTTPException as StarletteHTTPException
from starlette.middleware.sessions import SessionMiddleware

from . import db as dbmod
from .config import BASE_DIR, get_settings
from .routers import admin, api, auth, me, public
from .i18n import LangMiddleware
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

    p = settings.prefix
    app = FastAPI(title="Linh Địa Việt – Triệu Việt Vương (TVV) API", version="3.0", lifespan=lifespan,
                  docs_url=f"{p}/api/docs", redoc_url=None, openapi_url=f"{p}/api/openapi.json")
    app.add_middleware(SessionMiddleware, secret_key=settings.secret_key, session_cookie="tvv_session",
                       path=p or "/", same_site="lax", https_only=settings.session_https_only, max_age=14 * 24 * 3600)
    app.add_middleware(LangMiddleware)
    origins = [o.strip() for o in settings.cors_origins.split(",") if o.strip()]
    if origins:
        app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=False,
                           allow_methods=["*"], allow_headers=["Authorization", "Content-Type"])
    app.mount(f"{p}/static", StaticFiles(directory=str(BASE_DIR / "static")), name="static")
    for r in (api.router, public.router, me.router, auth.router, admin.router):
        app.include_router(r, prefix=p)

    @app.get(f"{p}/healthz", include_in_schema=False)
    def healthz():
        return PlainTextResponse("ok")

    @app.get(f"{p}/manifest.webmanifest", include_in_schema=False)
    def manifest():
        icon = lambda s: {"src": u(f"/static/icons/icon-{s}.png"), "sizes": f"{s}x{s}", "type": "image/png"}  # noqa: E731
        return JSONResponse({
            "name": "Linh Địa Việt – Triệu Việt Vương", "short_name": "Triệu Việt Vương", "lang": "vi",
            "description": "Gìn giữ di sản • Kết nối điểm thờ • Phục vụ cộng đồng",
            "id": u("/"), "start_url": u("/"), "scope": u("/"), "display": "standalone",
            "background_color": "#f7f1e5", "theme_color": "#82272d", "icons": [icon(192), icon(512)],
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
        if ("text/html" in request.headers.get("accept", "") and not request.url.path.startswith(f"{p}/api/")
                and exc.status_code in (400, 403, 404, 409, 429)):
            if not hasattr(request.state, "user"):
                request.state.user = None
            from .i18n import req_lang, t
            detail = t(req_lang(request), str(exc.detail))
            return render(request, "error.html", {"code": exc.status_code, "detail": detail}, status_code=exc.status_code)
        return await http_exception_handler(request, exc)

    return app


app = create_app()
