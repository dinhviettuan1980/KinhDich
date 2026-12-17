"""REST API theo API_Documentation.md (giữ nguyên đường dẫn và định dạng) + phần bổ sung (đánh dấu EXT).

Khác biệt có chủ đích so với tài liệu (xem docs/PHAN_TICH_THIET_KE.md):
- Editor có `portal_id` chỉ sửa/xóa điểm thờ thuộc cổng mình (Phụ lục 2 V1.6).
- `lat`/`lng` được phép null khi tạo điểm thờ (181/189 điểm chưa có tọa độ xác minh).
- `notes` (ghi chú nghiên cứu nội bộ) không trả ra API công khai; chỉ Editor xem qua GET /api/shrines/{code}?internal=1.
- `/api/map/spiritual-energy` giữ để tương thích, trả cùng dữ liệu với `/api/map/density` (mật độ điểm thờ).
"""
from datetime import datetime, timezone
from typing import Literal, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, Request
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import services as S
from ..assistant import answer
from ..db import get_db
from ..models import (HERITAGE_KINDS, Category, Deity, DeityType, Festival, HeritageDoc, Media, Portal, Shrine,
                      ShrineDeity, ShrineTheme, Theme, User)
from ..security import create_token, decode_token, hash_password, rate_limit, verify_password

router = APIRouter(prefix="/api", tags=["api"])
oauth2 = OAuth2PasswordBearer(tokenUrl="api/login", auto_error=False)
Role = Literal["Viewer", "Editor", "Admin"]


# ---------- Models Pydantic (theo tài liệu, thêm ràng buộc) ----------
class MetaCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)


class DeityCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    type_id: Optional[int] = None


