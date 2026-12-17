"""Mô hình dữ liệu.

Phần lõi theo Database_Schema.md (provinces, communes, categories, deity_types, themes, deities, shrines,
festivals, media, shrine_deities, shrine_themes, users). Phần mở rộng (đánh dấu EXT) bù chỗ thiếu so với bộ 12 màn hình
V1.6: cổng địa phương, tư liệu có nguồn + thẩm định, quan hệ vị thần, yêu cầu dịch vụ, đồng hành, câu hỏi cho nhà đền.
Xem docs/PHAN_TICH_THIET_KE.md. Tọa độ lưu lat/lng (SQLite); lên PostGIS thì thay bằng geom Point 4326.
"""
from datetime import datetime, timezone

from sqlalchemy import (JSON, Boolean, DateTime, Float, ForeignKey, Index, Integer, String, Text, UniqueConstraint)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .db import Base


def now() -> datetime:
    return datetime.now(timezone.utc)


ROLES = ("Viewer", "Editor", "Admin")
ROLE_LABEL = {"Viewer": "Khách lễ / người xem", "Editor": "Ban quản lý di tích", "Admin": "Quản trị nền tảng"}
VERIFY = {"cho_xac_nhan": "Chờ nhà đền xác nhận", "da_tham_dinh": "Đã thẩm định", "can_doi_chieu": "Cần đối chiếu"}


# ---------- 1. Hành chính ----------
class Province(Base):
    __tablename__ = "provinces"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255), unique=True)


class Commune(Base):
    __tablename__ = "communes"
    id: Mapped[int] = mapped_column(primary_key=True)  # mã hành chính
    province_id: Mapped[int | None] = mapped_column(ForeignKey("provinces.id", ondelete="SET NULL"), index=True)
    name: Mapped[str] = mapped_column(String(255))
    province: Mapped[Province | None] = relationship()


# ---------- 2. Phân loại ----------
class Category(Base):
    __tablename__ = "categories"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255), unique=True)


class DeityType(Base):
    __tablename__ = "deity_types"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255), unique=True)


class Theme(Base):
    __tablename__ = "themes"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(255), unique=True)


# ---------- EXT: cổng địa phương ----------
class Portal(Base):
    """Cổng quản lý của một địa phương. Địa phương tự quyết định mở hay không (Phụ lục 2)."""
    __tablename__ = "portals"
    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True)
    name: Mapped[str] = mapped_column(String(255))
    authority: Mapped[str] = mapped_column(String(255))  # đơn vị có thẩm quyền, vd. UBND xã Triệu Việt Vương
    province_id: Mapped[int | None] = mapped_column(ForeignKey("provinces.id", ondelete="SET NULL"))
    is_open: Mapped[bool] = mapped_column(Boolean, default=True)
    description: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    province: Mapped[Province | None] = relationship()


# ---------- 3. Thực thể chính ----------
class Deity(Base):
    __tablename__ = "deities"
    id: Mapped[int] = mapped_column(primary_key=True)
    type_id: Mapped[int | None] = mapped_column(ForeignKey("deity_types.id", ondelete="SET NULL"))
    name: Mapped[str] = mapped_column(String(255), unique=True)
    description: Mapped[str | None] = mapped_column(Text)
    rank: Mapped[str | None] = mapped_column(Text)
    slug: Mapped[str | None] = mapped_column(String(120), unique=True)  # EXT
    aliases: Mapped[str | None] = mapped_column(Text)  # EXT: bí danh, phân cách ";"
    is_main: Mapped[bool] = mapped_column(Boolean, default=False)  # EXT: nhóm thần chính của mạng lưới
    type: Mapped[DeityType | None] = relationship()


class DeityRelation(Base):
    """EXT: quan hệ giữa các vị thần (màn 02 'Các vị thần liên quan')."""
    __tablename__ = "deity_relations"
    deity_id: Mapped[int] = mapped_column(ForeignKey("deities.id", ondelete="CASCADE"), primary_key=True)
    related_id: Mapped[int] = mapped_column(ForeignKey("deities.id", ondelete="CASCADE"), primary_key=True)
    relation: Mapped[str] = mapped_column(Text)
    source: Mapped[str | None] = mapped_column(Text)
    related: Mapped[Deity] = relationship(foreign_keys=[related_id])


class ShrineDeity(Base):
    __tablename__ = "shrine_deities"
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), primary_key=True)
    deity_id: Mapped[int] = mapped_column(ForeignKey("deities.id", ondelete="CASCADE"), primary_key=True, index=True)


