"""Trợ lý Di sản AI — Human-led, AI-assisted.

Không dùng mô hình sinh văn bản: trả lời bằng cách TRA CỨU tư liệu trong kho (có nguồn, có trạng thái thẩm định),
dữ liệu điểm thờ và lịch lễ. Câu hỏi về nghi lễ (cúng gì, sớ viết sao, kiêng kỵ…) được chuyển tới ban quản lý nhà đền,
không tự phán. Không trả lời dự đoán, xin quẻ, cầu được ước thấy.
"""
from dataclasses import dataclass, field

from sqlalchemy.orm import Session

from .models import VERIFY, HeritageDoc
from .services import search_heritage, upcoming
from .web import plain, u

RITUAL = ["cung gi", "cung nhu the nao", "van khan", "viet so", "so viet", "kieng", "gio nao", "gio tot", "ngay tot",
          "le vat gi", "sam le", "dang gi", "khan"]
DIVINATION = ["boi", "xin que", "co linh khong", "co duoc khong", "linh nghiem", "du doan", "tuong lai", "so menh", "cau gi duoc"]
GREET = ["xin chao", "chao", "hello", "kinh chao"]

SUGGESTIONS = [
    "Triệu Việt Vương có công trạng gì?",
    "Triệu Việt Vương và Lý Nam Đế có mối liên hệ thế nào?",
    "Tìm các điểm thờ gần tôi.",
    "Đền có những ngày lễ nào?",
    "Tôi muốn đăng ký dâng lễ từ xa.",
]


@dataclass
class Answer:
    text: str
    sources: list[dict] = field(default_factory=list)
    actions: list[tuple[str, str]] = field(default_factory=list)  # (nhãn, url)
    forward: bool = False  # đề nghị chuyển câu hỏi tới nhà đền


def _src(d: HeritageDoc) -> dict:
    return {"title": d.title, "source": d.source, "status": VERIFY.get(d.verify_status, d.verify_status),
            "url": u(f"/kho-di-san/{d.kind}/{d.slug}")}


def answer(db: Session, q: str) -> Answer:
    p = plain(q)
    if not p:
        return Answer("Xin kính chào quý khách! Tôi hỗ trợ tìm hiểu di sản, điểm thờ và dịch vụ nhà đền.")
    if any(k in p for k in DIVINATION):
        return Answer("Trợ lý không dự đoán hay phán truyền về kết quả tâm linh. Tôi có thể giúp quý khách tìm hiểu "
                      "lịch sử, điểm thờ, lịch lễ, hoặc chuyển câu hỏi tới ban quản lý nhà đền.", forward=True)
    if any(k in p for k in RITUAL):
        return Answer("Câu hỏi về nghi lễ cần người am hiểu lệ của từng nhà đền trả lời. Quý khách có thể gửi câu hỏi, "
                      "ban quản lý di tích sẽ phản hồi trong mục Đồng hành → Kết nối nhà đền.", forward=True,
                      actions=[("Xem lệ chung: lễ kỳ rằm, mùng một", u("/kho-di-san/nghi-le/nghi-le-le-ky"))])
    if "gan toi" in p or "gan day" in p or "quanh day" in p:
        return Answer("Bật định vị trên bản đồ để xem các điểm thờ gần quý khách (hiện mới có 8 điểm có tọa độ, "
                      "đều đang chờ kiểm tra).", actions=[("Mở bản đồ – Tìm điểm thờ gần tôi", u("/ban-do?near=1"))])
    if "ngay le" in p or "le hoi" in p or "lich le" in p or "khi nao" in p:
        items = [i for i in upcoming(db) if i["kind"] != "le_ky"][:5]
        lines = [f"• {i['title']} – {i['shrine'].name if i['shrine'] else ''}: "
                 f"{i['festival'].date_lunar if i['festival'] else ''}" for i in items]
        return Answer("Các ngày lễ đã ghi nhận (lịch chính thức do nhà đền xác nhận):\n" + "\n".join(lines) +
                      "\nNgoài ra có lễ kỳ ngày rằm và mùng một hằng tháng.",
                      actions=[("Xem Lịch lễ hội", u("/lich-le-hoi"))])
    if "dang ky" in p or "dang le" in p or "tu xa" in p or "dang huong" in p:
        hits = [d for d, _ in search_heritage(db, "dâng lễ từ xa quy trình")][:1]
        return Answer("Dâng lễ từ xa hiện chỉ mở thí điểm tại Đền Triệu Việt Vương. Quy trình: Đăng ký → Nhà đền xác nhận "
                      "(chi phí và thời gian do nhà đền báo) → Thực hiện → Hoàn thành. Nền tảng không cam kết kết quả tâm linh.",
                      sources=[_src(d) for d in hits], actions=[("Đăng ký dâng lễ", u("/dang-le"))])
    if any(k == p or p.startswith(k) for k in GREET) and len(p) < 20:
        return Answer("Xin kính chào quý khách! Quý khách muốn tìm hiểu về Đức Thánh Triệu Việt Vương, các điểm thờ "
                      "hay dịch vụ nhà đền?")
    hits = search_heritage(db, q, limit=3)
    if not hits:
        return Answer("Chưa có tư liệu đã thẩm định trả lời câu hỏi này. Quý khách có thể gửi câu hỏi tới ban quản lý "
                      "hoặc tra cứu Kho dữ liệu di sản.", forward=True,
                      actions=[("Mở Kho dữ liệu di sản", u("/kho-di-san")), ("Tìm điểm thờ", u(f"/diem-tho?q={q[:60]}"))])
    best = hits[0][0]
    first = "\n\n".join(best.body.split("\n\n")[:2])
    text = f"{best.title}: {first}"
    if len(hits) > 1 and hits[1][0].kind != best.kind:
        text += f"\n\nXem thêm: {hits[1][0].title}."
    if best.kind == "than-tich":
        text += "\n\n(Đây là huyền tích / thần tích, không phải sự kiện chính sử.)"
    return Answer(text, sources=[_src(d) for d, _ in hits])