class UserCreate(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    password: str = Field(..., min_length=6)
    role: Role = "Viewer"
    full_name: Optional[str] = None
    portal_id: Optional[int] = None  # EXT


class UserUpdate(BaseModel):
    role: Optional[Role] = None
    password: Optional[str] = Field(None, min_length=6)
    full_name: Optional[str] = None  # EXT
    portal_id: Optional[int] = None  # EXT
    active: Optional[bool] = None  # EXT: khóa thay vì xóa


class MediaItem(BaseModel):
    url: str = Field(..., min_length=1)
    media_type: Optional[str] = "image"


class FestivalItem(BaseModel):
    festival_name: str = Field(..., min_length=1)
    date_lunar: Optional[str] = None


class ShrineCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    category_id: int
    lat: Optional[float] = Field(None, ge=-90, le=90)
    lng: Optional[float] = Field(None, ge=-180, le=180)
    address: str = Field(..., min_length=1)
    phone: Optional[str] = None
    legend: Optional[str] = None
    priority_tier: int = Field(3, ge=1, le=3)
    notes: Optional[str] = None
    theme_ids: list[int] = []
    deity_ids: list[int] = []
    media: list[MediaItem] = []
    festivals: list[FestivalItem] = []
    portal_id: Optional[int] = None  # EXT


# ---------- Auth ----------
def api_user(token: str | None = Depends(oauth2), db: Session = Depends(get_db)) -> User | None:
    if not token:
        return None
    name = decode_token(token)
    user = db.scalar(select(User).filter_by(username=name)) if name else None
    if not user or not user.active:
        raise HTTPException(401, "Token không hợp lệ", headers={"WWW-Authenticate": "Bearer"})
    return user


def need_user(user: User | None = Depends(api_user)) -> User:
    if not user:
        raise HTTPException(401, "Cần đăng nhập", headers={"WWW-Authenticate": "Bearer"})
    return user


def need_editor(user: User = Depends(need_user)) -> User:
    if not user.is_editor:
        raise HTTPException(403, "Cần quyền Editor")
    return user


def need_admin(user: User = Depends(need_user)) -> User:
    if not user.is_admin:
        raise HTTPException(403, "Cần quyền Admin")
    return user


@router.post("/login", dependencies=[Depends(rate_limit("api-login", 10, 300))])
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.scalar(select(User).filter_by(username=form.username.strip()))
    if not user or not user.active or not verify_password(form.password, user.password_hash):
        raise HTTPException(401, "Sai tên đăng nhập hoặc mật khẩu", headers={"WWW-Authenticate": "Bearer"})
    user.last_login = datetime.now(timezone.utc)
    db.commit()
    return {"access_token": create_token(user.username, user.role), "token_type": "bearer"}


def user_out(u: User) -> dict:
    return {"id": u.id, "username": u.username, "role": u.role, "full_name": u.full_name, "portal_id": u.portal_id,
            "active": u.active, "last_login": u.last_login, "created_at": u.created_at}


@router.get("/me")
def me(user: User = Depends(need_user)):
    return {"username": user.username, "role": user.role, "full_name": user.full_name, "portal_id": user.portal_id}


# ---------- Users (Admin) ----------
@router.get("/users")
def list_users(db: Session = Depends(get_db), _: User = Depends(need_admin)):
    return [user_out(u) for u in db.scalars(select(User).order_by(User.id))]


@router.post("/users", status_code=201)
def create_user(body: UserCreate, db: Session = Depends(get_db), _: User = Depends(need_admin)):
    if db.scalar(select(User).filter_by(username=body.username)):
        raise HTTPException(409, "Tên đăng nhập đã tồn tại")
    u = User(username=body.username, password_hash=hash_password(body.password), role=body.role,
             full_name=body.full_name, portal_id=body.portal_id)
    db.add(u)
    db.commit()
    return user_out(u)


@router.put("/users/{uid}")
def update_user(uid: int, body: UserUpdate, db: Session = Depends(get_db), admin: User = Depends(need_admin)):
    u = db.get(User, uid) or _404("người dùng")
    if u.id == admin.id and (body.role not in (None, "Admin") or body.active is False):
        raise HTTPException(400, "Không tự hạ quyền hoặc tự khóa tài khoản của mình")
    for k in ("role", "full_name", "active"):
        if getattr(body, k) is not None:
            setattr(u, k, getattr(body, k))
    if "portal_id" in body.model_fields_set:
        u.portal_id = body.portal_id
    if body.password:
        u.password_hash = hash_password(body.password)
    db.commit()
    return user_out(u)


@router.delete("/users/{uid}", status_code=204)
def delete_user(uid: int, db: Session = Depends(get_db), admin: User = Depends(need_admin)):
    u = db.get(User, uid) or _404("người dùng")
    if u.id == admin.id:
        raise HTTPException(400, "Không tự xóa tài khoản của mình")
    db.delete(u)
    db.commit()


def _404(what: str):
    raise HTTPException(404, f"Không tìm thấy {what}")


# ---------- Dữ liệu công khai ----------
@router.get("/map/shrines")
def map_shrines(db: Session = Depends(get_db)):
    """GeoJSON FeatureCollection. Điểm chưa có tọa độ có geometry = null (chuẩn GeoJSON cho phép)."""
    return {"type": "FeatureCollection", "features": [S.feature(s) for s in S.all_shrines(db)]}


@router.get("/shrines/heatmap/type/{type_id}")
def heatmap_type(type_id: int, db: Session = Depends(get_db)):
    return [[s.lat, s.lng] for s in S.all_shrines(db) if s.has_coords and any(d.type_id == type_id for d in s.deities)]


@router.get("/shrines/heatmap/{deity_id}")
def heatmap(deity_id: int, db: Session = Depends(get_db)):
    return [[s.lat, s.lng] for s in S.all_shrines(db) if s.has_coords and deity_id in {d.id for d in s.deities}]


@router.get("/shrines/nearby")
def shrines_nearby(lat: float = Query(..., ge=-90, le=90), lng: float = Query(..., ge=-180, le=180),
                   radius_km: float = Query(5, gt=0, le=500), db: Session = Depends(get_db)):
    return {"type": "FeatureCollection",
            "features": [S.feature(s, {"distance_m": round(d * 1000)}) for s, d in S.nearby(db, lat, lng, radius_km)]}


@router.get("/map/density")
def map_density(deity_id: int | None = None, db: Session = Depends(get_db)):
    """EXT: mật độ điểm thờ [[lat, lng, intensity]] — intensity theo priority_tier, thuần thống kê."""
    return S.density(db, deity_id)


@router.get("/map/spiritual-energy", deprecated=True)
def spiritual_energy(db: Session = Depends(get_db)):
    """Giữ để tương thích tài liệu cũ; nên dùng /api/map/density."""
    return S.density(db)


# EXT: danh sách điểm thờ có tìm kiếm / lọc / phân trang (màn 04)
@router.get("/shrines")
def list_shrines(q: str = "", province: str = "", deity_id: int | None = None, category_id: int | None = None,
                 has_coords: bool | None = None, page: int = Query(1, ge=1), size: int = Query(50, ge=1, le=200),
                 db: Session = Depends(get_db)):
    items = S.filter_shrines(S.all_shrines(db), q, province, deity_id, category_id, has_coords)
    chunk = items[(page - 1) * size: page * size]
    return {"total": len(items), "page": page, "size": size, "items": [S.public_props(s) for s in chunk]}


@router.get("/shrines/{code}")
def get_shrine(code: str, internal: bool = False, db: Session = Depends(get_db), user: User | None = Depends(api_user)):
    s = S.shrine_by_code(db, code)
    out = S.feature(s)
    if internal:
        if not user or not user.is_editor:
            raise HTTPException(403, "Ghi chú nội bộ chỉ dành cho Editor")
        out["properties"]["notes"] = s.notes
    return out


# ---------- Danh mục ----------
def _meta_list(model):
    def f(db: Session = Depends(get_db)):
        return [{"id": m.id, "name": m.name} for m in db.scalars(select(model).order_by(model.id))]
    return f


router.add_api_route("/categories", _meta_list(Category), methods=["GET"])
router.add_api_route("/themes", _meta_list(Theme), methods=["GET"])
router.add_api_route("/deity-types", _meta_list(DeityType), methods=["GET"])


@router.get("/deities")
def list_deities(db: Session = Depends(get_db)):
    return [{"id": d.id, "name": d.name, "type_id": d.type_id, "slug": d.slug, "is_main": d.is_main}
            for d in db.scalars(select(Deity).order_by(Deity.is_main.desc(), Deity.id))]


@router.get("/deities/{did}")
def get_deity(did: int, db: Session = Depends(get_db)):
    """EXT: hồ sơ vị thần (màn 02) + quan hệ + tư liệu tách chính sử / huyền tích."""
    d = db.get(Deity, did) or _404("vị thần")
    from ..models import DeityRelation
    rels = db.scalars(select(DeityRelation).filter_by(deity_id=d.id)).all()
    docs = db.scalars(select(HeritageDoc).filter_by(deity_id=d.id)).all()
    return {"id": d.id, "name": d.name, "aliases": (d.aliases or "").split("; ") if d.aliases else [],
            "description": d.description, "rank": d.rank, "type_id": d.type_id,
            "related": [{"id": r.related_id, "name": r.related.name, "relation": r.relation, "source": r.source} for r in rels],
            "documents": [_doc(x) for x in docs],
            "shrine_count": S.deity_shrine_count(db).get(d.id, 0)}


def _meta_crud(path: str, model, body_model=MetaCreate):
    def create(body: body_model, db: Session = Depends(get_db), _: User = Depends(need_editor)):  # type: ignore
        m = model(**body.model_dump())
        db.add(m)
        _commit(db)
        return {"id": m.id, **body.model_dump()}

    def update(item_id: int, body: body_model, db: Session = Depends(get_db), _: User = Depends(need_editor)):  # type: ignore
        m = db.get(model, item_id) or _404("bản ghi")
        for k, v in body.model_dump().items():
            setattr(m, k, v)
        _commit(db)
        return {"id": m.id, **body.model_dump()}

    def delete(item_id: int, db: Session = Depends(get_db), _: User = Depends(need_editor)):
        m = db.get(model, item_id) or _404("bản ghi")
        db.delete(m)
        _commit(db)

    router.add_api_route(path, create, methods=["POST"], status_code=201)
    router.add_api_route(path + "/{item_id}", update, methods=["PUT"])
    router.add_api_route(path + "/{item_id}", delete, methods=["DELETE"], status_code=204)


def _commit(db: Session):
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Trùng dữ liệu (tên đã tồn tại hoặc ràng buộc duy nhất)")


_meta_crud("/categories", Category)
_meta_crud("/themes", Theme)
_meta_crud("/deity-types", DeityType)
_meta_crud("/deities", Deity, DeityCreate)


# ---------- CRUD điểm thờ ----------
def _apply_shrine(db: Session, s: Shrine, body: ShrineCreate):
    for k in ("name", "category_id", "lat", "lng", "address", "phone", "legend", "priority_tier", "notes"):
        setattr(s, k, getattr(body, k))
    db.flush()
    db.query(ShrineDeity).filter_by(shrine_id=s.id).delete()
    db.query(ShrineTheme).filter_by(shrine_id=s.id).delete()
    for did in set(body.deity_ids):
        db.add(ShrineDeity(shrine_id=s.id, deity_id=did))
    for tid in set(body.theme_ids):
        db.add(ShrineTheme(shrine_id=s.id, theme_id=tid))
    if body.media:
        s.media = [Media(url=m.url, media_type=m.media_type) for m in body.media]
    if body.festivals:
        s.festivals = [Festival(festival_name=f.festival_name, date_lunar=f.date_lunar or "") for f in body.festivals]


@router.post("/shrines", status_code=201)
def create_shrine(body: ShrineCreate, db: Session = Depends(get_db), user: User = Depends(need_editor)):
    portal_id = body.portal_id if user.is_admin or user.portal_id is None else user.portal_id
    if db.scalar(select(Shrine).filter_by(name=body.name, address=body.address)):
        raise HTTPException(409, "Đã có điểm thờ cùng tên và địa chỉ")
    n = len(db.scalars(select(Shrine.id)).all()) + 1
    s = Shrine(code=f"LDV-N{n:04d}", name=body.name, address=body.address, portal_id=portal_id)
    db.add(s)
    db.flush()
    _apply_shrine(db, s, body)
    _commit(db)
    return S.feature(s)


@router.put("/shrines/{code}")
def update_shrine(code: str, body: ShrineCreate, db: Session = Depends(get_db), user: User = Depends(need_editor)):
    """Thay toàn bộ (PUT): các danh sách deity_ids/theme_ids gửi lên thay cho danh sách cũ."""
    s = S.shrine_by_code(db, code)
    if not user.can_edit_shrine(s):
        raise HTTPException(403, "Điểm thờ ngoài phạm vi cổng quản lý của bạn")
    _apply_shrine(db, s, body)
    if user.is_admin and "portal_id" in body.model_fields_set:
        s.portal_id = body.portal_id
    _commit(db)
    return S.feature(s)


@router.delete("/shrines/{code}", status_code=204)
def delete_shrine(code: str, db: Session = Depends(get_db), user: User = Depends(need_editor)):
    s = S.shrine_by_code(db, code)
    if not user.can_edit_shrine(s):
        raise HTTPException(403, "Điểm thờ ngoài phạm vi cổng quản lý của bạn")
    db.delete(s)
    db.commit()


# ---------- EXT: kho di sản, lịch lễ, cổng, trợ lý ----------
def _doc(d: HeritageDoc) -> dict:
    return {"id": d.id, "slug": d.slug, "kind": d.kind, "kind_label": HERITAGE_KINDS[d.kind][0], "title": d.title,
            "body": d.body, "original": d.original, "reading": d.reading, "translation": d.translation,
            "source": d.source, "verify_status": d.verify_status}


@router.get("/heritage")
def heritage(kind: str | None = None, q: str = "", db: Session = Depends(get_db)):
    if q:
        return [_doc(d) for d, _ in S.search_heritage(db, q, limit=20)]
    stmt = select(HeritageDoc).order_by(HeritageDoc.id)
    if kind:
        stmt = stmt.filter_by(kind=kind)
    return [_doc(d) for d in db.scalars(stmt)]


@router.get("/festivals")
def festivals(db: Session = Depends(get_db)):
    return [{"date": i["date"].isoformat() if i["date"] else None, "title": i["title"].format(**i.get("title_kw", {})), "kind": i["kind"],
             "shrine_code": i["shrine"].code if i["shrine"] else None,
             "date_lunar": i["festival"].date_lunar if i["festival"] else None,
             "confirmed": i["festival"].confirmed if i["festival"] else None} for i in S.upcoming(db)]


@router.get("/portals")
def portals(db: Session = Depends(get_db)):
    out = []
    for p in db.scalars(select(Portal)):
        n = len(db.scalars(select(Shrine.id).filter_by(portal_id=p.id)).all())
        out.append({"id": p.id, "slug": p.slug, "name": p.name, "authority": p.authority, "is_open": p.is_open,
                    "shrine_count": n})
    return out


class Ask(BaseModel):
    question: str = Field(..., min_length=1, max_length=500)
    lang: Literal["vi", "en", "ko", "ja"] = "vi"  # EXT: ngôn ngữ trả lời


@router.post("/assistant", dependencies=[Depends(rate_limit("assistant", 30, 60))])
def assistant(body: Ask, db: Session = Depends(get_db)):
    a = answer(db, body.question, body.lang)
    return {"answer": a.text, "sources": a.sources, "actions": [{"label": l, "url": x} for l, x in a.actions],
            "forward_to_temple": a.forward}