class ShrineTheme(Base):
    __tablename__ = "shrine_themes"
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), primary_key=True)
    theme_id: Mapped[int] = mapped_column(ForeignKey("themes.id", ondelete="CASCADE"), primary_key=True)
    weight: Mapped[float] = mapped_column(Float, default=1.0)


class Shrine(Base):
    __tablename__ = "shrines"
    __table_args__ = (UniqueConstraint("name", "address"), Index("ix_shrines_latlng", "lat", "lng"))
    id: Mapped[int] = mapped_column(primary_key=True)
    commune_id: Mapped[int | None] = mapped_column(ForeignKey("communes.id", ondelete="SET NULL"))
    category_id: Mapped[int | None] = mapped_column(ForeignKey("categories.id", ondelete="SET NULL"))
    name: Mapped[str] = mapped_column(String(255))
    address: Mapped[str] = mapped_column(Text)
    phone: Mapped[str | None] = mapped_column(Text)
    legend: Mapped[str | None] = mapped_column(Text)
    priority_tier: Mapped[int] = mapped_column(Integer, default=3)
    notes: Mapped[str | None] = mapped_column(Text)  # ghi chú nội bộ (nghiên cứu) — không trả ra API công khai
    lat: Mapped[float | None] = mapped_column(Float)  # tọa độ chưa xác minh → để trống (theo Excel V1.2)
    lng: Mapped[float | None] = mapped_column(Float)
    # EXT
    code: Mapped[str | None] = mapped_column(String(20), unique=True)  # LDV-001
    province_id: Mapped[int | None] = mapped_column(ForeignKey("provinces.id", ondelete="SET NULL"), index=True)
    old_province: Mapped[str | None] = mapped_column(String(255))
    other_deities: Mapped[str | None] = mapped_column(Text)
    plus_code: Mapped[str | None] = mapped_column(String(40))
    coord_status: Mapped[str | None] = mapped_column(String(120))
    map_url: Mapped[str | None] = mapped_column(Text)
    sources: Mapped[list] = mapped_column(JSON, default=list)
    verify_status: Mapped[str] = mapped_column(String(20), default="cho_xac_nhan")
    portal_id: Mapped[int | None] = mapped_column(ForeignKey("portals.id", ondelete="SET NULL"), index=True)
    services_enabled: Mapped[bool] = mapped_column(Boolean, default=False)  # chỉ khi được chấp thuận
    merit_account: Mapped[str | None] = mapped_column(Text)  # tài khoản công đức của nhà đền
    merit_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    intro: Mapped[str | None] = mapped_column(Text)  # giới thiệu ngắn công khai
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now, onupdate=now)

    category: Mapped[Category | None] = relationship()
    commune: Mapped[Commune | None] = relationship()
    province: Mapped[Province | None] = relationship()
    portal: Mapped[Portal | None] = relationship()
    deities: Mapped[list[Deity]] = relationship(secondary="shrine_deities", order_by="Deity.id")
    themes: Mapped[list[Theme]] = relationship(secondary="shrine_themes")
    festivals: Mapped[list["Festival"]] = relationship(back_populates="shrine", cascade="all, delete-orphan",
                                                       order_by="Festival.lunar_month")
    media: Mapped[list["Media"]] = relationship(back_populates="shrine", cascade="all, delete-orphan")

    @property
    def has_coords(self) -> bool:
        return self.lat is not None and self.lng is not None

    @property
    def is_managed(self) -> bool:
        return bool(self.portal and self.portal.is_open)

    @property
    def directions_url(self) -> str:
        if self.has_coords:
            return f"https://www.google.com/maps/dir/?api=1&destination={self.lat},{self.lng}"
        return self.map_url or ""


# ---------- 4. Dữ liệu phụ ----------
class Festival(Base):
    __tablename__ = "festivals"
    __table_args__ = (UniqueConstraint("shrine_id", "festival_name", "date_lunar"),)
    id: Mapped[int] = mapped_column(primary_key=True)
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), index=True)
    festival_name: Mapped[str] = mapped_column(String(255))
    date_lunar: Mapped[str] = mapped_column(String(255), default="")  # chữ hiển thị, vd "10–12 tháng Hai"
    description: Mapped[str | None] = mapped_column(Text)
    # EXT: ngày âm dạng số để tính lịch + nhắc lịch; loại lễ; nhà đền đã xác nhận chưa
    lunar_month: Mapped[int | None] = mapped_column(Integer)
    lunar_day: Mapped[int | None] = mapped_column(Integer)
    kind: Mapped[str] = mapped_column(String(20), default="truyen_thong")  # truyen_thong | le_ky | tuong_niem | thong_bao
    confirmed: Mapped[bool] = mapped_column(Boolean, default=False)
    shrine: Mapped[Shrine] = relationship(back_populates="festivals")


