"""Seed idempotent: chỉ thêm bản ghi còn thiếu, không ghi đè chỉnh sửa của ban quản lý.

Chạy: python -m app.seed
"""
import json
import re
import unicodedata

from sqlalchemy import select
from sqlalchemy.orm import Session

from . import content as C
from . import db as dbmod
from .config import BASE_DIR, get_settings
from .models import (Category, Deity, DeityRelation, DeityType, Festival, HeritageDoc, Media, Portal, Province,
                     Shrine, ShrineDeity, ShrineTheme, Theme, User)
from .security import hash_password

THEMES = ["Lịch sử", "Huyền tích – Thần tích", "Lễ hội", "Kiến trúc"]
TIER1 = {"LDV-001", "LDV-002", "LDV-003", "LDV-034", "LDV-083"}
GENERIC = re.compile(r"^(các |ghi nhận)", re.I)


def slugify(s: str) -> str:
    s = unicodedata.normalize("NFD", s.replace("đ", "d").replace("Đ", "D"))
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:110]


def get_or_create(db: Session, model, defaults=None, **kw):
    obj = db.scalar(select(model).filter_by(**kw))
    if obj is None:
        obj = model(**kw, **(defaults or {}))
        db.add(obj)
        db.flush()
    return obj


def seed(db: Session) -> None:
    s = get_settings()
    data = json.loads((BASE_DIR / "data/shrines.json").read_text())
    rows = data["shrines"]

    provinces = {n: get_or_create(db, Province, name=n) for n in sorted({r["province"] for r in rows})}
    cats = {n: get_or_create(db, Category, name=n) for n in sorted({r["category"] for r in rows})}
    dtypes = [get_or_create(db, DeityType, name=n) for n in C.DEITY_TYPES]
    themes = {n: get_or_create(db, Theme, name=n) for n in THEMES}

    portal = get_or_create(db, Portal, slug="xa-trieu-viet-vuong", defaults=dict(
        name="Cổng xã Triệu Việt Vương", authority="UBND xã Triệu Việt Vương", province_id=provinces["Hưng Yên"].id,
        description="Cổng quản lý thí điểm đầu tiên. Chỉ quản lý di tích thuộc địa bàn xã; không truy cập dữ liệu nội bộ, "
                    "tài chính hoặc thông tin khách lễ của địa phương khác."))

    deities: dict[str, Deity] = {}
    for slug, name, t, aliases, desc, rank in C.MAIN_DEITIES:
        deities[name] = get_or_create(db, Deity, slug=slug, defaults=dict(
            name=name, type_id=dtypes[t].id, aliases=aliases, description=desc, rank=rank, is_main=True))
    by_slug = {d.slug: d for d in deities.values()}
    for a, b, rel, src in C.RELATIONS:
        if not db.get(DeityRelation, (by_slug[a].id, by_slug[b].id)):
            db.add(DeityRelation(deity_id=by_slug[a].id, related_id=by_slug[b].id, relation=rel, source=src))

    # Vị thần khác ghi nhận (cột G) → deity loại "Thần khác", trừ các ghi nhận chung chung
    for r in rows:
        for n in [x.strip() for x in re.split(r";", r["other_deities"] or "") if x.strip()]:
            n = re.sub(r"\s*\(.*?\)\s*$", "", n)
            if GENERIC.match(n) or n in deities:
                continue
            deities[n] = get_or_create(db, Deity, name=n, defaults=dict(slug=slugify(n), type_id=dtypes[3].id,
                                                                        description="Vị thần được ghi nhận phối thờ theo danh mục V1.2; chờ xác nhận."))

    shrines: dict[str, Shrine] = {}
    for r in rows:
        sh = db.scalar(select(Shrine).filter_by(code=r["code"]))
        if sh is None:
            in_portal = any("Thuộc xã Triệu Việt Vương" in n for n in r["notes"])
            sh = Shrine(code=r["code"], name=r["name"], address=r["address"], category_id=cats[r["category"]].id,
                        province_id=provinces[r["province"]].id, old_province=r["old_province"],
                        other_deities=r["other_deities"] or None, lat=r["lat"], lng=r["lng"], plus_code=r["plus_code"],
                        coord_status=r["coord_status"], map_url=r["map_url"], sources=r["sources"],
                        notes="\n".join(r["notes"]) or None, priority_tier=1 if r["code"] in TIER1 else 3,
                        portal_id=portal.id if in_portal else None, verify_status="cho_xac_nhan")
            db.add(sh)
            db.flush()
            ids = {deities[r["deity_group"]].id}
            for n in [x.strip() for x in (r["other_deities"] or "").split(";") if x.strip()]:
                n = re.sub(r"\s*\(.*?\)\s*$", "", n)
                if n in deities:
                    ids.add(deities[n].id)
            for did in ids:
                db.add(ShrineDeity(shrine_id=sh.id, deity_id=did))
            db.add(ShrineTheme(shrine_id=sh.id, theme_id=themes["Lịch sử"].id, weight=1.0))
        shrines[r["code"]] = sh

    central = shrines["LDV-001"]
    if not central.intro:
        central.intro = C.CENTRAL_INTRO
        central.services_enabled = True  # thí điểm, theo phê duyệt (Phụ lục 2) — gắn nhãn trình diễn trên UI
        central.legend = "Huyền tích móng rồng: xem Kho dữ liệu di sản (đã tách khỏi chính sử)."
        db.add(ShrineTheme(shrine_id=central.id, theme_id=themes["Huyền tích – Thần tích"].id, weight=0.8))
        db.add(ShrineTheme(shrine_id=central.id, theme_id=themes["Lễ hội"].id, weight=0.6))
    p = s.prefix
    for url, cap, src, sh in [
        ("cong-chinh-dien.jpg", "Cổng đền – góc chính diện", "Ảnh 01", central),
        ("cong-goc-nghieng.jpg", "Cổng đền – góc nghiêng", "Ảnh 02", central),
        ("le-hoi.jpg", "Hoạt động lễ hội", "Ảnh 03", central),
        ("hau-cung.jpg", "Không gian thờ tự", "Ảnh 04", central),
    ]:
        get_or_create(db, Media, url=f"{p}/static/img/{url}", defaults=dict(
            shrine_id=sh.id, caption=cap, media_type="image", rights_confirmed=False,
            source=f"Người dùng cung cấp ({src}, Phụ lục 1 V1.6) – quyền sử dụng chờ xác nhận"))

    for code, name, dl, m, d, kind, desc, ok in C.FESTIVALS:
        get_or_create(db, Festival, shrine_id=shrines[code].id, festival_name=name, date_lunar=dl, defaults=dict(
            lunar_month=m, lunar_day=d, kind=kind, description=desc, confirmed=ok))

    for kind, slug, title, dslug, scode, body, src, kw in C.HERITAGE:
        get_or_create(db, HeritageDoc, slug=slug, defaults=dict(
            kind=kind, title=title, body=body, source=src, keywords=kw,
            deity_id=by_slug[dslug].id if dslug else None, shrine_id=shrines[scode].id if scode else None))

    if not db.scalar(select(User).filter_by(username=s.admin_username)):
        db.add(User(username=s.admin_username, password_hash=hash_password(s.admin_password), role="Admin",
                    full_name="Quản trị nền tảng"))
    if s.demo_login:
        for un, role, name, portal_id in [
            ("khach@demo", "Viewer", "Khách lễ (demo)", None),
            ("banquanly@demo", "Editor", "Ban quản lý di tích xã Triệu Việt Vương (demo)", portal.id),
            ("bientap@demo", "Editor", "Biên tập mạng lưới (demo)", None),
        ]:
            get_or_create(db, User, username=un, defaults=dict(password_hash=hash_password("demo123"), role=role,
                                                               full_name=name, portal_id=portal_id))
    db.commit()


def main():
    if dbmod.engine is None:
        dbmod.init_engine()
    dbmod.create_all()
    with dbmod.SessionLocal() as db:
        seed(db)
        print(f"[seed] {db.query(Shrine).count()} điểm thờ, {db.query(Deity).count()} vị thần, "
              f"{db.query(HeritageDoc).count()} tư liệu")


if __name__ == "__main__":
    main()
