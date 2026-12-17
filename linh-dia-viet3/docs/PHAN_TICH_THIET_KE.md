# Phân tích thiết kế – Linh Địa Việt: Triệu Việt Vương (TVV)

Đối chiếu 4 tài liệu: `Linh_Dia_Viet_Trieu_Viet_Vuong_12_man_hinh_V1.6.docx` (yêu cầu + UI),
`Database_Schema.md` (DB), `API_Documentation.md` (API), `Danh_muc_diem_tho_Trieu_Viet_Vuong_V1.2.xlsx` (dữ liệu).
Ngày 17/12/2026.

## Kết luận ngắn

| Hạng mục | Đánh giá | Ý chính |
|---|---|---|
| DB | **Chuẩn về kỹ thuật cho "danh bạ + bản đồ" (khoảng 4/12 màn hình); thiếu để làm 8 màn còn lại và thiếu phần "phân quyền theo địa phương"** | Đã chuẩn hóa tốt (bảng trung gian, PostGIS, khóa ngoại), nhưng không có cổng địa phương, quy trình dịch vụ, kho tư liệu có nguồn, trạng thái thẩm định |
| API | **Đủ cho CRUD danh mục + bản đồ; thiếu nhiều endpoint màn hình cần, và chưa có phạm vi quyền** | Không có `GET /shrines/{id}`, không tìm kiếm/lọc/phân trang, Editor sửa được mọi điểm thờ toàn quốc |
| UI (12 màn) | **Tốt về định hướng và nhận diện; mới là khung danh mục, chưa đủ để lập trình** | Thiếu đăng nhập, màn chi tiết, trạng thái lỗi/trống, đồng ý bảo mật, hiển thị nguồn của AI |
| Dữ liệu Excel | **Dùng được làm danh mục nghiên cứu; chưa đủ để lên bản đồ** | 8/189 điểm có tọa độ, 99/189 chưa rõ loại hình, 189/189 "Chưa xác nhận" |

Quan trọng nhất: **DB và API có vẻ lấy từ một dự án khác** (bản đồ đền chùa chung có "themes", "linh khí").
File `Database_Schema.md` còn sót dòng `</content><parameter name="filePath">/Users/phuongnt/working/docker/linhdiaviet/docs/...`
ở cuối (dấu vết sinh tự động, lộ đường dẫn máy người viết, nên xóa). Chúng không phải được thiết kế theo bộ 12 màn hình V1.6.

---

## 1. Database

### Điểm tốt
- Chuẩn hóa đúng: `shrine_deities`, `shrine_themes` là bảng trung gian với khóa chính kép; danh mục tách bảng.
- PostGIS + SRID 4326 + GIST index là lựa chọn đúng cho "điểm thờ gần tôi".
- `UNIQUE(name, address)` giúp chống nhập trùng; `ON DELETE CASCADE` cho festivals/media hợp lý.

### Vấn đề (theo mức độ)

**Nghiêm trọng: không đáp ứng yêu cầu cốt lõi của tài liệu V1.6**

1. **Không có khái niệm "cổng địa phương" / phân vùng dữ liệu.** Phụ lục 2 yêu cầu: xã chỉ quản lý di tích thuộc địa bàn,
   mỗi địa phương có tài khoản, quyền và vùng dữ liệu riêng. Bảng `users` chỉ có `role` toàn cục → một Editor sửa được cả 189 điểm.
   Cần thêm `portals` (cổng), `shrines.portal_id`, `users.portal_id` (hoặc bảng `user_scopes`), cờ `services_enabled` theo điểm thờ.
2. **Không có bảng cho 6/12 màn hình**: Tâm nguyện (09), Dâng lễ (10), Đồng hành (11), Trợ lý AI (07), Kho di sản (06), Quản trị (12).
   Thiếu: yêu cầu dịch vụ + nhật ký trạng thái, đăng ký nhận thông báo, điểm thờ yêu thích, đóng góp tư liệu, câu hỏi chuyển nhà đền,
   tài khoản công đức đã xác minh.
3. **Không phân biệt chính sử và huyền tích.** Màn 02 yêu cầu rõ, nhưng `shrines.legend` / `deities.description` là một ô TEXT.
   Cần bảng tư liệu (`heritage_docs`) có: loại (chính sử, thần tích, sắc phong, văn bia, nghi lễ, hình ảnh), nguồn, bản gốc,
   phiên đọc, dịch nghĩa, **trạng thái thẩm định**.
4. **`shrines.geom` bắt buộc để có chức năng bản đồ, nhưng 181/189 dòng Excel không có tọa độ** (đúng chủ trương "chưa xác minh để trống").
   Trigger `trg_shrine_auto_commune` suy ra xã từ tọa độ → 181 điểm sẽ không có xã → không phân vùng được.

