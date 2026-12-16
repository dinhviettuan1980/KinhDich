"""Nghiệp vụ yêu cầu dịch vụ từ xa: mã yêu cầu, chuyển trạng thái, nhật ký, xóa nội dung riêng tư khi hết mục đích.

Luồng (Hình 2 tài liệu): Tiếp nhận → Nhà đền duyệt (lịch, chi phí) → Thực hiện (người thật, tại điểm thờ) → Xác nhận hoàn tất.
"""
from datetime import timedelta

from fastapi import HTTPException
from sqlalchemy import select

from .config import get_settings
from .models import CLOSED_STATUSES, REQUEST_TYPES, RequestLog, ServiceRequest, User, now

PURGED_TEXT = "[Nội dung riêng tư đã được xóa theo chính sách lưu trữ]"

# trạng thái hiện tại → các trạng thái được phép chuyển tới, theo vai trò
CUSTOMER_MOVES = {
    "huy": ("moi", "dang_xem", "dieu_chinh"),
    "dong_y": ("dieu_chinh",),
}
STAFF_MOVES = {
    "xac_nhan": ("moi", "dang_xem", "dieu_chinh"),
    "dieu_chinh": ("moi", "dang_xem", "dieu_chinh"),
    "tu_choi": ("moi", "dang_xem", "dieu_chinh", "xac_nhan"),
    "hoan_tat": ("xac_nhan",),
}


def new_code(db, type_: str) -> str:
    prefix = REQUEST_TYPES[type_][1]
    codes = db.scalars(select(ServiceRequest.code).where(ServiceRequest.type == type_)).all()
    n = max((int(c.split("-")[1]) for c in codes if c.split("-")[-1].isdigit()), default=0) + 1
    return f"{prefix}-{n:03d}"


def log(db, req: ServiceRequest, actor: User | None, action: str, note: str = "") -> None:
    db.add(RequestLog(request_id=req.id, actor_id=actor.id if actor else None,
                      actor_name=actor.name if actor else "Hệ thống", action=action, note=note))


def _check(req: ServiceRequest, table: dict, action: str) -> None:
    if req.status not in table[action]:
        raise HTTPException(409, f"Không thể thực hiện thao tác này khi yêu cầu đang ở trạng thái \"{req.status_label}\".")


def _close(req: ServiceRequest, status: str) -> None:
    req.status = status
    if status in CLOSED_STATUSES:
        req.closed_at = now()


def customer_action(db, req: ServiceRequest, user: User, action: str) -> None:
    _check(req, CUSTOMER_MOVES, action)
    if action == "huy":
        _close(req, "huy")
        log(db, req, user, "huy", "Khách hủy yêu cầu")
    elif action == "dong_y":
        _close(req, "xac_nhan")
        if req.cost_vnd:
            req.payment = "cho"
        log(db, req, user, "dong_y", "Khách đồng ý phương án điều chỉnh của nhà đền")


def staff_action(db, req: ServiceRequest, user: User, action: str, *, note: str = "", cost_vnd: int | None = None,
                 cost_note: str = "", confirmed_date=None, confirmed_slot: str = "") -> None:
    _check(req, STAFF_MOVES, action)
    note = note.strip()
    if action in ("dieu_chinh", "tu_choi") and not note:
        raise HTTPException(400, "Vui lòng ghi chú lý do / nội dung điều chỉnh để khách nắm rõ.")
    if note:
        req.temple_note = note
    if action in ("xac_nhan", "dieu_chinh"):
        req.cost_vnd = cost_vnd
        req.cost_note = cost_note.strip()
        if confirmed_date:
            req.confirmed_date = confirmed_date
        if confirmed_slot:
            req.confirmed_slot = confirmed_slot.strip()
    if action == "xac_nhan":
        req.confirmed_date = req.confirmed_date or req.preferred_date
        req.confirmed_slot = req.confirmed_slot or req.preferred_slot
        req.payment = "cho" if req.cost_vnd else "none"
        _close(req, "xac_nhan")
    elif action == "dieu_chinh":
        _close(req, "dieu_chinh")
    elif action == "tu_choi":
        _close(req, "tu_choi")
    elif action == "hoan_tat":
        req.completion_note = note
        _close(req, "hoan_tat")
    label = {"xac_nhan": "Xác nhận yêu cầu", "dieu_chinh": "Đề nghị điều chỉnh", "tu_choi": "Từ chối yêu cầu",
             "hoan_tat": "Xác nhận hoàn tất"}[action]
    extra = f" — chi phí {cost_vnd:,}đ".replace(",", ".") if cost_vnd and action in ("xac_nhan", "dieu_chinh") else ""
    log(db, req, user, action, label + extra + (f": {note}" if note else ""))


def purge_private(db, req: ServiceRequest, actor: User | None, reason: str) -> None:
    if req.private_text and not req.private_purged:
        req.private_text = ""
        req.private_purged = True
        log(db, req, actor, "xoa_rieng_tu", reason)


def purge_expired(db) -> int:
    """Xóa lời tâm nguyện riêng tư của các yêu cầu đã kết thúc quá N ngày (PRIVATE_RETENTION_DAYS)."""
    days = get_settings().private_retention_days
    cutoff = now() - timedelta(days=days)
    reqs = db.scalars(select(ServiceRequest).where(ServiceRequest.private_purged.is_(False),
                                                   ServiceRequest.private_text != "",
                                                   ServiceRequest.closed_at.is_not(None),
                                                   ServiceRequest.closed_at < cutoff)).all()
    for r in reqs:
        if r.status in CLOSED_STATUSES:
            purge_private(db, r, None, f"Tự động xóa sau {days} ngày kể từ khi yêu cầu kết thúc")
    if reqs:
        db.commit()
    return len(reqs)


def mark_viewed(db, req: ServiceRequest, user: User) -> None:
    """Nhà đền mở yêu cầu: chuyển 'Mới' → 'Đang xem xét'; ghi nhật ký truy cập nếu có nội dung riêng tư."""
    changed = False
    if req.status == "moi":
        req.status = "dang_xem"
        log(db, req, user, "tiep_nhan", "Nhà đền tiếp nhận yêu cầu")
        changed = True
    if req.private_text:
        last = db.scalar(select(RequestLog).where(RequestLog.request_id == req.id, RequestLog.action == "xem_rieng_tu",
                                                   RequestLog.actor_id == user.id).order_by(RequestLog.id.desc()))
        if not last or (now() - _aware(last.at)) > timedelta(hours=1):
            log(db, req, user, "xem_rieng_tu", "Xem nội dung riêng tư")
            changed = True
    if changed:
        db.commit()


def _aware(dt):
    from datetime import timezone
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def staff_counts(db, temple_id: int | None) -> dict:
    def q(*conds):
        stmt = select(ServiceRequest.id).where(*conds)
        if temple_id:
            stmt = stmt.where(ServiceRequest.temple_id == temple_id)
        return len(db.scalars(stmt).all())
    return {
        "moi": q(ServiceRequest.status == "moi"),
        "cho_duyet": q(ServiceRequest.status.in_(("dang_xem", "dieu_chinh"))),
        "van_hau": q(ServiceRequest.type == "van_hau", ServiceRequest.status.in_(("moi", "dang_xem", "dieu_chinh", "xac_nhan"))),
        "hoan_tat": q(ServiceRequest.status == "hoan_tat"),
    }


__all__ = ["new_code", "log", "customer_action", "staff_action", "purge_private", "purge_expired", "mark_viewed",
           "staff_counts", "PURGED_TEXT"]
