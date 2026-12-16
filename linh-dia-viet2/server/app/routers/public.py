"""Di sản: trang chủ, thần linh, điểm thờ, thủ nhang (Người Giữ Lửa), lịch tiệc Thánh, tìm kiếm, giới thiệu dự án."""
import unicodedata
from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import Response
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import content, lunar, vietqr
from ..config import get_settings
from ..db import get_db
from ..models import Deity, Festival, Keeper, OralHistory, Temple
from ..web import can_manage, current_user, render, today_local

router = APIRouter(dependencies=[Depends(current_user)])

SECTIONS = {
    "lich-su": ("Lịch sử & thần tích", "Tư liệu, dị bản và nguồn", "history"),
    "kien-truc": ("Kiến trúc & ban thờ", "Không gian di tích", "architecture"),
    "le-hoi": ("Lễ hội & nghi lễ", "Lịch tiệc và hoạt động", "festivals"),
}


def _temple(db: Session, slug: str) -> Temple:
    t = db.scalar(select(Temple).where(Temple.slug == slug))
    if not t:
        raise HTTPException(404, "Không tìm thấy điểm thờ")
    return t


def _upcoming(db: Session, limit: int = 3) -> list[tuple[Festival, date]]:
    """Các ngày tiệc sắp tới (tính ngày dương của năm âm hiện tại / năm sau)."""
    today = today_local()
    ly = lunar.solar_to_lunar(today).year
    out = []
    for f in db.scalars(select(Festival)):
        for y in (ly, ly + 1):
            d = lunar.lunar_to_solar(f.lunar_day_end or f.lunar_day, f.lunar_month, y)
            if d and d >= today:
                out.append((f, lunar.lunar_to_solar(f.lunar_day, f.lunar_month, y)))
                break
    out.sort(key=lambda x: x[1])
    return out[:limit]


@router.get("/")
def home(request: Request, db: Session = Depends(get_db)):
    return render(request, "public/home.html", {"upcoming": _upcoming(db)})


@router.get("/di-san")
def heritage(request: Request, db: Session = Depends(get_db)):
    temples = db.scalars(select(Temple).order_by(Temple.sort, Temple.name)).all()
    return render(request, "public/heritage.html", {"temples": temples})


def fold(text: str | None) -> str:
    """Bỏ dấu tiếng Việt + chữ thường + gom khoảng trắng: 'PHỦ Dầy' / 'phu day' / dấu tổ hợp (NFD) đều về 'phu day'."""
    t = unicodedata.normalize("NFD", text or "").replace("đ", "d").replace("Đ", "D")
    t = "".join(ch for ch in t if unicodedata.category(ch) != "Mn")
    return " ".join(t.lower().split())


def _match(words: list[str], *fields) -> bool:
    hay = fold(" ".join(f or "" for f in fields))
    return all(w in hay for w in words)


@router.get("/tim-kiem")
def search(request: Request, q: str = "", db: Session = Depends(get_db)):
    """Tìm không cần gõ dấu, không phân biệt hoa thường; mọi từ đều phải có mặt (dữ liệu nhỏ nên lọc trong Python)."""
    q = q.strip()[:80]
    res = {"deities": [], "temples": [], "festivals": [], "keepers": []}
    words = fold(q).split()
    if words:
        res["deities"] = [d for d in db.scalars(select(Deity).order_by(Deity.sort))
                          if _match(words, d.name, d.alt_names, d.summary, d.places, d.tiec, content.GROUP_MAP[d.group][1])]
        res["temples"] = [t for t in db.scalars(select(Temple).order_by(Temple.sort))
                          if _match(words, t.name, t.cluster, t.address, t.tagline, t.kind)]
        res["festivals"] = [f for f in db.scalars(select(Festival).order_by(Festival.lunar_month, Festival.lunar_day))
                            if _match(words, f.name, f.description, f.temple.name if f.temple else "",
                                      f.temple.cluster if f.temple else "")]
        res["keepers"] = [k for k in db.scalars(select(Keeper).where(Keeper.publish_scope == "public"))
                          if _match(words, k.name, k.alias, k.temple.name)]
    return render(request, "public/search.html", {"q": q, "res": res, "total": sum(len(v) for v in res.values())})


@router.get("/than-linh")
def deities(request: Request, db: Session = Depends(get_db)):
    counts = {}
    for d in db.scalars(select(Deity)):
        counts[d.group] = counts.get(d.group, 0) + 1
    return render(request, "public/deities.html", {"groups": content.GROUPS, "counts": counts})


@router.get("/than-linh/hang/{group}")
def deity_group(request: Request, group: str, db: Session = Depends(get_db)):
    g = content.GROUP_MAP.get(group)
    if not g:
        raise HTTPException(404, "Không có hàng Thánh này")
    items = db.scalars(select(Deity).where(Deity.group == group).order_by(Deity.sort)).all()
    return render(request, "public/deity_group.html", {"g": g, "items": items, "intro": content.GROUP_INTRO.get(group, "")})


@router.get("/than-linh/{slug}")
def deity(request: Request, slug: str, db: Session = Depends(get_db)):
    d = db.scalar(select(Deity).where(Deity.slug == slug))
    if not d:
        raise HTTPException(404, "Không tìm thấy vị Thánh")
    siblings = db.scalars(select(Deity).where(Deity.group == d.group, Deity.id != d.id).order_by(Deity.sort)).all()
    return render(request, "public/deity.html", {"d": d, "g": content.GROUP_MAP[d.group], "siblings": siblings})


