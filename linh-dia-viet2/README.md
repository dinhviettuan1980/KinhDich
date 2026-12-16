# Linh Địa Việt 2 – Đạo Mẫu (Tam Phủ Công Đồng – Tứ Phủ Vạn Linh)

Phiên bản 2 của Linh Địa Việt, dựng theo hai tài liệu `Dao_Mau_11_man_hinh_Phu_Chinh.pptx` (11 màn hình mobile) và
`Dao_Mau_Tong_hop_Phu_Chinh.docx` (tóm tắt dự án). Nền tảng số Hybrid: **thủ nhang làm trung tâm**, di sản làm nền tảng,
công nghệ là phương tiện. Chạy tại `https://tuandv.id.vn/le-chua/v2/`.

FastAPI + Jinja2 + SQLAlchemy (SQLite). Không cần broker, không có thiết bị: v2 không phát loa tại đền như v1;
nghi lễ do nhà đền thực hiện trực tiếp, nền tảng chỉ tiếp nhận, điều phối và xác nhận.

## 11 màn hình → đường dẫn

| # | Màn hình | Đường dẫn |
|---|---|---|
| 1 | Trang chủ | `/` |
| 2 | Thần linh (các hàng Thánh) | `/than-linh`, `/than-linh/hang/<hàng>`, `/than-linh/<vị>` |
| 3 | Điểm thờ (hồ sơ Phủ Chính) | `/diem-tho/phu-chinh` (+ `/lich-su`, `/kien-truc`, `/le-hoi`, `qr.svg`) |
| 4 | Thủ nhang – Người Giữ Lửa | `/diem-tho/phu-chinh/thu-nhang` |
| 5 | Lịch tiệc Thánh (âm lịch) | `/lich-tiec?m=3&y=2026`, `/le-hoi/<id>` |
| 6 | Dịch vụ (4 nhóm) | `/dich-vu` |
| 7 | Vấn hầu | `/dich-vu/van-hau` |
| 8 | Dâng lễ | `/dich-vu/dang-le` (+ `/dich-vu/tam-nguyen`, `/dich-vu/cong-duc`) |
| 9 | Trợ lý nhà đền | `/nha-den` (+ `/lich`, `/doi-soat`, `/bao-cao`, `/ho-so`) |
| 10 | Phê duyệt yêu cầu | `/nha-den/yeu-cau/<mã>` |
| 11 | Mạng lưới | `/mang-luoi`, `/mang-luoi/gioi-thieu` |

Thêm: `/gioi-thieu` (tóm tắt dự án + sơ đồ), `/tim-kiem`, `/ca-nhan`, `/quan-tri`.

## Vai trò

| Vai trò | Làm được gì |
|---|---|
| Khách lễ (`customer`) | gửi vấn hầu / dâng lễ / tâm nguyện, đồng ý điều chỉnh, báo đã chuyển khoản, hủy, xóa nội dung riêng tư |
| Điều phối viên (`coordinator`, có cờ *người thay thế*) | Trợ lý nhà đền của điểm thờ mình: tiếp nhận, xác nhận, đề nghị điều chỉnh, từ chối, hoàn tất, đối soát, hồ sơ |
| Thủ nhang (`keeper`) | như điều phối viên, kèm duyệt nghiệp vụ tín ngưỡng |
| Quản trị (`admin`) | mọi điểm thờ, phân quyền, xác minh tài khoản công đức, chuyển phiếu đề cử thành điểm thờ |

Tài khoản demo (mật khẩu `demo123`, bấm "Dùng thử nhanh" ở trang đăng nhập): `khachle@demo`, `thanhdong@demo`,
`thunhang@demo`, `dieuphoi@demo`, `dieuphoi2@demo`. Tắt bằng `DEMO_LOGIN=false`.

## Nguyên tắc từ tài liệu đã đưa vào code

- **Luồng yêu cầu**: Mới gửi → Nhà đền đang xem xét → (Đề nghị điều chỉnh → khách đồng ý) → Đã xác nhận → Hoàn tất;
  hoặc Từ chối / Hủy. Mọi bước ghi nhật ký (`request_logs`).
- **Tâm nguyện riêng tư**: phải tick đồng ý; chỉ khách và nhà đền xem; mỗi lần nhà đền mở được ghi nhật ký truy cập;
  tự xóa sau `PRIVATE_RETENTION_DAYS` ngày (mặc định 30) kể từ khi yêu cầu kết thúc; khách tự xóa được bất cứ lúc nào.
- **Ảnh xác nhận** chỉ khi khách đồng ý (`allow_media`); mặc định chỉ xác nhận trạng thái.
- **Công đức không đi qua nền tảng**: hiển thị VietQR của tài khoản điểm thờ; tài khoản chưa được admin xác minh thì QR
  bị làm mờ và có cảnh báo "không chuyển tiền"; đổi số tài khoản → mất xác minh. Chi phí dịch vụ tách khỏi công đức,
  khách chuyển thẳng cho nhà đền, nhà đền đối soát.
- **Di sản**: mọi hồ sơ seed là tư liệu tham khảo, gắn nhãn "chờ nhà đền xác nhận"; thủ nhang là khung thu thập,
  không suy diễn phả hệ; tư liệu truyền khẩu chỉ công khai khi có người rà soát.

## Chạy và test

```bash
cd linh-dia-viet2
uv venv -p 3.12 .venv && uv pip install --python .venv/bin/python -r server/requirements-dev.txt
cd server
APP_ENV_FILE= ../.venv/bin/python -m app.seed
APP_ENV_FILE= ../.venv/bin/uvicorn app.main:app --reload --port 8000   # http://localhost:8000/le-chua/v2/
../.venv/bin/python -m pytest -q
```

Bảng được tạo bằng `create_all` (chưa dùng Alembic); thêm cột mới thì cần migration tay.

## Triển khai (VPS tuandv.id.vn)

- pm2 `linhdia2-api` → `127.0.0.1:8043`, dữ liệu `~/linh-dia-viet2-data`, `.env` ở `~/KinhDich/linh-dia-viet2/.env`
  (mẫu: `.env.example`).
- `deploy/server/update.sh` được gọi từ `~/deploy-kinhdich.sh` sau mỗi lần push lên `main`: cài thư viện, sao lưu DB
  vào `~/backups/daomau-*.db` (giữ 15 bản), seed, restart (lần đầu tự `pm2 start`).
- nginx: chạy một lần `bash deploy/server/install-nginx.sh` (cần sudo) để thêm `snippets/le-chua-v2.conf` (không bắt buộc: khi chưa có, app v1 tự chuyển tiếp `/le-chua/v2/` sang :8043).

## App Android (`android/`)

App WebView "Đạo Mẫu" (gói `vn.tuandv.daomau`) mở https://tuandv.id.vn/le-chua/v2/: luôn chạy bản web mới nhất,
đăng nhập SSO ngay trong app, chọn/chụp ảnh cho ô tải ảnh xác nhận, micro/camera cho gọi thoại trong khung chat.
Tải: https://tuandv.id.vn/download/DaoMau.apk.

```bash
cd linh-dia-viet2/android
JAVA_HOME=~/Library/Java/JavaVirtualMachines/jbr-17.0.14/Contents/Home ./gradlew assembleRelease
cp app/build/outputs/apk/release/app-release.apk ~/tuandv-landing/download/DaoMau.apk   # rồi push repo tuandv
```
Ký bằng debug key của máy Mac này (như các app khác): bản sau phải build trên cùng máy mới cài đè được.
