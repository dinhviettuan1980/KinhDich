"""Chuyển Danh_muc_diem_tho_Trieu_Viet_Vuong_*.xlsx → server/app/data/shrines.json (seed).

Chạy: python3 tools/import_xlsx.py ~/Downloads/Danh_muc_diem_tho_Trieu_Viet_Vuong_V1.2.xlsx
Cần openpyxl (chỉ máy chạy công cụ này cần, server không cần).
"""
import json
import sys
from pathlib import Path

import openpyxl

COLS = ["code", "name", "province", "old_province", "address", "deity_group", "other_deities", "lat", "lng",
        "plus_code", "coord_status", "map_url", "sources", "portal_status", "notes"]
PREFIX = [("Cụm đình đền", "Cụm đình – đền"), ("Đình, miếu", "Đình"), ("Đền", "Đền"), ("Đình", "Đình"),
          ("Chùa", "Chùa"), ("Miếu", "Miếu"), ("Nghè", "Nghè"), ("Phủ", "Phủ")]


def category(name: str) -> str:
    for p, c in PREFIX:
        if name.startswith(p):
            return c
    return "Chưa rõ loại hình"


def main(path: str) -> None:
    wb = openpyxl.load_workbook(path, data_only=True)
    ws = wb["Danh mục"]
    rows = []
    for r in ws.iter_rows(min_row=4, values_only=True):
        if not r[0] or not str(r[0]).startswith("LDV-"):
            continue
        d = {k: (r[i].strip() if isinstance(r[i], str) else r[i]) for i, k in enumerate(COLS)}
        d["sources"] = [s.strip() for s in (d["sources"] or "").split(" | ") if s.strip()]
        d["notes"] = [s.strip() for s in (d["notes"] or "").split(" | ") if s.strip()]
        d["other_deities"] = d["other_deities"] or ""
        d["category"] = category(d["name"])
        rows.append(d)
    check = []
    for r in wb["Đối chiếu luận án"].iter_rows(min_row=2, values_only=True):
        if r[0]:
            check.append(dict(zip(["old_province", "district", "name", "address", "page", "pdf_page", "result", "code",
                                   "remark", "source"], [c.strip() if isinstance(c, str) else c for c in r[:10]])))
    out = Path(__file__).resolve().parents[1] / "server/app/data/shrines.json"
    out.write_text(json.dumps({"version": "V1.2", "shrines": rows, "thesis_check": check}, ensure_ascii=False, indent=1))
    print(f"{len(rows)} điểm thờ, {len(check)} dòng đối chiếu → {out}")


if __name__ == "__main__":
    main(sys.argv[1])
