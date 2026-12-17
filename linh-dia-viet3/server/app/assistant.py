"""Trợ lý Di sản AI — Human-led, AI-assisted.

Không dùng mô hình sinh văn bản: trả lời bằng cách TRA CỨU tư liệu trong kho (có nguồn, có trạng thái thẩm định),
dữ liệu điểm thờ và lịch lễ. Câu hỏi về nghi lễ (cúng gì, sớ viết sao, kiêng kỵ…) được chuyển tới ban quản lý nhà đền,
không tự phán. Không trả lời dự đoán, xin quẻ, cầu được ước thấy. Hiểu câu hỏi tiếng Việt, Anh, Hàn, Nhật.
"""
from dataclasses import dataclass, field

from sqlalchemy.orm import Session

from .i18n import t
from .models import VERIFY, HeritageDoc
from .services import search_heritage, upcoming
from .web import plain, u

# Từ khóa ý định (so khớp trên chuỗi đã bỏ dấu, chữ thường)
RITUAL = ["cung gi", "cung nhu the nao", "van khan", "viet so", "so viet", "kieng", "gio nao", "gio tot", "ngay tot",
          "le vat gi", "sam le", "dang gi", "khan",
          "what to offer", "what offering", "how to pray", "prayer text", "taboo", "auspicious",
          "제물", "무엇을 바치", "기도문", "금기", "길일", "어떻게 기도",
          "お供え", "何を供え", "祈り方", "祝詞", "タブー", "吉日", "縁起"]
DIVINATION = ["boi", "xin que", "co linh khong", "co duoc khong", "linh nghiem", "du doan", "tuong lai", "so menh",
              "cau gi duoc", "fortune", "predict", "future", "will my wish", "점괘", "운세", "점을", "예언", "미래",
              "占い", "おみくじ", "運勢", "予言", "未来"]
NEAR = ["gan toi", "gan day", "quanh day", "near me", "nearby", "closest", "근처", "가까운", "近く", "近い", "周辺"]
FEST = ["ngay le", "le hoi", "lich le", "khi nao", "festival", "ceremon", "holiday", "when is", "축제", "제례", "행사",
        "언제", "祭り", "祭礼", "行事", "いつ"]
SERVICE = ["dang ky", "dang le", "tu xa", "dang huong", "register", "remote offering", "offer incense", "book",
           "원격", "봉헌", "신청", "향을", "遠隔", "奉納", "申し込", "線香"]
GREET = ["xin chao", "chao", "hello", "hi", "kinh chao", "안녕", "こんにちは", "はじめまして"]

SUGGESTIONS = [
    "Triệu Việt Vương có công trạng gì?",
    "Triệu Việt Vương và Lý Nam Đế có mối liên hệ thế nào?",
    "Tìm các điểm thờ gần tôi.",
    "Đền có những ngày lễ nào?",
    "Tôi muốn đăng ký dâng lễ từ xa.",
]

# Mọi câu cố định của trợ lý (để công cụ kiểm tra bản dịch thấy được)
UI_STRINGS = [
    "Xin kính chào quý khách! Tôi hỗ trợ tìm hiểu di sản, điểm thờ và dịch vụ nhà đền.",
    "Trợ lý không dự đoán hay phán truyền về kết quả tâm linh. Tôi có thể giúp quý khách tìm hiểu lịch sử, điểm thờ, lịch lễ, hoặc chuyển câu hỏi tới ban quản lý nhà đền.",
    "Câu hỏi về nghi lễ cần người am hiểu lệ của từng nhà đền trả lời. Quý khách có thể gửi câu hỏi, ban quản lý di tích sẽ phản hồi trong mục Đồng hành → Kết nối nhà đền.",
    "Xem lệ chung: lễ kỳ rằm, mùng một",
    "Bật định vị trên bản đồ để xem các điểm thờ gần quý khách (hiện mới có 8 điểm có tọa độ, đều đang chờ kiểm tra).",
    "Mở bản đồ – Tìm điểm thờ gần tôi",
    "Các ngày lễ đã ghi nhận (lịch chính thức do nhà đền xác nhận):",
    "Ngoài ra có lễ kỳ ngày rằm và mùng một hằng tháng.",
    "Xem Lịch lễ hội",
    "Dâng lễ từ xa hiện chỉ mở thí điểm tại Đền Triệu Việt Vương. Quy trình: Đăng ký → Nhà đền xác nhận (chi phí và thời gian do nhà đền báo) → Thực hiện → Hoàn thành. Nền tảng không cam kết kết quả tâm linh.",
    "Đăng ký dâng lễ",
    "Xin kính chào quý khách! Quý khách muốn tìm hiểu về Đức Thánh Triệu Việt Vương, các điểm thờ hay dịch vụ nhà đền?",
    "Chưa có tư liệu đã thẩm định trả lời câu hỏi này. Quý khách có thể gửi câu hỏi tới ban quản lý hoặc tra cứu Kho dữ liệu di sản.",
    "Mở Kho dữ liệu di sản",
    "Tìm điểm thờ",
    "Xem thêm: {title}.",
    "(Đây là huyền tích / thần tích, không phải sự kiện chính sử.)",
]


