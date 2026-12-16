"""Mô hình dữ liệu Đạo Mẫu (Linh Địa Việt 2).

Ba khối: (1) di sản — thần linh, điểm thờ, thủ nhang, tư liệu truyền khẩu, lịch tiệc;
(2) dịch vụ từ xa — yêu cầu vấn hầu / dâng lễ / tâm nguyện, nhật ký xử lý;
(3) mạng lưới — đề cử điểm thờ mới.
Công đức KHÔNG đi qua nền tảng: chỉ lưu thông tin tài khoản của điểm thờ để hiển thị.
"""
from datetime import date, datetime, timezone

from sqlalchemy import JSON, Boolean, Date, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from .db import Base


def now() -> datetime:
    return datetime.now(timezone.utc)


ROLES = {
    "customer": "Khách lễ",
    "coordinator": "Điều phối viên",
    "keeper": "Thủ nhang",
    "admin": "Quản trị",
}

# Bốn phủ và màu truyền thống dùng trong giao diện.
PHU = {
    "thien": ("Thiên phủ", "#b31d27"),
    "nhac": ("Nhạc phủ (Thượng Ngàn)", "#24732f"),
    "thoai": ("Thoải phủ", "#1574ad"),
    "dia": ("Địa phủ", "#a87a14"),
}


class User(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    login: Mapped[str] = mapped_column(String(120), unique=True, index=True)  # email hoặc số điện thoại
    name: Mapped[str] = mapped_column(String(120))
    phone: Mapped[str] = mapped_column(String(30), default="")
    password_hash: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(String(20), default="customer")
    temple_id: Mapped[int | None] = mapped_column(ForeignKey("temples.id"), nullable=True)
    is_backup: Mapped[bool] = mapped_column(Boolean, default=False)  # người thay thế của điều phối viên
    active: Mapped[bool] = mapped_column(Boolean, default=True)
    demo: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)

    temple: Mapped["Temple | None"] = relationship(foreign_keys=[temple_id])

    @property
    def is_admin(self) -> bool:
        return self.role == "admin"

    @property
    def is_staff(self) -> bool:
        return self.role in ("keeper", "coordinator") and self.temple_id is not None

    @property
    def role_label(self) -> str:
        return ROLES.get(self.role, self.role)


class Temple(Base):
    __tablename__ = "temples"
    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(160))
    cluster: Mapped[str] = mapped_column(String(160), default="")  # vd "Cụm di tích Phủ Dầy"
    kind: Mapped[str] = mapped_column(String(40), default="phủ")  # phủ / đền / điện / miếu
    address: Mapped[str] = mapped_column(String(255), default="")
    tagline: Mapped[str] = mapped_column(String(255), default="")
    image: Mapped[str] = mapped_column(String(160), default="")
    history: Mapped[str] = mapped_column(Text, default="")
    architecture: Mapped[str] = mapped_column(Text, default="")
    festivals: Mapped[str] = mapped_column(Text, default="")
    sources: Mapped[str] = mapped_column(Text, default="")
    phone: Mapped[str] = mapped_column(String(30), default="")
    zalo: Mapped[str] = mapped_column(String(30), default="")
    # Mạng lưới: hat_nhan (hạt nhân) | thanh_vien | de_cu | khao_sat | dong_thuan | tam_dung
    network_status: Mapped[str] = mapped_column(String(20), default="thanh_vien")
    introduced_by_id: Mapped[int | None] = mapped_column(ForeignKey("temples.id"), nullable=True)
    services_open: Mapped[bool] = mapped_column(Boolean, default=True)
    verified: Mapped[bool] = mapped_column(Boolean, default=False)  # hồ sơ đã được nhà đền xác nhận
    # Công đức: chuyển thẳng vào tài khoản hợp lệ của điểm thờ — nền tảng không giữ tiền.
    bank_bin: Mapped[str] = mapped_column(String(10), default="")
    bank_name: Mapped[str] = mapped_column(String(80), default="")
    bank_account: Mapped[str] = mapped_column(String(40), default="")
    bank_owner: Mapped[str] = mapped_column(String(160), default="")
    bank_verified: Mapped[bool] = mapped_column(Boolean, default=False)
    sort: Mapped[int] = mapped_column(Integer, default=100)

    introduced_by: Mapped["Temple | None"] = relationship(remote_side=[id])
    keepers: Mapped[list["Keeper"]] = relationship(back_populates="temple", order_by="Keeper.sort")