@router.get("/diem-tho")
def temples(request: Request, db: Session = Depends(get_db)):
    return render(request, "public/temples.html", {"temples": db.scalars(select(Temple).order_by(Temple.sort)).all()})


@router.get("/diem-tho/{slug}")
def temple(request: Request, slug: str, db: Session = Depends(get_db)):
    t = _temple(db, slug)
    return render(request, "public/temple.html", {"t": t, "sections": SECTIONS})


@router.get("/diem-tho/{slug}/qr.svg")
def temple_qr(slug: str, db: Session = Depends(get_db)):
    """QR dẫn tới hồ sơ điểm thờ — in và đặt tại vị trí được nhà đền phê duyệt."""
    t = _temple(db, slug)
    from ..web import u
    url = get_settings().public_base_url.rstrip("/") + u(f"/diem-tho/{t.slug}")
    return Response(vietqr.svg(url, scale=8), media_type="image/svg+xml")


@router.get("/diem-tho/{slug}/thu-nhang")
def keepers(request: Request, slug: str, db: Session = Depends(get_db)):
    t = _temple(db, slug)
    user = request.state.user
    staff = can_manage(user, t.id)
    ks = [k for k in t.keepers if staff or k.publish_scope == "public"]
    oral = db.scalars(select(OralHistory).where(OralHistory.temple_id == t.id,
                                                OralHistory.status.in_(("public",) if not staff else ("public", "reviewed", "draft"))
                                                ).order_by(OralHistory.id.desc())).all()
    return render(request, "public/keepers.html", {"t": t, "current": [k for k in ks if k.current],
                                                   "former": [k for k in ks if not k.current], "oral": oral,
                                                   "questions": content.INTERVIEW_QUESTIONS, "staff": staff})


@router.get("/diem-tho/{slug}/thu-nhang/{kid}")
def keeper(request: Request, slug: str, kid: int, db: Session = Depends(get_db)):
    t = _temple(db, slug)
    k = db.get(Keeper, kid)
    if not k or k.temple_id != t.id or (k.publish_scope != "public" and not can_manage(request.state.user, t.id)):
        raise HTTPException(404, "Không tìm thấy hồ sơ")
    oral = db.scalars(select(OralHistory).where(OralHistory.keeper_id == k.id, OralHistory.status == "public")).all()
    return render(request, "public/keeper.html", {"t": t, "k": k, "oral": oral})


@router.get("/diem-tho/{slug}/{section}")
def temple_section(request: Request, slug: str, section: str, db: Session = Depends(get_db)):
    t = _temple(db, slug)
    if section not in SECTIONS:
        raise HTTPException(404, "Không có mục này")
    title, sub, field = SECTIONS[section]
    fests = db.scalars(select(Festival).where(Festival.temple_id == t.id)).all() if section == "le-hoi" else []
    return render(request, "public/temple_section.html", {"t": t, "title": title, "sub": sub,
                                                          "text": getattr(t, field), "fests": fests})


@router.get("/lich-tiec")
def calendar(request: Request, m: int | None = None, y: int | None = None, db: Session = Depends(get_db)):
    today = today_local()
    lt = lunar.solar_to_lunar(today)
    m = m or lt.month
    y = y or lt.year
    if m < 1:
        m, y = 12, y - 1
    if m > 12:
        m, y = 1, y + 1
    length = lunar.lunar_month_length(m, y)
    start = lunar.lunar_to_solar(1, m, y)
    fests = db.scalars(select(Festival).where(Festival.lunar_month == m)).all()
    marks: dict[int, list[Festival]] = {}
    for f in fests:
        for d in range(f.lunar_day, (f.lunar_day_end or f.lunar_day) + 1):
            marks.setdefault(d, []).append(f)
    from datetime import timedelta
    days = []
    for d in range(1, length + 1):
        sd = start + timedelta(days=d - 1)
        days.append({"d": d, "solar": sd, "today": sd == today, "marks": marks.get(d, []),
                     "tuan": d in (1, 15)})
    lead = start.weekday()  # ô trống đầu tháng (T2 = 0)
    featured = next((f for f in fests if f.image), None) or (fests[0] if fests else None)
    return render(request, "public/calendar.html", {
        "m": m, "y": y, "year_name": lunar.can_chi_year(y), "days": days, "lead": lead, "fests": sorted(fests, key=lambda f: f.lunar_day),
        "featured": featured, "start": start, "end": start + timedelta(days=length - 1), "upcoming": _upcoming(db, 5)})


@router.get("/le-hoi/{fid}")
def festival(request: Request, fid: int, db: Session = Depends(get_db)):
    f = db.get(Festival, fid)
    if not f:
        raise HTTPException(404, "Không tìm thấy sự kiện")
    ly = lunar.solar_to_lunar(today_local()).year
    dates = [(y, lunar.lunar_to_solar(f.lunar_day, f.lunar_month, y)) for y in (ly, ly + 1)]
    return render(request, "public/festival.html", {"f": f, "dates": dates, "can_chi": lunar.can_chi_year})


@router.get("/gioi-thieu")
def about(request: Request):
    return render(request, "public/about.html")
