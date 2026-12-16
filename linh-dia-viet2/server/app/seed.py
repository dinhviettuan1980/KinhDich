"""Tạo bảng + dữ liệu mẫu. Chạy lại nhiều lần an toàn (chỉ thêm cái còn thiếu, không ghi đè dữ liệu nhà đền đã sửa).

    python -m app.seed
"""
from datetime import timedelta

from sqlalchemy import func, select

from . import content
from . import db as dbmod
from .config import get_settings
from .models import Deity, Festival, Keeper, Nomination, ServiceRequest, Temple, User
from .security import hash_password
from .web import today_local

DEMO_PASSWORD = "demo123"
DEMO_USERS = [
    # login, tên, vai trò, gắn Phủ Chính?, người thay thế?
    ("khachle@demo", "Khách lễ (tài khoản demo)", "customer", False, False),
    ("thanhdong@demo", "Thanh đồng (tài khoản demo)", "customer", False, False),
    ("thunhang@demo", "Thủ nhang Phủ Chính (demo)", "keeper", True, False),
    ("dieuphoi@demo", "Điều phối viên Phủ Chính (demo)", "coordinator", True, False),
    ("dieuphoi2@demo", "Người thay thế điều phối (demo)", "coordinator", True, True),
]


def seed(db) -> None:
    s = get_settings()
    temples = {t.slug: t for t in db.scalars(select(Temple))}
    for data in [content.PHU_CHINH, *content.OTHER_TEMPLES]:
        if data["slug"] not in temples:
            t = Temple(**data)
            db.add(t)
            temples[t.slug] = t
    db.flush()
    pc = temples["phu-chinh"]
    _rename_tien_huong(db)

    have = set(db.scalars(select(Deity.slug)))
    for i, (slug, group, name, alt, phu, summary, body, places, tiec, variants) in enumerate(content.DEITIES):
        if slug not in have:
            db.add(Deity(slug=slug, group=group, name=name, alt_names=alt, phu=phu, summary=summary, body=body,
                         places=places, tiec=tiec, variants=variants, sources=content.COMMON_SOURCE, sort=i))

    if not db.scalar(select(func.count()).select_from(Keeper).where(Keeper.temple_id == pc.id)):
        for k in content.KEEPERS:
            db.add(Keeper(temple_id=pc.id, **k))

    if not db.scalar(select(func.count()).select_from(Festival)):
        for name, m, d, end, kind, desc, own, img in content.FESTIVALS:
            db.add(Festival(name=name, lunar_month=m, lunar_day=d, lunar_day_end=end, kind=kind, description=desc,
                            temple_id=pc.id if own else None, image=img))

    if not db.scalar(select(func.count()).select_from(Nomination)):
        for name, kind, addr, reason, status in content.NOMINATIONS:
            db.add(Nomination(from_temple_id=pc.id, name=name, kind=kind, address=addr, reason=reason, status=status))

    if not db.scalar(select(User).where(User.role == "admin")):
        db.add(User(login=s.admin_email.lower(), name="Quản trị", role="admin", password_hash=hash_password(s.admin_password)))

    users = {x.login: x for x in db.scalars(select(User))}
    for login, name, role, at_pc, backup in DEMO_USERS:
        if login not in users:
            users[login] = User(login=login, name=name, role=role, temple_id=pc.id if at_pc else None, is_backup=backup,
                                demo=True, phone="0900000000", password_hash=hash_password(DEMO_PASSWORD))
            db.add(users[login])
    db.flush()

    if not db.scalar(select(func.count()).select_from(ServiceRequest)):
        _seed_requests(db, pc, users)
    db.commit()


def _rename_tien_huong(db) -> None:
    """2026-12-16: thống nhất gọi "Phủ Chính", bỏ tên "Phủ Tiên Hương" trong dữ liệu đã seed."""
    for t in db.scalars(select(Temple)):
        t.history = t.history.replace("Phủ Chính (còn gọi Phủ Tiên Hương)", "Phủ Chính").replace("Phủ Tiên Hương", "Phủ Chính")
    for n in db.scalars(select(Nomination)):
        n.reason = n.reason.replace("Phủ Tiên Hương", "Phủ Chính")


def _seed_requests(db, pc, users) -> None:
    """Yêu cầu minh họa để Trợ lý nhà đền có dữ liệu khi trình diễn."""
    from .services import new_code, log
    t = today_local()
    kh, td = users["khachle@demo"], users["thanhdong@demo"]
    rows = [
        dict(type="van_hau", user=td, status="moi", preferred_date=t + timedelta(days=12), preferred_slot="Buổi sáng",
             needs=["cung_van", "hau_dang"]),
        dict(type="dang_le", subtype="ket_hop", user=kh, status="moi", date_hint="ram",
             offerings="Hương hoa, quả, oản", private_text="Con cầu bình an cho gia đình.", private_consent=True),
        dict(type="tam_nguyen", subtype="loi_cau", user=kh, status="moi",
             private_text="Con xin gửi lời cầu cho mẹ con sớm khỏe.", private_consent=True),
        dict(type="tam_nguyen", subtype="hoi_dap", user=td, status="dang_xem",
             private_text="Xin nhà đền hướng dẫn chuẩn bị lễ khi đi trình đồng lần đầu.", private_consent=True),
        dict(type="van_hau", user=td, status="xac_nhan", preferred_date=t + timedelta(days=5), preferred_slot="Buổi chiều",
             needs=["cung_van", "le_vat"], confirmed_date=t + timedelta(days=5), confirmed_slot="14:00",
             cost_vnd=3000000, cost_note="Cung văn + lễ vật theo danh sách nhà đền", payment="cho"),
        dict(type="dang_le", subtype="dang_so", user=kh, status="hoan_tat", date_hint="mung_mot",
             cost_vnd=200000, payment="da_nhan", completion_note="Nhà đền đã dâng sớ trong buổi lễ sáng mùng Một."),
        dict(type="dang_le", subtype="dang_le", user=kh, status="hoan_tat", date_hint="ram",
             cost_vnd=500000, payment="khach_bao", completion_note="Đã dâng lễ vật ngày Rằm."),
    ]
    for r in rows:
        user = r.pop("user")
        req = ServiceRequest(temple_id=pc.id, user_id=user.id, contact_name=user.name, contact_phone=user.phone,
                             code=new_code(db, r["type"]), **r)
        db.add(req)
        db.flush()
        log(db, req, user, "gui", "Gửi yêu cầu (dữ liệu minh họa)")


def main() -> None:
    if dbmod.engine is None:
        dbmod.init_engine()
    dbmod.create_all()
    with dbmod.SessionLocal() as db:
        seed(db)
    print("[seed] xong")


if __name__ == "__main__":
    main()
