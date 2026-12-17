# Linh Địa Việt 3 – Triệu Việt Vương (TVV)

Phiên bản 3, dựng theo bộ tài liệu `Linh_Dia_Viet_Trieu_Viet_Vuong_12_man_hinh_V1.6.docx`, `Database_Schema.md`,
`API_Documentation.md` và `Danh_muc_diem_tho_Trieu_Viet_Vuong_V1.2.xlsx`. Chạy tại `https://tuandv.id.vn/le-chua/v3/`.
Phân tích thiết kế (DB / API / UI / dữ liệu): [docs/PHAN_TICH_THIET_KE.md](docs/PHAN_TICH_THIET_KE.md).

FastAPI + Jinja2 + SQLAlchemy (SQLite; đổi `DATABASE_URL` để lên PostgreSQL). API JWT theo tài liệu, tài liệu tương tác
tại `/le-chua/v3/api/docs`.

## 12 màn hình → đường dẫn

| # | Màn hình | Đường dẫn |
|---|---|---|
| 01 | Trang chủ | `/` |
| 02 | Đức Thánh Triệu Việt Vương | `/vi-than/trieu-viet-vuong` (`/vi-than`, `/vi-than/<slug>`) |
| 03 | Đền Triệu Việt Vương | `/diem-tho/LDV-001` (mọi điểm: `/diem-tho/<mã LDV>`) |
| 04 | Hệ thống điểm thờ | `/diem-tho?q=&tinh=&vi_than=&loai=&toa_do=` |
| 05 | Bản đồ số | `/ban-do` (Leaflet + OSM, gần tôi, lập hành trình, nhãn Hoàng Sa / Trường Sa) |
| 06 | Kho dữ liệu di sản | `/kho-di-san`, `/kho-di-san/<nhóm>/<slug>` |
| 07 | Trợ lý Di sản AI | `/tro-ly` (tra cứu có nguồn, chuyển câu hỏi nghi lễ tới nhà đền) |
| 08 | Lịch lễ hội | `/lich-le-hoi` (âm lịch, đăng ký nhận lịch) |
| 09 | Tâm nguyện | `/tam-nguyen` |
| 10 | Dâng lễ – Dịch vụ từ xa | `/dang-le`, `/yeu-cau/<mã>` |
| 11 | Đồng hành – Công đức | `/dong-hanh` |
| 12 | Hệ thống quản trị | `/quan-tri`, `/quan-tri/diem-tho/<mã>`, `/quan-tri/tai-khoan`, `/cong` |

## Vai trò (RBAC theo tài liệu + phạm vi cổng)

| Vai trò | Quyền |
|---|---|
| Viewer | khách lễ: tâm nguyện, dâng lễ, yêu thích, lịch lễ, đóng góp, hỏi nhà đền |
| Editor có cổng | ban quản lý di tích: chỉ điểm thờ thuộc cổng mình; xử lý yêu cầu, trả lời câu hỏi |
| Editor không cổng | biên tập mạng lưới: sửa hồ sơ công khai; không xem dữ liệu khách lễ |
| Admin | toàn quyền; mở/đóng cổng, bật dịch vụ, xác minh tài khoản công đức |

Tài khoản demo (mật khẩu `demo123`): `khach@demo`, `banquanly@demo`, `bientap@demo`. Tắt bằng `DEMO_LOGIN=false`.

## Dữ liệu

`tools/import_xlsx.py <xlsx>` → `server/app/data/shrines.json` (189 điểm). Seed chỉ thêm bản ghi thiếu, không ghi đè chỉnh sửa.
Mọi hồ sơ gắn "chờ nhà đền xác nhận"; chỉ LDV-001, 002, 083 thuộc cổng xã Triệu Việt Vương; dịch vụ thí điểm chỉ ở LDV-001.

## Chạy và test

```bash
uv venv -p 3.12 .venv && uv pip install --python .venv/bin/python -r server/requirements-dev.txt
cd server && APP_ENV_FILE= ../.venv/bin/python -m app.seed
APP_ENV_FILE= ../.venv/bin/uvicorn app.main:app --reload --port 8000   # http://localhost:8000/le-chua/v3/
../.venv/bin/python -m pytest -q
```

VPS: pm2 `linhdia3-api` 127.0.0.1:8044, dữ liệu `~/linh-dia-viet3-data/tvv.db`, `deploy/server/update.sh` (gọi từ
`~/deploy-kinhdich.sh`). v1 chuyển tiếp `/le-chua/v3/*` khi `V3_UPSTREAM=http://127.0.0.1:8044` trong `.env` của v1.

## Đa ngôn ngữ (vi / en / ko / ja)

- Chọn ngôn ngữ: `?lang=en|ko|ja|vi` (lưu cookie `tvv_lang`) → cookie → `Accept-Language` → mặc định `vi`. App Android theo ngôn ngữ máy.
- Bản dịch khóa theo câu tiếng Việt: `server/app/catalog_ui.py` (giao diện, mỗi dòng `vi|en|ko|ja`) và `server/app/catalog_content.py` (tư liệu, khóa lấy từ `content.py`; `KEYWORDS` đa ngữ cho Trợ lý). Thiếu bản dịch thì hiện tiếng Việt.
- Thêm chuỗi mới trong template: bọc `_('…')`, rồi chạy `cd server && PYTHONPATH=. python ../tools/extract_i18n.py` để liệt kê chuỗi thiếu (test `test_catalog_complete` sẽ báo đỏ nếu thiếu).
- Tên riêng giữ tiếng Việt; bản ko/ja kèm chữ Hán (趙越王, 李南帝, 萬春…). Sớ vẫn viết bằng tiếng Việt theo lệ nhà đền.