FESTIVAL_KIND = {"truyen_thong": "Lễ hội truyền thống", "le_ky": "Lễ kỳ – Rằm và mùng một",
                 "tuong_niem": "Lễ dâng hương tưởng niệm", "thong_bao": "Thông báo nhà đền"}


class Media(Base):
    __tablename__ = "media"
    id: Mapped[int] = mapped_column(primary_key=True)
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), index=True)
    url: Mapped[str] = mapped_column(Text, unique=True)
    media_type: Mapped[str | None] = mapped_column(String(50), default="image")
    source: Mapped[str | None] = mapped_column(Text)
    caption: Mapped[str | None] = mapped_column(Text)  # EXT
    rights_confirmed: Mapped[bool] = mapped_column(Boolean, default=False)  # EXT: quyền sử dụng ảnh
    shrine: Mapped[Shrine] = relationship(back_populates="media")


# ---------- EXT: kho dữ liệu di sản ----------
HERITAGE_KINDS = {
    "chinh-su": ("Chính sử", "Lịch sử và nhân vật"),
    "than-tich": ("Thần tích – Huyền tích", "Truyền thuyết và dị bản"),
    "sac-phong": ("Sắc phong", "Bản gốc – Phiên đọc – Dịch nghĩa"),
    "van-bia": ("Văn bia – Văn tế", "Tư liệu tại điểm thờ"),
    "nghi-le": ("Nghi lễ – Lễ hội", "Phong tục và thực hành"),
    "hinh-anh": ("Hình ảnh – Video", "Kiến trúc và hiện vật"),
}


class HeritageDoc(Base):
    __tablename__ = "heritage_docs"
    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(120), unique=True)
    kind: Mapped[str] = mapped_column(String(20), index=True)
    title: Mapped[str] = mapped_column(String(255))
    body: Mapped[str] = mapped_column(Text, default="")
    original: Mapped[str | None] = mapped_column(Text)  # bản gốc (Hán Nôm…)
    reading: Mapped[str | None] = mapped_column(Text)  # phiên đọc
    translation: Mapped[str | None] = mapped_column(Text)  # dịch nghĩa
    source: Mapped[str | None] = mapped_column(Text)
    verify_status: Mapped[str] = mapped_column(String(20), default="cho_xac_nhan")
    deity_id: Mapped[int | None] = mapped_column(ForeignKey("deities.id", ondelete="SET NULL"), index=True)
    shrine_id: Mapped[int | None] = mapped_column(ForeignKey("shrines.id", ondelete="SET NULL"), index=True)
    keywords: Mapped[str | None] = mapped_column(Text)  # cho Trợ lý AI tra cứu
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now, onupdate=now)
    deity: Mapped[Deity | None] = relationship()
    shrine: Mapped[Shrine | None] = relationship()


# ---------- 5. Người dùng ----------
class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(50), unique=True, index=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(10), default="Viewer")
    full_name: Mapped[str | None] = mapped_column(String(255))
    last_login: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    # EXT
    portal_id: Mapped[int | None] = mapped_column(ForeignKey("portals.id", ondelete="SET NULL"))  # phạm vi Editor
    phone: Mapped[str | None] = mapped_column(String(30))
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    portal: Mapped[Portal | None] = relationship()

    @property
    def is_admin(self) -> bool:
        return self.role == "Admin"

    @property
    def is_editor(self) -> bool:
        return self.role in ("Editor", "Admin")

    @property
    def role_label(self) -> str:
        return ROLE_LABEL.get(self.role, self.role)

    def can_edit_shrine(self, shrine: "Shrine") -> bool:
        """Admin: mọi điểm. Editor có cổng: chỉ điểm thuộc cổng mình. Editor không cổng: biên tập mạng lưới (danh mục chung)."""
        if self.is_admin:
            return True
        if self.role != "Editor":
            return False
        return self.portal_id is None or shrine.portal_id == self.portal_id

    def can_manage_services(self, shrine: "Shrine") -> bool:
        """Dữ liệu nội bộ/khách lễ: chỉ ban quản lý của cổng đó (và admin)."""
        return self.is_admin or (self.role == "Editor" and self.portal_id is not None and shrine.portal_id == self.portal_id)