**Trung bình**

5. Thiếu các cột Excel đã có: mã `LDV-xxx`, tỉnh cũ, Plus Code, trạng thái tọa độ, nguồn tư liệu, trạng thái cổng, vị thần khác ghi nhận.
6. `communes` theo mã hành chính và có polygon: sau sắp xếp hành chính 2025 (bỏ cấp huyện) địa chỉ trong tư liệu đều là đơn vị cũ.
   Cần lưu song song "địa chỉ theo tư liệu" và "đơn vị hành chính hiện nay"; nguồn polygon xã mới chưa có.
7. `deities.name UNIQUE`: dễ đụng các danh xưng chung (Thành hoàng, Đương Cảnh...). Thiếu bí danh
   (Triệu Quang Phục = Triệu Việt Vương = Dạ Trạch Vương) và **quan hệ giữa các vị thần** (màn 02 "Các vị thần liên quan").
8. `festivals.date_lunar` là chuỗi tự do → không tính được lịch, không nhắc lịch (màn 08). Cần tháng/ngày âm dạng số, loại lễ, cờ "nhà đền xác nhận".
   Thêm nữa: `UNIQUE(shrine_id, festival_name, date_lunar)` không chặn trùng khi `date_lunar` NULL (PostgreSQL coi NULL khác nhau).
9. `media` thiếu chú thích, nguồn ảnh, **quyền sử dụng**, trạng thái duyệt: tài liệu ghi rõ ảnh cần xác nhận quyền trước khi công bố.
10. Không có `verify_status` / người cập nhật / nhật ký thay đổi: dữ liệu "Chưa xác nhận" cần được đánh dấu khi hiển thị.

**Nhẹ**

11. Không ghi `ON DELETE` cho `shrines.category_id`, `commune_id`, `deities.type_id` (xóa danh mục đang dùng → lỗi).
12. Thiếu index cho `shrine_deities(deity_id)` (truy vấn heatmap theo vị thần), `communes(province_id)`.
13. `users`: không có email/điện thoại, cờ `active` (khóa thay vì xóa); chỉ 3 vai trò, chưa tách khách lễ và cán bộ nhà đền.

## 2. API

### Điểm tốt
- FastAPI + Pydantic, JWT Bearer, bcrypt, trả 401/403 đúng ngữ nghĩa, GeoJSON cho bản đồ là chuẩn.

### Vấn đề
1. **Thiếu endpoint màn hình cần**: không có `GET /api/shrines` (tìm theo tên, lọc tỉnh/vị thần/loại, phân trang) cho màn 04;
   không có `GET /api/shrines/{id}` (màn 03); không có hồ sơ vị thần, kho tư liệu, lịch lễ, dịch vụ, tâm nguyện, đồng hành, AI, cổng.
2. **RBAC không có phạm vi**: Editor sửa/xóa mọi điểm thờ (trái Phụ lục 2). Cần kiểm tra `portal_id` ở PUT/DELETE.
3. `ShrineCreate` bắt buộc `lat`, `lng` → **không nhập được 181 điểm chưa có tọa độ**. Nên cho phép null.
4. `GET /api/map/spiritual-energy` ("linh khí"): đặt tên mang tính phán truyền, trái nguyên tắc "AI không phán truyền".
   Nên đổi thành "mật độ điểm thờ" (density) và nói rõ cách tính.
5. Không có version (`/api/v1`), không phân trang, không mô tả định dạng lỗi (409 khi trùng tên+địa chỉ, 422 khi sai dữ liệu).
6. Không có refresh token / hạn token / giới hạn số lần đăng nhập sai.
7. `PUT /api/shrines/{id}` không nói là thay toàn bộ hay sửa một phần; `PUT /api/users/{id}` không sửa được `full_name`;
   `DELETE /api/users/{id}` xóa cứng (nên khóa), admin có thể tự xóa mình.
8. Validate yếu: `role` là chuỗi tự do (nên enum), `lat/lng` không giới hạn, `priority_tier` không giới hạn 1–3, `url` không kiểm tra.
9. GeoJSON công khai trả cả `notes` (ghi chú nghiên cứu nội bộ như "cần đối chiếu hồ sơ gốc"): nên tách ghi chú nội bộ.

## 3. UI – bộ 12 màn hình V1.6

### Điểm tốt
- Nhận diện nhất quán (đỏ đô – vàng kim – nền ngà), cấu trúc 6 phân hệ rõ, có ưu tiên trình diễn.
- Nguyên tắc rất đúng: Human-led AI-assisted, không cam kết kết quả tâm linh, tách công đức/chi phí/phí nền tảng.