class Deity(Base):
    __tablename__ = "deities"
    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(80), unique=True, index=True)
    group: Mapped[str] = mapped_column(String(40), index=True)  # khóa trong content.GROUPS
    name: Mapped[str] = mapped_column(String(160))
    alt_names: Mapped[str] = mapped_column(String(255), default="")
    phu: Mapped[str] = mapped_column(String(10), default="")  # thien/nhac/thoai/dia
    summary: Mapped[str] = mapped_column(String(400), default="")
    body: Mapped[str] = mapped_column(Text, default="")
    variants: Mapped[str] = mapped_column(Text, default="")  # dị bản
    places: Mapped[str] = mapped_column(Text, default="")  # nơi thờ chính
    tiec: Mapped[str] = mapped_column(String(80), default="")  # ngày tiệc (âm lịch), dạng chữ
    sources: Mapped[str] = mapped_column(Text, default="")
    sort: Mapped[int] = mapped_column(Integer, default=100)


class Keeper(Base):
    """Thủ nhang qua các thế hệ (Người Giữ Lửa). Khung thu thập — không tự suy diễn phả hệ."""
    __tablename__ = "keepers"
    id: Mapped[int] = mapped_column(primary_key=True)
    temple_id: Mapped[int] = mapped_column(ForeignKey("temples.id"), index=True)
    name: Mapped[str] = mapped_column(String(160))
    alias: Mapped[str] = mapped_column(String(120), default="")
    current: Mapped[bool] = mapped_column(Boolean, default=False)
    period: Mapped[str] = mapped_column(String(120), default="")  # thời gian phụng sự
    life: Mapped[str] = mapped_column(String(120), default="")  # năm sinh/mất nếu có
    contributions: Mapped[str] = mapped_column(Text, default="")
    memories: Mapped[str] = mapped_column(Text, default="")
    verification: Mapped[str] = mapped_column(String(255), default="Chờ xác nhận")
    verified_by: Mapped[str] = mapped_column(String(160), default="")
    publish_scope: Mapped[str] = mapped_column(String(20), default="public")  # public | internal
    note: Mapped[str] = mapped_column(String(255), default="")
    sort: Mapped[int] = mapped_column(Integer, default=100)

    temple: Mapped[Temple] = relationship(back_populates="keepers")


class OralHistory(Base):
    """Tư liệu truyền khẩu: lời kể, hình ảnh, văn bản — lưu nguồn, quyền sử dụng, người rà soát, dị bản."""
    __tablename__ = "oral_histories"
    id: Mapped[int] = mapped_column(primary_key=True)
    temple_id: Mapped[int] = mapped_column(ForeignKey("temples.id"), index=True)
    keeper_id: Mapped[int | None] = mapped_column(ForeignKey("keepers.id"), nullable=True)
    kind: Mapped[str] = mapped_column(String(20), default="loi_ke")  # loi_ke | hinh_anh | tu_lieu
    title: Mapped[str] = mapped_column(String(200))
    teller: Mapped[str] = mapped_column(String(160), default="")
    recorded_on: Mapped[str] = mapped_column(String(40), default="")
    content: Mapped[str] = mapped_column(Text, default="")
    source: Mapped[str] = mapped_column(String(255), default="")
    rights: Mapped[str] = mapped_column(String(255), default="Chưa có văn bản đồng ý sử dụng")
    reviewer: Mapped[str] = mapped_column(String(160), default="")
    status: Mapped[str] = mapped_column(String(20), default="draft")  # draft | reviewed | public
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)

    keeper: Mapped[Keeper | None] = relationship()


