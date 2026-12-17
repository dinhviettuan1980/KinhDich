"""Màn 01–08: trang chủ, Đức Thánh, đền trung tâm, hệ thống điểm thờ, bản đồ, kho di sản, trợ lý AI, lịch lễ hội."""
import json
from urllib.parse import urlencode

from fastapi import APIRouter, Depends, Form, HTTPException, Request
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.orm import Session

from .. import content as C
from .. import services as S
from ..assistant import SUGGESTIONS, answer
from ..db import get_db
from ..models import (HERITAGE_KINDS, Category, Deity, DeityRelation, Favorite, HeritageDoc, Portal, Province,
                      Question, Shrine, Subscription, User)
from ..security import check_csrf, rate_limit
from ..web import current_user, flash, render, u

router = APIRouter()


@router.get("/")
def home(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    central = S.shrine_by_code(db, "LDV-001")
    total = db.query(Shrine).count()
    return render(request, "home.html", {"central": central, "total": total,
                                         "provinces": db.query(Province).count(), "nav": "home"})


@router.get("/gioi-thieu")
def about(request: Request, user: User | None = Depends(current_user)):
    return render(request, "about.html", {"nav": "home"})


# ---------- 02. Đức Thánh / vị thần ----------
@router.get("/duc-thanh")
def central_deity(request: Request):
    return RedirectResponse(u("/vi-than/trieu-viet-vuong"), 302)


@router.get("/vi-than")
def deities(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    counts = S.deity_shrine_count(db)
    allds = db.scalars(select(Deity).order_by(Deity.is_main.desc(), Deity.id)).all()
    return render(request, "deities.html", {"deities": allds, "counts": counts, "nav": "shrines"})


@router.get("/vi-than/{slug}")
def deity(slug: str, request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    d = db.scalar(select(Deity).filter_by(slug=slug))
    if not d:
        raise HTTPException(404, "Không tìm thấy vị thần")
    rels = db.scalars(select(DeityRelation).filter_by(deity_id=d.id)).all()
    docs = db.scalars(select(HeritageDoc).filter_by(deity_id=d.id).order_by(HeritageDoc.id)).all()
    shrines = S.filter_shrines(S.all_shrines(db), deity=d.id)
    fest = [i for i in S.upcoming(db, shrine_ids={s.id for s in shrines}) if i["kind"] != "le_ky"]
    return render(request, "deity.html", {"d": d, "rels": rels, "docs": docs, "shrines": shrines, "fest": fest,
                                          "nav": "shrines"})


# ---------- 03/04. Điểm thờ ----------
@router.get("/diem-tho")
def shrines(request: Request, q: str = "", tinh: str = "", vi_than: int | None = None, loai: int | None = None,
            toa_do: str = "", db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    allsh = S.all_shrines(db)
    hc = {"co": True, "chua": False}.get(toa_do)
    items = S.filter_shrines(allsh, q, tinh, vi_than, loai, hc)
    provs = sorted({s.province.name for s in allsh if s.province})
    cur = {"q": q, "tinh": tinh, "vi_than": vi_than or "", "loai": loai or "", "toa_do": toa_do}

    def qs(**kw) -> str:
        return "?" + urlencode({k: v for k, v in {**cur, **kw}.items() if v})
    return render(request, "shrines.html", {
        "items": items, "q": q, "tinh": tinh, "vi_than": vi_than, "loai": loai, "toa_do": toa_do, "provinces": provs,
        "main_deities": S.main_deities(db), "categories": db.scalars(select(Category).order_by(Category.name)).all(),
        "total": len(allsh), "qs": qs, "nav": "shrines"})


@router.get("/diem-tho/{code}")
def shrine(code: str, request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    s = S.shrine_by_code(db, code)
    docs = db.scalars(select(HeritageDoc).filter_by(shrine_id=s.id)).all()
    fav = sub = False
    if user:
        fav = db.get(Favorite, (user.id, s.id)) is not None
        sub = db.get(Subscription, (user.id, s.id)) is not None
    sections = C.CENTRAL_SECTIONS if s.code == "LDV-001" else []
    return render(request, "shrine.html", {"s": s, "docs": docs, "fav": fav, "sub": sub, "sections": sections,
                                           "nav": "shrines"})


@router.post("/diem-tho/{code}/yeu-thich", dependencies=[Depends(check_csrf)])
def toggle_fav(code: str, request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    return _toggle(code, request, db, user, Favorite, "Đã thêm vào điểm thờ yêu thích", "Đã bỏ khỏi yêu thích")


@router.post("/diem-tho/{code}/nhan-lich", dependencies=[Depends(check_csrf)])
def toggle_sub(code: str, request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    return _toggle(code, request, db, user, Subscription, "Đã đăng ký nhận thông báo lịch lễ", "Đã hủy nhận thông báo")


def _toggle(code, request, db, user, model, on_msg, off_msg):
    if not user:
        return RedirectResponse(u("/dang-nhap") + f"?next={u('/diem-tho/' + code)}", 303)
    s = S.shrine_by_code(db, code)
    row = db.get(model, (user.id, s.id))
    if row:
        db.delete(row)
        flash(request, off_msg)
    else:
        db.add(model(user_id=user.id, shrine_id=s.id))
        flash(request, on_msg)
    db.commit()
    return RedirectResponse(u(f"/diem-tho/{s.code}"), 303)


# ---------- 05. Bản đồ ----------
@router.get("/ban-do")
def map_page(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    allsh = S.all_shrines(db)
    pts = [{"c": s.code, "n": s.name, "lat": s.lat, "lng": s.lng, "a": s.address, "p": s.province.name if s.province else "",
            "d": [d.id for d in s.deities], "st": s.coord_status} for s in allsh if s.has_coords]
    fest = [i for i in S.upcoming(db, days=90) if i["kind"] != "le_ky"][:4]
    from ..i18n import req_lang, t
    lang = req_lang(request)
    js_t = {k: t(lang, v) for k, v in {
        "hs": "Quần đảo Hoàng Sa", "ts": "Quần đảo Trường Sa", "vn": "Việt Nam", "profile": "Xem hồ sơ",
        "dir": "Chỉ đường", "add": "Thêm vào hành trình", "added": "Đã thêm ✓", "nogeo": "Trình duyệt không hỗ trợ định vị.",
        "locating": "Đang định vị…", "you": "Vị trí của bạn", "nearest": "Gần bạn nhất",
        "denied": "Không lấy được vị trí. Hãy cho phép định vị trong trình duyệt."}.items()}
    return render(request, "map.html", {"js_t": js_t,
        "points_json": json.dumps(pts, ensure_ascii=False), "n_points": len(pts), "total": len(allsh),
        "main_deities": S.main_deities(db), "fest": fest, "nav": "map"})


# ---------- 06. Kho dữ liệu di sản ----------
@router.get("/kho-di-san")
def heritage(request: Request, q: str = "", db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    counts = {k: db.query(HeritageDoc).filter_by(kind=k).count() for k in HERITAGE_KINDS}
    from ..i18n import req_lang
    hits = [d for d, _ in S.search_heritage(db, q, limit=20, lang=req_lang(request))] if q else []
    return render(request, "heritage.html", {"counts": counts, "q": q, "hits": hits, "nav": "home"})


@router.get("/kho-di-san/{kind}")
def heritage_kind(kind: str, request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    if kind not in HERITAGE_KINDS:
        raise HTTPException(404, "Không có nhóm tư liệu này")
    docs = db.scalars(select(HeritageDoc).filter_by(kind=kind).order_by(HeritageDoc.id)).all()
    return render(request, "heritage_kind.html", {"kind": kind, "docs": docs, "nav": "home"})


@router.get("/kho-di-san/{kind}/{slug}")
def heritage_doc(kind: str, slug: str, request: Request, db: Session = Depends(get_db),
                 user: User | None = Depends(current_user)):
    d = db.scalar(select(HeritageDoc).filter_by(kind=kind, slug=slug))
    if not d:
        raise HTTPException(404, "Không tìm thấy tư liệu")
    return render(request, "heritage_doc.html", {"d": d, "nav": "home"})


# ---------- 07. Trợ lý Di sản AI ----------
@router.get("/tro-ly")
def assistant_page(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    # Phiên chỉ lưu câu hỏi (cookie nhỏ); câu trả lời tra cứu lại mỗi lần hiển thị → luôn theo dữ liệu mới nhất
    from ..i18n import req_lang
    lang = req_lang(request)
    chat = [{"q": q, "a": answer(db, q, lang)} for q in request.session.get("chat", [])]
    return render(request, "assistant.html", {"chat": chat, "suggestions": SUGGESTIONS, "nav": "ai"})


@router.post("/tro-ly", dependencies=[Depends(check_csrf), Depends(rate_limit("tro-ly", 30, 60))])
def assistant_ask(request: Request, q: str = Form(""), db: Session = Depends(get_db),
                  user: User | None = Depends(current_user)):
    q = q.strip()[:500]
    if q:
        request.session["chat"] = (request.session.get("chat", []) + [q[:300]])[-6:]
    return RedirectResponse(u("/tro-ly") + "#cuoi", 303)


@router.post("/tro-ly/xoa", dependencies=[Depends(check_csrf)])
def assistant_clear(request: Request):
    request.session.pop("chat", None)
    return RedirectResponse(u("/tro-ly"), 303)


@router.post("/tro-ly/chuyen-nha-den", dependencies=[Depends(check_csrf)])
def forward_question(request: Request, q: str = Form(...), db: Session = Depends(get_db),
                     user: User | None = Depends(current_user)):
    if not user:
        return RedirectResponse(u("/dang-nhap") + f"?next={u('/tro-ly')}", 303)
    central = S.shrine_by_code(db, "LDV-001")
    db.add(Question(user_id=user.id, shrine_id=central.id, text=q.strip()[:1000]))
    db.commit()
    flash(request, "Đã chuyển câu hỏi tới ban quản lý Đền Triệu Việt Vương. Câu trả lời sẽ hiện trong mục Đồng hành.")
    return RedirectResponse(u("/tro-ly"), 303)


# ---------- 08. Lịch lễ hội ----------
@router.get("/lich-le-hoi")
def calendar(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    items = S.upcoming(db, days=90)
    subs = set()
    if user:
        subs = {x.shrine_id for x in db.scalars(select(Subscription).filter_by(user_id=user.id))}
    central = S.shrine_by_code(db, "LDV-001")
    return render(request, "calendar.html", {"items": items, "subs": subs, "central": central, "nav": "home"})


@router.get("/cong")
def portals(request: Request, db: Session = Depends(get_db), user: User | None = Depends(current_user)):
    ps = db.scalars(select(Portal)).all()
    counts = {p.id: db.query(Shrine).filter_by(portal_id=p.id).count() for p in ps}
    return render(request, "portals.html", {"portals": ps, "counts": counts, "total": db.query(Shrine).count(),
                                            "nav": "home"})