### Vấn đề
1. **Mỗi màn hình mới là danh sách nhãn** (mỗi thẻ một tiêu đề) – chưa có màn chi tiết, biểu mẫu, trạng thái trống/lỗi/đang tải.
2. **Thiếu màn**: đăng nhập/đăng ký, tài khoản, chi tiết điểm thờ bất kỳ (ngoài đền trung tâm), chi tiết yêu cầu + theo dõi trạng thái,
   duyệt yêu cầu phía nhà đền (màn 12 chỉ là tổng quan).
3. Màn 09 Tâm nguyện: chưa có ô **đồng ý xử lý dữ liệu cá nhân**, chưa nói nội dung ai xem được, lưu bao lâu (Nghị định 13/2023 về dữ liệu cá nhân).
4. Màn 10: luồng chỉ có 4 bước thuận; thiếu Từ chối / Hủy / Đề nghị điều chỉnh; ký tự mũi tên giữa các bước bị lỗi font (ô vuông).
   Nguyên tắc "tách công đức – chi phí – phí nền tảng" chưa thể hiện trên màn.
5. Màn 07 AI: chưa hiển thị **nguồn trích dẫn** và lời nhắc "không thay thế ý kiến nhà đền" – trong khi nguyên tắc yêu cầu có nguồn.
6. Màn 05 Bản đồ: sơ đồ minh họa, vị trí tỉnh không đúng; bản đồ thật cấp quốc gia phải hiện **Hoàng Sa, Trường Sa (Việt Nam)**.
   Với 8/189 điểm có tọa độ, bản đồ sẽ gần như trống → cần danh sách dự phòng "chưa có tọa độ".
7. Màn 01 có "Tìm kiếm" và "Điểm thờ" là hai phân hệ, màn 04 lại gộp tìm kiếm vào điểm thờ → trùng lặp, nên thống nhất.
8. Chưa có điều hướng chung (thanh dưới / nút quay lại).

## 4. Dữ liệu Excel V1.2

- 189 điểm: Ninh Bình 119, Hà Nội 30, Hưng Yên 29, Bắc Ninh 5, Phú Thọ 4, Thái Nguyên 2;
  nhóm thần: Triệu Việt Vương 135, Lý Nam Đế 48, Chử Đồng Tử – Tiên Dung 6.
- Chỉ **8 điểm có tọa độ** (đều "từ Plus Code – cần kiểm tra"); 189/189 cổng "Chưa xác nhận".
- **99 điểm tên dạng "Điểm thờ X"** (bổ sung từ luận án) → chưa rõ đền/đình/miếu.
- Cột "Nguồn tư liệu" và "Ghi chú" gộp nhiều giá trị bằng `|` trong một ô → cần tách thành bảng nguồn.
- 6 địa chỉ chỉ có cấp huyện (Trực Ninh, Giao Thủy...). Trùng tên: "Đền Triệu Việt Vương" (Hưng Yên, Ninh Bình), "Điểm thờ Đoài", "Điểm thờ Đại An".
- Không khớp tài liệu: docx nói "danh mục liên vùng dự kiến 100 điểm", Excel đã 189; "5 hồ sơ chi tiết" chưa nêu tên 5 điểm nào.
- Chỉ 3 điểm ghi "Thuộc xã Triệu Việt Vương": LDV-001 (đền trung tâm), LDV-002 (Đền Vua Rừng), LDV-083 (Đền Hóa Dạ Trạch).

## 5. Bản TVV (linh-dia-viet3) xử lý thế nào

- Giữ đúng hợp đồng API trong tài liệu (`/api/login`, `/api/me`, `/api/users`, `/api/map/shrines`, heatmap, nearby, CRUD...) để
  frontend khác vẫn dùng được, và **bổ sung**: `GET /api/shrines` (tìm/lọc/phân trang), `GET /api/shrines/{code}`,
  `/api/deities/{id}`, `/api/heritage`, `/api/festivals`, `/api/portals`, `/api/map/density` (thay "linh khí", vẫn giữ đường cũ cho tương thích).
- DB theo schema tài liệu + phần mở rộng: `portals`, mã LDV, nguồn, trạng thái tọa độ/thẩm định, tư liệu di sản có phân loại
  chính sử/huyền tích, quan hệ vị thần, lễ hội có ngày âm dạng số, yêu cầu dịch vụ có nhật ký, đăng ký thông báo, yêu thích, đóng góp, câu hỏi.
- Editor bị giới hạn theo cổng; tọa độ cho phép trống; mọi hồ sơ gắn nhãn "chờ nhà đền xác nhận".
- Bản demo dùng SQLite (VPS không có PostGIS, cài cần sudo); truy vấn "gần tôi" tính bằng công thức haversine.
  Lên PostgreSQL/PostGIS chỉ cần đổi `DATABASE_URL` + thay hàm khoảng cách.
