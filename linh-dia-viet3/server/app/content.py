"""Nội dung seed: vị thần, tư liệu di sản, lễ hội.

Mọi tư liệu là bản tham khảo tổng hợp từ sử liệu phổ biến, gắn trạng thái "chờ nhà đền xác nhận" cho đến khi
hội đồng/ban quản lý thẩm định. Tách rõ CHÍNH SỬ (sử cũ chép) và HUYỀN TÍCH (truyền thuyết, thần tích).
Không bịa ngày lễ, sắc phong: chỗ chưa có tư liệu thì để khung trống "chờ nhà đền cung cấp".
"""

TOAN_THU = "Đại Việt sử ký toàn thư, Ngoại kỷ, quyển IV (Kỷ nhà Tiền Lý; Kỷ Triệu Việt Vương)"
VIET_SU_LUOC = "Việt sử lược; Việt điện u linh (tham khảo)"
LUAN_AN = "Luận án, scholarworks.uark.edu/etd/6064, Phụ lục 1"

DEITY_TYPES = ["Vua – Anh hùng dân tộc", "Tiên – Tứ bất tử", "Nhân thần – Tướng lĩnh, công thần", "Thần khác ghi nhận"]

# slug, tên (khớp cột "Nhóm thần" Excel), loại, bí danh, mô tả ngắn, tước/rank
MAIN_DEITIES = [
    ("trieu-viet-vuong", "Triệu Việt Vương", 0, "Triệu Quang Phục; Dạ Trạch Vương",
     "Vị anh hùng kế tục sự nghiệp nước Vạn Xuân của Lý Nam Đế, lấy đầm Dạ Trạch làm căn cứ kháng chiến chống quân Lương "
     "(thế kỷ VI). Đền Triệu Việt Vương ở xã Triệu Việt Vương (Hưng Yên) là điểm thờ trung tâm của mạng lưới.",
     "Vua (548–571)"),
    ("ly-nam-de", "Lý Nam Đế", 0, "Lý Bí; Lý Bôn",
     "Người lãnh đạo khởi nghĩa năm 542 chống ách đô hộ nhà Lương, năm 544 lên ngôi hoàng đế, đặt quốc hiệu Vạn Xuân.",
     "Hoàng đế nước Vạn Xuân (544–548)"),
    ("chu-dong-tu-tien-dung", "Chử Đồng Tử – Tiên Dung", 1, "Chử Đạo Tổ; Tiên Dung công chúa",
     "Một trong Tứ bất tử của tín ngưỡng Việt. Theo huyền tích, Chử Đồng Tử hiện lên ở đầm Dạ Trạch trao móng rồng "
     "cho Triệu Quang Phục. Vùng Dạ Trạch – Đa Hòa (Khoái Châu) có nhiều di tích thờ.", "Tiên – Tứ bất tử"),
]

# (from_slug, to_slug, quan hệ, nguồn)
RELATIONS = [
    ("trieu-viet-vuong", "ly-nam-de", "Tả tướng quân của Lý Nam Đế; được trao binh quyền và kế tục cuộc kháng chiến Vạn Xuân.", TOAN_THU),
    ("ly-nam-de", "trieu-viet-vuong", "Vị vua đã trao binh quyền cho Tả tướng quân Triệu Quang Phục (khoảng năm 546).", TOAN_THU),
    ("trieu-viet-vuong", "chu-dong-tu-tien-dung", "Huyền tích: Chử Đồng Tử cưỡi rồng hiện lên giữa đầm Dạ Trạch, trao móng rồng cho Ngài.", TOAN_THU + " (phần chép truyền thuyết)"),
    ("chu-dong-tu-tien-dung", "trieu-viet-vuong", "Huyền tích trao móng rồng tại đầm Dạ Trạch.", TOAN_THU + " (phần chép truyền thuyết)"),
]