class Festival(Base):
    """Ngày tiệc / lễ hội theo âm lịch. temple_id None = ngày chung của tín ngưỡng."""
    __tablename__ = "festivals"
    id: Mapped[int] = mapped_column(primary_key=True)
    temple_id: Mapped[int | None] = mapped_column(ForeignKey("temples.id"), nullable=True, index=True)
    name: Mapped[str] = mapped_column(String(200))
    lunar_month: Mapped[int] = mapped_column(Integer)
    lunar_day: Mapped[int] = mapped_column(Integer)
    lunar_day_end: Mapped[int | None] = mapped_column(Integer, nullable=True)
    kind: Mapped[str] = mapped_column(String(20), default="tiec")  # tiec | hoi | tuan_tiet | nha_den
    description: Mapped[str] = mapped_column(Text, default="")
    image: Mapped[str] = mapped_column(String(160), default="")
    verified: Mapped[bool] = mapped_column(Boolean, default=False)

    temple: Mapped[Temple | None] = relationship()


REQUEST_TYPES = {
    "van_hau": ("Vấn hầu", "VH", "#1574ad"),
    "dang_le": ("Dâng lễ", "DL", "#b31d27"),
    "tam_nguyen": ("Tâm nguyện", "TN", "#24732f"),
}

STATUSES = {
    "moi": "Mới gửi",
    "dang_xem": "Nhà đền đang xem xét",
    "dieu_chinh": "Nhà đền đề nghị điều chỉnh",
    "xac_nhan": "Đã xác nhận",
    "hoan_tat": "Hoàn tất",
    "tu_choi": "Nhà đền từ chối",
    "huy": "Đã hủy",
}
OPEN_STATUSES = ("moi", "dang_xem", "dieu_chinh", "xac_nhan")
CLOSED_STATUSES = ("hoan_tat", "tu_choi", "huy")

VAN_HAU_NEEDS = {"cung_van": "Cung văn", "hau_dang": "Hầu dâng", "le_vat": "Lễ vật", "khan_ao": "Khăn áo và đạo cụ"}
DANG_LE_FORMS = {
    "dang_so": "Dâng sớ",
    "dang_le": "Dâng lễ và lễ vật",
    "ket_hop": "Dâng sớ kết hợp dâng lễ",
}
TAM_NGUYEN_KINDS = {"loi_cau": "Gửi lời cầu nguyện", "hoi_dap": "Hỏi đáp, xin hướng dẫn"}
DATE_HINTS = {"ram": "Ngày Rằm", "mung_mot": "Ngày Mùng một", "ngay_khac": "Ngày khác"}
PAYMENT = {"none": "Không phát sinh", "cho": "Chờ khách chuyển", "khach_bao": "Khách báo đã chuyển", "da_nhan": "Nhà đền đã nhận"}


