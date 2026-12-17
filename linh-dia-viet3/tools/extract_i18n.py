"""Liệt kê mọi chuỗi cần dịch: _('...') trong template, flash()/HTTPException trong code, nhãn trong models/content.
Chạy: python3 tools/extract_i18n.py → in các chuỗi chưa có trong CATALOG (đủ en/ko/ja)."""
import ast
import re
import sys
from pathlib import Path

APP = Path(__file__).resolve().parents[1] / "server/app"
sys.path.insert(0, str(APP.parent))


def template_strings():
    out = set()
    for f in APP.glob("templates/**/*.html"):
        s = f.read_text()
        out |= set(re.findall(r"_\('((?:[^'\\]|\\.)*)'", s))
        out |= set(re.findall(r'_\("((?:[^"\\]|\\.)*)"', s))
        for m in re.findall(r"_\(\{([^}]*)\}", s):  # _({...}[k]) → các giá trị trong dict
            out |= set(re.findall(r":\s*'([^']*)'", m))
        for m in re.findall(r"_\(\[([^\]]*)\]", s):
            out |= set(re.findall(r"'([^']*)'", m))
    return out


def code_strings():
    out = set()
    for f in list(APP.glob("routers/*.py")) + [APP / "services.py", APP / "web.py", APP / "main.py"]:
        tree = ast.parse(f.read_text())
        for node in ast.walk(tree):
            if isinstance(node, ast.Call):
                name = getattr(node.func, "id", None) or getattr(node.func, "attr", None)
                if name == "flash" and len(node.args) >= 2 and isinstance(node.args[1], ast.Constant):
                    out.add(node.args[1].value)
                if name == "HTTPException" and len(node.args) >= 2 and isinstance(node.args[1], ast.Constant):
                    out.add(node.args[1].value)
    return out


def data_strings():
    from app import content as C, models as M
    from app.routers.auth import DEMO
    from app.assistant import SUGGESTIONS
    out = set(M.ROLE_LABEL.values()) | set(M.VERIFY.values()) | set(M.STATUS.values()) | set(M.FESTIVAL_KIND.values())
    out |= set(M.WISH_TOPICS) | {x for v in M.SERVICE_KINDS.values() for x in v} | {x for v in M.HERITAGE_KINDS.values() for x in v}
    out |= {l for _, l in DEMO} | set(SUGGESTIONS)
    for _, _, _, _, desc, rank in C.MAIN_DEITIES:
        out |= {desc, rank}
    for *_, rel, src in C.RELATIONS:
        out |= {rel, src}
    for _, _, title, _, _, body, src, _ in C.HERITAGE:
        out |= {title, body, src}
    out.add(C.CENTRAL_INTRO)
    for _, title, body, src in C.CENTRAL_SECTIONS:
        out |= {title, body, src}
    for _, name, dl, _, _, _, desc, _ in C.FESTIVALS:
        out |= {name, dl, desc}
    import json
    d = json.loads((APP / "data/shrines.json").read_text())
    out |= {r["category"] for r in d["shrines"]} | {r["coord_status"] for r in d["shrines"]}
    out |= {"Cổng xã Triệu Việt Vương", "UBND xã Triệu Việt Vương", "Lễ kỳ – Rằm và mùng một",
            "Cổng đền – góc chính diện", "Cổng đền – góc nghiêng", "Hoạt động lễ hội", "Không gian thờ tự",
            "Vị thần được ghi nhận phối thờ theo danh mục V1.2; chờ xác nhận.",
            "Huyền tích móng rồng: xem Kho dữ liệu di sản (đã tách khỏi chính sử).",
            "Cổng quản lý thí điểm đầu tiên. Chỉ quản lý di tích thuộc địa bàn xã; không truy cập dữ liệu nội bộ, "
            "tài chính hoặc thông tin khách lễ của địa phương khác."}
    return out


def all_strings():
    from app.assistant import UI_STRINGS
    return {s for s in template_strings() | code_strings() | data_strings() | set(UI_STRINGS) if s and s.strip()}


if __name__ == "__main__":
    from app.catalog import CATALOG
    missing = sorted(s for s in all_strings() if any(l not in CATALOG.get(s, {}) for l in ("en", "ko", "ja")))
    for s in missing:
        print(repr(s))
    print(f"# {len(missing)} chuỗi thiếu / {len(all_strings())} tổng", file=sys.stderr)