# kind, slug, title, deity_slug, shrine_code, body, source, keywords
HERITAGE = [
    ("chinh-su", "tvv-than-the", "Thân thế và sự nghiệp", "trieu-viet-vuong", None,
     "Triệu Việt Vương tên thật là Triệu Quang Phục, con của Thái phó Triệu Túc, người huyện Chu Diên. "
     "Hai cha con theo Lý Bí trong cuộc khởi nghĩa chống ách đô hộ nhà Lương (542). Sau khi Lý Bí lên ngôi (544), "
     "Triệu Quang Phục giữ chức Tả tướng quân.\n\n"
     "Khi quân Lương do Trần Bá Tiên chỉ huy tấn công, Lý Nam Đế lui quân rồi trao binh quyền cho Triệu Quang Phục. "
     "Năm 548 Lý Nam Đế mất, Ngài xưng là Triệu Việt Vương, tiếp tục cuộc kháng chiến giữ nước Vạn Xuân.",
     TOAN_THU, "thân thế; tiểu sử; Triệu Quang Phục; Triệu Túc; Chu Diên; là ai; tả tướng quân"),
    ("chinh-su", "tvv-cong-trang", "Công trạng lịch sử", "trieu-viet-vuong", None,
     "Ngài đưa quân về đầm Dạ Trạch (vùng Khoái Châu, Hưng Yên ngày nay) – một vùng đầm lầy rộng, lau sậy um tùm, "
     "giữa có bãi đất cao làm căn cứ. Ban ngày ẩn quân, ban đêm dùng thuyền độc mộc tập kích, quân Lương "
     "mệt mỏi, lương cạn.\n\n"
     "Năm 550, nhân khi Trần Bá Tiên rút về nước, Ngài phản công, tướng Lương là Dương Sàn tử trận, quân Lương tan vỡ. "
     "Triệu Việt Vương thu lại thành Long Biên, khôi phục nền tự chủ của nước Vạn Xuân.\n\n"
     "Giá trị: một trong những ví dụ sớm nhất của lối đánh dựa vào địa hình đầm lầy, lấy ít địch nhiều trong lịch sử dân tộc.",
     TOAN_THU, "công trạng; công lao; đầm Dạ Trạch; Dương Sàn; Long Biên; đánh quân Lương; chiến thắng; năm 550"),
    ("than-tich", "tvv-mong-rong", "Huyền tích móng rồng", "trieu-viet-vuong", None,
     "Tương truyền, khi Triệu Quang Phục đóng quân ở đầm Dạ Trạch, Ngài lập đàn cầu đảo. Thần Chử Đồng Tử cưỡi rồng vàng "
     "hiện lên, trao cho Ngài một móng rồng, dặn cài lên mũ đâu mâu thì đánh đâu thắng đó. Từ đó Ngài được tôn là Dạ Trạch Vương.\n\n"
     "Lưu ý: đây là huyền tích, sử cũ chép lại như một truyền thuyết; không phải sự kiện chính sử đã được kiểm chứng.",
     TOAN_THU + " (phần chép truyền thuyết)", "móng rồng; đâu mâu; Chử Đồng Tử; Dạ Trạch Vương; huyền tích; truyền thuyết"),
    ("than-tich", "tvv-nha-lang-cao-nuong", "Huyền tích Nhã Lang – Cảo Nương và cửa biển Đại Nha", "trieu-viet-vuong", None,
     "Theo sử cũ chép truyền thuyết: Lý Phật Tử (người họ Lý) đem quân tranh chấp, hai bên giảng hòa, chia đất ở bãi Quân Thần. "
     "Con trai Lý Phật Tử là Nhã Lang lấy con gái Triệu Việt Vương là Cảo Nương, rồi đánh tráo móng rồng. "
     "Năm 571 Lý Phật Tử bất ngờ tấn công; Triệu Việt Vương thua, chạy đến cửa biển Đại Nha rồi gieo mình xuống biển. "
     "Nhân dân nhiều nơi lập đền thờ Ngài.\n\n"
     "Mô típ 'con rể đánh tráo báu vật' gần với truyện Mỵ Châu – Trọng Thủy; cần đọc như thần tích, phân biệt với chính sử.",
     TOAN_THU + " (phần chép truyền thuyết)", "Nhã Lang; Cảo Nương; Lý Phật Tử; Đại Nha; Quân Thần; năm 571; mất; hóa"),
    ("chinh-su", "lnd-tieu-su", "Lý Nam Đế và nước Vạn Xuân", "ly-nam-de", None,
     "Lý Bí khởi nghĩa năm 542, đánh đuổi thứ sử nhà Lương là Tiêu Tư. Mùa xuân năm 544 ông lên ngôi, xưng Lý Nam Đế, "
     "đặt quốc hiệu Vạn Xuân. Năm 545 nhà Lương sai Dương Phiêu và Trần Bá Tiên sang đánh; Lý Nam Đế lui về hồ Điển Triệt "
     "rồi động Khuất Lão, trao binh quyền cho Tả tướng quân Triệu Quang Phục. Năm 548 Lý Nam Đế mất.",
     TOAN_THU, "Lý Nam Đế; Lý Bí; Vạn Xuân; năm 544; Tiêu Tư; Điển Triệt; Khuất Lão"),
    ("chinh-su", "tvv-lnd-lien-he", "Triệu Việt Vương và Lý Nam Đế", "trieu-viet-vuong", None,
     "Quan hệ vua – tướng và người kế tục: Triệu Quang Phục là Tả tướng quân của Lý Nam Đế, được trao binh quyền khi "
     "Lý Nam Đế lui về Khuất Lão; sau khi Lý Nam Đế mất (548), Ngài xưng vương và tiếp tục giữ nước Vạn Xuân đến năm 571. "
     "Vì vậy trong mạng lưới Linh Địa Việt, các điểm thờ Lý Nam Đế được kết nối với các điểm thờ Triệu Việt Vương.\n\n"
     "Sau Triệu Việt Vương, Lý Phật Tử (người họ Lý) nắm quyền – sử gọi là Hậu Lý Nam Đế.",
     TOAN_THU, "liên hệ; mối liên hệ; quan hệ; Lý Nam Đế; Triệu Việt Vương; kế tục"),
    ("than-tich", "cdt-tien-dung", "Chử Đồng Tử – Tiên Dung", "chu-dong-tu-tien-dung", None,
     "Huyền tích kể chàng trai nghèo Chử Đồng Tử gặp công chúa Tiên Dung (con vua Hùng) bên bãi sông, nên duyên vợ chồng, "
     "học đạo và hóa thân thành tiên. Chử Đồng Tử được tôn là một trong Tứ bất tử. "
     "Vùng Dạ Trạch – Đa Hòa (Khoái Châu, Hưng Yên) có các di tích thờ; huyền tích trao móng rồng nối Chử Đồng Tử với Triệu Việt Vương.",
     "Lĩnh Nam chích quái (tham khảo)", "Chử Đồng Tử; Tiên Dung; tứ bất tử; Đa Hòa; Dạ Trạch"),
    ("sac-phong", "sac-phong-khung", "Sắc phong qua các triều đại", "trieu-viet-vuong", "LDV-001",
     "Chưa có bản số hóa được thẩm định.\n\nKhung hồ sơ mỗi đạo sắc: năm ban (niên hiệu – dương lịch), triều đại, "
     "mỹ tự phong tặng, nơi lưu giữ, ảnh bản gốc, phiên âm, dịch nghĩa, người phiên đọc, người thẩm định.\n\n"
     "Nhà đền / ban quản lý di tích cung cấp ảnh sắc phong → chuyên gia Hán Nôm phiên đọc → hội đồng thẩm định → công bố.",
     "Chờ nhà đền cung cấp", "sắc phong; triều đại; Hán Nôm; phiên đọc; dịch nghĩa"),
    ("van-bia", "van-bia-khung", "Văn bia – Văn tế tại điểm thờ", None, "LDV-001",
     "Chưa có văn bản được thẩm định. Khung tư liệu: văn bia (niên đại, vị trí, kích thước, bản dập), văn tế, câu đối, "
     "hoành phi – kèm phiên âm, dịch nghĩa và nguồn.",
     "Chờ nhà đền cung cấp", "văn bia; văn tế; câu đối; hoành phi"),
    ("nghi-le", "nghi-le-le-ky", "Lễ kỳ – Rằm và mùng một", None, None,
     "Theo lệ chung ở các đền, đình: ngày mùng một và ngày rằm hằng tháng âm lịch có lễ dâng hương. "
     "Giờ mở cửa, lễ vật và cách thức cụ thể do từng nhà đền quy định – xem thông báo của điểm thờ.",
     "Thực hành phổ biến – chờ nhà đền xác nhận", "rằm; mùng một; lễ kỳ; giờ mở cửa; lễ vật; cúng gì"),
    ("nghi-le", "nghi-le-dang-le-tu-xa", "Dâng lễ từ xa – cách thức", None, "LDV-001",
     "Quy trình: Đăng ký → Nhà đền xác nhận (chi phí lễ vật và thời gian do nhà đền báo) → Nhà đền thực hiện → "
     "Thông báo hoàn thành. Nền tảng không giữ tiền công đức; chi phí lễ vật, công đức và phí nền tảng (nếu có) được tách bạch. "
     "Nền tảng không cam kết kết quả tâm linh.",
     "Nguyên tắc V1.6", "dâng lễ từ xa; đăng ký; quy trình; chi phí; thanh toán"),
    ("hinh-anh", "anh-cong-den", "Cổng đền Triệu Việt Vương", "trieu-viet-vuong", "LDV-001",
     "Ảnh cổng đền chụp chính diện và góc nghiêng. Ảnh do người dùng cung cấp; quyền sử dụng cần xác nhận trước khi công bố rộng.",
     "Ảnh người dùng cung cấp (Phụ lục 1, ảnh 01–02)", "ảnh; kiến trúc; cổng đền"),
    ("hinh-anh", "anh-le-hoi", "Hoạt động lễ hội và không gian thờ tự", "trieu-viet-vuong", "LDV-001",
     "Ảnh rước lễ và hậu cung. Nguồn gốc, địa điểm chụp và quyền sử dụng cần xác nhận.",
     "Ảnh người dùng cung cấp (Phụ lục 1, ảnh 03–04)", "ảnh; lễ hội; rước; hậu cung"),
    ("hinh-anh", "anh-ly-nam-de", "Đền thờ và tượng thờ Lý Nam Đế", "ly-nam-de", None,
     "Ảnh minh họa toàn cảnh một đền thờ và tượng thờ Lý Nam Đế; chưa xác định địa điểm chụp cụ thể.",
     "Ảnh người dùng cung cấp (Phụ lục 1, ảnh 05–06)", "ảnh; Lý Nam Đế; tượng"),
]