class ServiceRequest(Base):
    __tablename__ = "service_requests"
    id: Mapped[int] = mapped_column(primary_key=True)
    code: Mapped[str] = mapped_column(String(20), unique=True, index=True)
    type: Mapped[str] = mapped_column(String(20), index=True)
    subtype: Mapped[str] = mapped_column(String(20), default="")  # hình thức dâng lễ / loại tâm nguyện
    temple_id: Mapped[int] = mapped_column(ForeignKey("temples.id"), index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), index=True)
    contact_name: Mapped[str] = mapped_column(String(120), default="")
    contact_phone: Mapped[str] = mapped_column(String(30), default="")
    date_hint: Mapped[str] = mapped_column(String(20), default="")
    preferred_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    preferred_slot: Mapped[str] = mapped_column(String(40), default="")  # sáng / chiều / tối / giờ cụ thể
    needs: Mapped[list] = mapped_column(JSON, default=list)
    offerings: Mapped[str] = mapped_column(Text, default="")
    # Nội dung riêng tư (tâm nguyện, nội dung sớ): chỉ người gửi và nhà đền được xem; tự xóa khi hết mục đích.
    private_text: Mapped[str] = mapped_column(Text, default="")
    private_consent: Mapped[bool] = mapped_column(Boolean, default=False)
    private_purged: Mapped[bool] = mapped_column(Boolean, default=False)
    allow_media: Mapped[bool] = mapped_column(Boolean, default=False)  # đồng ý nhận ảnh/video xác nhận
    status: Mapped[str] = mapped_column(String(20), default="moi", index=True)
    confirmed_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    confirmed_slot: Mapped[str] = mapped_column(String(40), default="")
    cost_vnd: Mapped[int | None] = mapped_column(Integer, nullable=True)
    cost_note: Mapped[str] = mapped_column(String(255), default="")
    payment: Mapped[str] = mapped_column(String(20), default="none")
    temple_note: Mapped[str] = mapped_column(Text, default="")
    completion_note: Mapped[str] = mapped_column(Text, default="")
    evidence: Mapped[list] = mapped_column(JSON, default=list)  # tên file ảnh xác nhận (nếu khách đồng ý)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now, onupdate=now)
    closed_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)

    temple: Mapped[Temple] = relationship()
    user: Mapped[User] = relationship()
    logs: Mapped[list["RequestLog"]] = relationship(back_populates="request", order_by="RequestLog.id",
                                                    cascade="all, delete-orphan")

    @property
    def type_label(self) -> str:
        return REQUEST_TYPES[self.type][0]

    @property
    def color(self) -> str:
        return REQUEST_TYPES[self.type][2]

    @property
    def status_label(self) -> str:
        return STATUSES.get(self.status, self.status)

    @property
    def subtype_label(self) -> str:
        return DANG_LE_FORMS.get(self.subtype) or TAM_NGUYEN_KINDS.get(self.subtype) or ""

    @property
    def needs_label(self) -> str:
        return ", ".join(VAN_HAU_NEEDS.get(n, n) for n in (self.needs or [])) or "Không"

    @property
    def date_label(self) -> str:
        parts = []
        if self.date_hint and self.date_hint != "ngay_khac":
            parts.append(DATE_HINTS.get(self.date_hint, self.date_hint))
        if self.preferred_date:
            parts.append(self.preferred_date.strftime("%d/%m/%Y"))
        if self.preferred_slot:
            parts.append(self.preferred_slot)
        return " • ".join(parts) or "Chưa chọn"

    @property
    def is_open(self) -> bool:
        return self.status in OPEN_STATUSES


class RequestLog(Base):
    """Nhật ký xử lý + nhật ký truy cập nội dung riêng tư."""
    __tablename__ = "request_logs"
    id: Mapped[int] = mapped_column(primary_key=True)
    request_id: Mapped[int] = mapped_column(ForeignKey("service_requests.id"), index=True)
    at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    actor_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    actor_name: Mapped[str] = mapped_column(String(120), default="")
    action: Mapped[str] = mapped_column(String(40))
    note: Mapped[str] = mapped_column(Text, default="")

    request: Mapped[ServiceRequest] = relationship(back_populates="logs")


NOMINATION_STATUSES = {
    "de_cu": "Được đề cử",
    "khao_sat": "Đang khảo sát",
    "dong_thuan": "Đã đồng thuận",
    "chinh_thuc": "Điểm chính thức",
    "du_phong": "Dự phòng",
    "tu_choi": "Không tiếp tục",
}


class Nomination(Base):
    """Phiếu giới thiệu điểm thờ: thủ nhang hạt nhân đề cử, đội dự án khảo sát, đơn vị tự quyết định."""
    __tablename__ = "nominations"
    id: Mapped[int] = mapped_column(primary_key=True)
    from_temple_id: Mapped[int | None] = mapped_column(ForeignKey("temples.id"), nullable=True)
    created_by_id: Mapped[int | None] = mapped_column(ForeignKey("users.id"), nullable=True)
    name: Mapped[str] = mapped_column(String(160))
    kind: Mapped[str] = mapped_column(String(40), default="đền")
    address: Mapped[str] = mapped_column(String(255), default="")
    keeper_name: Mapped[str] = mapped_column(String(160), default="")
    contact: Mapped[str] = mapped_column(String(120), default="")
    reason: Mapped[str] = mapped_column(Text, default="")
    status: Mapped[str] = mapped_column(String(20), default="de_cu")
    survey_note: Mapped[str] = mapped_column(Text, default="")
    temple_id: Mapped[int | None] = mapped_column(ForeignKey("temples.id"), nullable=True)  # khi đã thành điểm thờ
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)

    from_temple: Mapped[Temple | None] = relationship(foreign_keys=[from_temple_id])

    @property
    def status_label(self) -> str:
        return NOMINATION_STATUSES.get(self.status, self.status)
