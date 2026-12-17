"""Nghiệp vụ dùng chung giữa web và API."""
import math
import secrets
from datetime import date, datetime, timedelta, timezone

from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from . import lunar
from .config import get_settings
from .models import (FLOW, Deity, Festival, HeritageDoc, RequestLog, ServiceRequest, Shrine, ShrineDeity, User, now)
from .web import matches, today_local


def all_shrines(db: Session) -> list[Shrine]:
    return list(db.scalars(select(Shrine).options(
        selectinload(Shrine.deities), selectinload(Shrine.category), selectinload(Shrine.province),
        selectinload(Shrine.portal), selectinload(Shrine.festivals), selectinload(Shrine.media), selectinload(Shrine.themes),
    ).order_by(Shrine.priority_tier, Shrine.code)))


def shrine_by_code(db: Session, code: str) -> Shrine:
    sh = db.scalar(select(Shrine).filter_by(code=code.upper()))
    if sh is None and code.isdigit():
        sh = db.get(Shrine, int(code))
    if sh is None:
        raise HTTPException(404, "Không tìm thấy điểm thờ")
    return sh


def filter_shrines(shrines: list[Shrine], q: str = "", province: str = "", deity: int | None = None,
                   category: int | None = None, has_coords: bool | None = None) -> list[Shrine]:
    out = []
    for s in shrines:
        if q and not matches(q, s.name, s.address, s.code, s.other_deities, s.province.name if s.province else "",
                             s.old_province, " ".join(d.name for d in s.deities)):
            continue
        if province and (not s.province or s.province.name != province):
            continue
        if deity and deity not in {d.id for d in s.deities}:
            continue
        if category and s.category_id != category:
            continue
        if has_coords is not None and s.has_coords != has_coords:
            continue
        out.append(s)
    return out


def km(lat1: float, lng1: float, lat2: float, lng2: float) -> float:
    r = math.pi / 180
    h = (math.sin((lat2 - lat1) * r / 2) ** 2 +
         math.cos(lat1 * r) * math.cos(lat2 * r) * math.sin((lng2 - lng1) * r / 2) ** 2)
    return 2 * 6371 * math.asin(math.sqrt(h))


def public_props(s: Shrine) -> dict:
    """Thuộc tính công khai (không gồm ghi chú nghiên cứu nội bộ `notes`)."""
    return {
        "id": s.id, "code": s.code, "name": s.name, "category_id": s.category_id,
        "category": s.category.name if s.category else None, "address": s.address,
        "province": s.province.name if s.province else None, "old_province": s.old_province, "phone": s.phone,
        "legend": s.legend, "priority_tier": s.priority_tier,
        "notes": None,  # giữ khóa theo API_Documentation.md; ghi chú nội bộ không công khai
        "theme_ids": [t.id for t in s.themes], "deity_ids": [d.id for d in s.deities],
        "deities": [d.name for d in s.deities],
        "festivals": [{"festival_name": f.festival_name, "date_lunar": f.date_lunar, "confirmed": f.confirmed}
                      for f in s.festivals],
        "media": [{"url": m.url, "media_type": m.media_type, "caption": m.caption} for m in s.media],
        "coord_status": s.coord_status, "verify_status": s.verify_status,
        "portal": s.portal.name if s.portal else None, "services_enabled": s.services_enabled,
        "sources": s.sources or [], "map_url": s.map_url,
    }


def feature(s: Shrine, extra: dict | None = None) -> dict:
    geom = {"type": "Point", "coordinates": [s.lng, s.lat]} if s.has_coords else None
    return {"type": "Feature", "geometry": geom, "properties": {**public_props(s), **(extra or {})}}


def nearby(db: Session, lat: float, lng: float, radius_km: float = 5.0) -> list[tuple[Shrine, float]]:
    out = [(s, km(lat, lng, s.lat, s.lng)) for s in all_shrines(db) if s.has_coords]
    return sorted([(s, d) for s, d in out if d <= radius_km], key=lambda x: x[1])


def density(db: Session, deity_id: int | None = None) -> list[list[float]]:
    """Mật độ điểm thờ (thay cho 'linh khí'): cường độ = 1/tier, chỉ là thống kê vị trí, không mang ý nghĩa tâm linh."""
    out = []
    for s in all_shrines(db):
        if s.has_coords and (deity_id is None or deity_id in {d.id for d in s.deities}):
            out.append([s.lat, s.lng, round(1 / max(s.priority_tier, 1), 2)])
    return out


# ---------- Lịch lễ ----------

def next_lunar(day: int, month: int | None, start: date) -> date | None:
    """Ngày dương gần nhất ≥ start ứng với ngày âm (month None = hằng tháng)."""
    lu = lunar.solar_to_lunar(start)
    for k in range(0, 14):
        if month is None:
            m, y = (lu.month + k - 1) % 12 + 1, lu.year + (lu.month + k - 1) // 12
        else:
            m, y = month, lu.year + k
            if k > 2:
                break
        d = lunar.lunar_to_solar(day, m, y)
        if d and d >= start:
            return d
    return None