# Hồ sơ đền trung tâm LDV-001 (các mục màn 03)
CENTRAL_INTRO = (
    "Đền Triệu Việt Vương (thôn Yên Vĩnh, xã Dạ Trạch cũ, huyện Khoái Châu cũ; nay thuộc xã Triệu Việt Vương, tỉnh Hưng Yên) "
    "là điểm thờ trung tâm của mạng lưới, gắn với vùng đầm Dạ Trạch – căn cứ kháng chiến của Ngài thế kỷ VI."
)
CENTRAL_SECTIONS = [
    ("lich-su", "Lịch sử hình thành",
     "Chờ ban quản lý di tích cung cấp hồ sơ di tích (năm khởi dựng, các lần trùng tu, quyết định xếp hạng).",
     "Chờ nhà đền cung cấp"),
    ("than-tho", "Các vị thần được thờ phụng",
     "Chính thờ: Đức Thánh Triệu Việt Vương. Các vị phối thờ: chờ nhà đền xác nhận.", "Danh mục V1.2"),
    ("kien-truc", "Kiến trúc • Thần tích • Sắc phong",
     "Cổng đền ba gian, mái ngói đỏ, đầu đao cong; hoành phi chữ Hán trên cổng (xem ảnh). "
     "Thần tích và sắc phong: xem Kho dữ liệu di sản.", "Ảnh người dùng cung cấp"),
    ("ban-quan-ly", "Ban quản lý – Thủ từ",
     "Cổng quản lý: UBND xã Triệu Việt Vương (thí điểm). Thông tin liên hệ ban quản lý và thủ từ: chờ nhà đền công bố.",
     "Phụ lục 2 V1.6"),
]

# (shrine_code, tên, chữ ngày âm, tháng, ngày, loại, mô tả, đã xác nhận?)
FESTIVALS = [
    ("LDV-001", "Lễ hội truyền thống đền Triệu Việt Vương", "Chờ nhà đền công bố", None, None, "truyen_thong",
     "Chương trình và thông báo tổ chức do nhà đền công bố.", False),
    ("LDV-001", "Lễ dâng hương tưởng niệm Đức Thánh Triệu Việt Vương", "Chờ nhà đền công bố", None, None, "tuong_niem",
     "Lịch do nhà đền xác nhận.", False),
    ("LDV-083", "Lễ hội Dạ Trạch – Chử Đồng Tử", "10 – 12 tháng Hai âm lịch", 2, 10, "truyen_thong",
     "Theo tư liệu phổ biến về lễ hội vùng Dạ Trạch; ngày cụ thể từng năm chờ nhà đền xác nhận.", False),
]