# ---------- EXT: dịch vụ, tâm nguyện, đồng hành ----------
SERVICE_KINDS = {
    "tam_nguyen": ("Gửi lời tâm nguyện – Đăng ký sớ", "Theo lệ nhà đền"),
    "dang_huong": ("Dâng hương", "Nhà đền thực hiện"),
    "le_vat": ("Dâng lễ vật", "Hương – Hoa – Quả"),
    "so": ("Đăng ký sớ", "Theo lệ nhà đền"),
    "dai_le": ("Đăng ký đại lễ", "Theo lịch tổ chức"),
}
WISH_TOPICS = ["Sức khỏe", "Bình an", "Công danh", "Tài lộc", "Học tập", "Cầu duyên", "Cầu tự", "Gia đình"]
STATUS = {
    "dang_ky": "Đã đăng ký", "xac_nhan": "Nhà đền đã xác nhận", "thuc_hien": "Đang thực hiện",
    "hoan_thanh": "Hoàn thành", "tu_choi": "Nhà đền từ chối", "huy": "Đã hủy",
}
FLOW = ["dang_ky", "xac_nhan", "thuc_hien", "hoan_thanh"]


class ServiceRequest(Base):
    __tablename__ = "service_requests"
    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str] = mapped_column(String(20), unique=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), index=True)
    kind: Mapped[str] = mapped_column(String(20))
    topics: Mapped[list] = mapped_column(JSON, default=list)
    # Thông tin riêng tư (họ tên trên sớ, nội dung tâm nguyện): chỉ khách + ban quản lý cổng xem; tự xóa sau hạn
    so_name: Mapped[str | None] = mapped_column(String(255))
    content: Mapped[str | None] = mapped_column(Text)
    consent: Mapped[bool] = mapped_column(Boolean, default=False)
    wanted_date: Mapped[str | None] = mapped_column(String(40))
    status: Mapped[str] = mapped_column(String(20), default="dang_ky", index=True)
    fee: Mapped[int | None] = mapped_column(Integer)  # chi phí lễ vật do nhà đền xác nhận (tách khỏi công đức)
    temple_note: Mapped[str | None] = mapped_column(Text)
    purged: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    closed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    user: Mapped[User] = relationship()
    shrine: Mapped[Shrine] = relationship()
    logs: Mapped[list["RequestLog"]] = relationship(cascade="all, delete-orphan", order_by="RequestLog.id")

    @property
    def status_label(self) -> str:
        return STATUS.get(self.status, self.status)

    @property
    def kind_label(self) -> str:
        return SERVICE_KINDS.get(self.kind, (self.kind,))[0]


class RequestLog(Base):
    __tablename__ = "request_logs"
    id: Mapped[int] = mapped_column(primary_key=True)
    request_id: Mapped[int] = mapped_column(ForeignKey("service_requests.id", ondelete="CASCADE"), index=True)
    actor_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"))
    action: Mapped[str] = mapped_column(String(40))
    note: Mapped[str | None] = mapped_column(Text)
    at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    actor: Mapped[User | None] = relationship()


class Favorite(Base):
    __tablename__ = "favorites"
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), primary_key=True)
    shrine: Mapped[Shrine] = relationship()


class Subscription(Base):
    """Đăng ký nhận thông báo lịch lễ của một điểm thờ."""
    __tablename__ = "subscriptions"
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    shrine_id: Mapped[int] = mapped_column(ForeignKey("shrines.id", ondelete="CASCADE"), primary_key=True)
    shrine: Mapped[Shrine] = relationship()


class Contribution(Base):
    """Đóng góp tư liệu từ cộng đồng → ban quản lý / biên tập rà soát."""
    __tablename__ = "contributions"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    shrine_id: Mapped[int | None] = mapped_column(ForeignKey("shrines.id", ondelete="SET NULL"))
    title: Mapped[str] = mapped_column(String(255))
    body: Mapped[str] = mapped_column(Text)
    link: Mapped[str | None] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(20), default="moi")  # moi | da_nhan | khong_dung
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    user: Mapped[User] = relationship()
    shrine: Mapped[Shrine | None] = relationship()


class Question(Base):
    """Câu hỏi nghi lễ Trợ lý AI chuyển tới người quản lý (Human-led)."""
    __tablename__ = "questions"
    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"))
    shrine_id: Mapped[int | None] = mapped_column(ForeignKey("shrines.id", ondelete="SET NULL"))
    text: Mapped[str] = mapped_column(Text)
    answer: Mapped[str | None] = mapped_column(Text)
    answered_by: Mapped[int | None] = mapped_column(ForeignKey("users.id", ondelete="SET NULL"))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    answered_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    user: Mapped[User | None] = relationship(foreign_keys=[user_id])
    shrine: Mapped[Shrine | None] = relationship()