def upcoming(db: Session, days: int = 120, shrine_ids: set[int] | None = None) -> list[dict]:
    """Sự kiện sắp tới: lễ hội có ngày âm + lễ kỳ rằm / mùng một (chung)."""
    t = today_local()
    items = []
    for f in db.scalars(select(Festival).options(selectinload(Festival.shrine))):
        if shrine_ids is not None and f.shrine_id not in shrine_ids:
            continue
        d = next_lunar(f.lunar_day, f.lunar_month, t) if f.lunar_day else None
        items.append({"date": d, "festival": f, "shrine": f.shrine, "title": f.festival_name, "kind": f.kind})
    for k in range(3):
        for day, name in ((1, "Mùng một"), (15, "Rằm")):
            d = next_lunar(day, None, t + timedelta(days=30 * k))
            if d and (d - t).days <= days and not any(i["date"] == d and i["kind"] == "le_ky" for i in items):
                lu = lunar.solar_to_lunar(d)
                items.append({"date": d, "festival": None, "shrine": None, "kind": "le_ky",
                              "title": name + " tháng {m} – lễ kỳ", "title_kw": {"m": lu.month}})
    items.sort(key=lambda i: (i["date"] is None, i["date"] or date.max))
    return items


# ---------- Yêu cầu dịch vụ ----------

TRANSITIONS = {
    "xac_nhan": {"dang_ky"}, "tu_choi": {"dang_ky", "xac_nhan"}, "thuc_hien": {"xac_nhan"},
    "hoan_thanh": {"thuc_hien", "xac_nhan"}, "huy": {"dang_ky", "xac_nhan"},
}
CLOSED = {"hoan_thanh", "tu_choi", "huy"}


def new_code() -> str:
    return "TVV-" + secrets.token_hex(3).upper()


def create_request(db: Session, user: User, shrine: Shrine, kind: str, topics: list[str], so_name: str | None,
                   content: str | None, consent: bool, wanted_date: str | None) -> ServiceRequest:
    if not shrine.services_enabled or not shrine.is_managed:
        raise HTTPException(400, "Điểm thờ này chưa mở dịch vụ từ xa (chỉ kích hoạt khi được chấp thuận).")
    if (content or so_name) and not consent:
        raise HTTPException(400, "Cần đồng ý cho nhà đền xử lý thông tin cá nhân để gửi tâm nguyện / sớ.")
    r = ServiceRequest(code=new_code(), user_id=user.id, shrine_id=shrine.id, kind=kind, topics=topics,
                       so_name=(so_name or "").strip()[:255] or None, content=(content or "").strip()[:4000] or None,
                       consent=consent, wanted_date=(wanted_date or "").strip()[:40] or None)
    db.add(r)
    db.flush()
    db.add(RequestLog(request_id=r.id, actor_id=user.id, action="dang_ky"))
    db.commit()
    return r


def transition(db: Session, r: ServiceRequest, actor: User, to: str, note: str | None = None, fee: int | None = None):
    if to == "huy":
        if actor.id != r.user_id:
            raise HTTPException(403, "Chỉ người đăng ký được hủy")
    elif not actor.can_manage_services(r.shrine):
        raise HTTPException(403, "Chỉ ban quản lý của điểm thờ này")
    if r.status not in TRANSITIONS.get(to, set()):
        raise HTTPException(409, "Không thể chuyển trạng thái từ bước hiện tại")
    r.status = to
    if fee is not None:
        r.fee = max(0, fee)
    if note:
        r.temple_note = note.strip()[:1000]
    if to in CLOSED:
        r.closed_at = now()
    db.add(RequestLog(request_id=r.id, actor_id=actor.id, action=to, note=note))
    db.commit()


def flow_index(status: str) -> int:
    return FLOW.index(status) if status in FLOW else -1


def purge_expired(db: Session) -> int:
    """Xóa nội dung riêng tư (họ tên trên sớ, tâm nguyện) của yêu cầu đã kết thúc quá hạn lưu."""
    cut = datetime.now(timezone.utc) - timedelta(days=get_settings().private_retention_days)
    n = 0
    for r in db.scalars(select(ServiceRequest).where(ServiceRequest.purged.is_(False),
                                                     ServiceRequest.closed_at.is_not(None))):
        closed = r.closed_at if r.closed_at.tzinfo else r.closed_at.replace(tzinfo=timezone.utc)
        if closed < cut:
            r.so_name = r.content = None
            r.purged = True
            n += 1
    db.commit()
    return n


# ---------- Tra cứu tư liệu ----------

def search_heritage(db: Session, q: str, limit: int = 5, lang: str = "vi") -> list[tuple[HeritageDoc, int]]:
    """Chấm điểm theo từ khóa + tiêu đề + nội dung; với en/ko/ja dùng thêm bản dịch và từ khóa đa ngữ (KEYWORDS)."""
    from .catalog import KEYWORDS
    from .i18n import t
    from .web import plain
    pq = plain(q)
    words = [w for w in pq.split() if len(w) > 1]
    scored = []
    for d in db.scalars(select(HeritageDoc).options(selectinload(HeritageDoc.deity))):
        kw = plain(d.keywords)
        title, body = plain(d.title), plain(d.body)
        if lang != "vi":
            title += " " + plain(t(lang, d.title))
            body += " " + plain(t(lang, d.body))
        score = 0
        for w in words:
            score += 3 * (w in kw) + 2 * (w in title) + (w in body)
        phrases = (d.keywords or "").split(";") + KEYWORDS.get(d.slug, [])
        for phrase in phrases:
            ph = plain(phrase)
            if ph and ph in pq:
                score += 6
        if score:
            scored.append((d, score))
    return sorted(scored, key=lambda x: -x[1])[:limit]


def deity_shrine_count(db: Session) -> dict[int, int]:
    out: dict[int, int] = {}
    for sd in db.scalars(select(ShrineDeity)):
        out[sd.deity_id] = out.get(sd.deity_id, 0) + 1
    return out


def main_deities(db: Session) -> list[Deity]:
    return list(db.scalars(select(Deity).where(Deity.is_main.is_(True)).order_by(Deity.id)))