@dataclass
class Answer:
    text: str
    sources: list[dict] = field(default_factory=list)
    actions: list[tuple[str, str]] = field(default_factory=list)  # (nhãn, url)
    forward: bool = False  # đề nghị chuyển câu hỏi tới nhà đền


def _has(p: str, raw: str, keys: list[str]) -> bool:
    low = raw.lower()
    return any(k in p or k in low for k in keys)


def answer(db: Session, q: str, lang: str = "vi") -> Answer:
    _ = lambda s, **kw: t(lang, s, **kw)  # noqa: E731

    def src(d: HeritageDoc) -> dict:
        return {"title": _(d.title), "source": _(d.source), "status": _(VERIFY.get(d.verify_status, d.verify_status)),
                "url": u(f"/kho-di-san/{d.kind}/{d.slug}")}

    p = plain(q)
    if not p:
        return Answer(_(UI_STRINGS[0]))
    if _has(p, q, DIVINATION):
        return Answer(_(UI_STRINGS[1]), forward=True)
    if _has(p, q, RITUAL):
        return Answer(_(UI_STRINGS[2]), forward=True,
                      actions=[(_(UI_STRINGS[3]), u("/kho-di-san/nghi-le/nghi-le-le-ky"))])
    if _has(p, q, NEAR):
        return Answer(_(UI_STRINGS[4]), actions=[(_(UI_STRINGS[5]), u("/ban-do?near=1"))])
    if _has(p, q, FEST):
        items = [i for i in upcoming(db) if i["kind"] != "le_ky"][:5]
        lines = [f"• {_(i['title'])} – {i['shrine'].name if i['shrine'] else ''}: "
                 f"{_(i['festival'].date_lunar) if i['festival'] else ''}" for i in items]
        return Answer(_(UI_STRINGS[6]) + "\n" + "\n".join(lines) + "\n" + _(UI_STRINGS[7]),
                      actions=[(_(UI_STRINGS[8]), u("/lich-le-hoi"))])
    if _has(p, q, SERVICE):
        hits = [d for d, _s in search_heritage(db, "dâng lễ từ xa quy trình")][:1]
        return Answer(_(UI_STRINGS[9]), sources=[src(d) for d in hits], actions=[(_(UI_STRINGS[10]), u("/dang-le"))])
    if len(p) < 20 and any(p == k or p.startswith(k + " ") or q.strip().startswith(k) for k in GREET):
        return Answer(_(UI_STRINGS[11]))
    hits = search_heritage(db, q, limit=3, lang=lang)
    if not hits:
        return Answer(_(UI_STRINGS[12]), forward=True,
                      actions=[(_(UI_STRINGS[13]), u("/kho-di-san")), (_(UI_STRINGS[14]), u(f"/diem-tho?q={q[:60]}"))])
    best = hits[0][0]
    body = _(best.body)
    text = f"{_(best.title)}: " + "\n\n".join(body.split("\n\n")[:2])
    if len(hits) > 1 and hits[1][0].kind != best.kind:
        text += "\n\n" + _(UI_STRINGS[15], title=_(hits[1][0].title))
    if best.kind == "than-tich":
        text += "\n\n" + _(UI_STRINGS[16])
    return Answer(text, sources=[src(d) for d, _s in hits])
