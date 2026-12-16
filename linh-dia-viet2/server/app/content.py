"""Dữ liệu khởi tạo (seed) cho kho tri thức Đạo Mẫu.

Nguyên tắc (theo tài liệu dự án): tri thức trình bày theo nguồn và dị bản, không xếp hạng mức độ linh thiêng;
mọi hồ sơ ở đây là TƯ LIỆU THAM KHẢO PHỔ BIẾN, chưa được nhà đền xác nhận (verified=False).
Không tự suy diễn phả hệ, niên đại hay quyền kế nhiệm thủ nhang.
"""

COMMON_SOURCE = "Tư liệu phổ biến về tín ngưỡng thờ Mẫu Tam phủ; chưa được nhà đền và chuyên gia rà soát."

# key, tên hàng, mô tả ngắn, màu
GROUPS = [
    ("thanh_mau", "Thánh Mẫu", "Các vị Mẫu trong tín ngưỡng", "#b31d27"),
    ("quan_lon", "Quan Lớn", "Hệ thống các hàng Quan", "#a87a14"),
    ("chau_ba", "Chầu Bà", "Thần tích và điểm thờ", "#24732f"),
    ("quan_hoang", "Quan Hoàng", "Các truyền tích địa phương", "#b31d27"),
    ("thanh_co", "Thánh Cô", "Hồ sơ và tư liệu", "#1574ad"),
    ("thanh_cau", "Thánh Cậu", "Hồ sơ và tư liệu", "#24732f"),
]
GROUP_MAP = {g[0]: g for g in GROUPS}

GROUP_INTRO = {
    "thanh_mau": "Hàng Thánh Mẫu đứng đầu điện thần Tam phủ – Tứ phủ. Mỗi vị Mẫu cai quản một miền vũ trụ "
                 "(trời, núi rừng, sông nước, đất đai) và được nhận biết qua màu sắc trang phục, khăn áo khi hầu giá.",
    "quan_lon": "Ngũ vị Tôn Quan là các vị quan cai quản việc quân, việc nước, giúp Mẫu trừ tà, xét xử. "
                "Thứ tự và tên gọi có khác nhau giữa các bản văn và địa phương.",
    "chau_ba": "Các Chầu Bà là hóa thân hoặc tướng hầu cận của Thánh Mẫu ở từng phủ, nhiều vị gắn với một vùng đất "
               "và đền thờ cụ thể (đặc biệt vùng Lạng Sơn, Thanh Hóa).",
    "quan_hoang": "Các Ông Hoàng thường được kể là con của Vua Cha Bát Hải Động Đình, giáng thế giúp dân giúp nước. "
                  "Truyền tích gắn chặt với từng địa phương nơi các ông được thờ.",
    "thanh_co": "Các Thánh Cô (Cô Bé) là những tiên cô hầu cận Thánh Mẫu và Chầu Bà, mỗi vị gắn với một vùng thờ.",
    "thanh_cau": "Các Thánh Cậu (Cậu Bé) là những tiên đồng hầu cận, thường được hầu giá ở cuối buổi hầu.",
}

# slug, group, name, alt_names, phu, summary, body, places, tiec, variants
DEITIES = [
    ("mau-thuong-thien", "thanh_mau", "Mẫu Đệ Nhất Thượng Thiên", "Mẫu Liễu Hạnh, Thánh Mẫu Liễu Hạnh, Bà Chúa Liễu",
     "thien", "Mẫu cai quản miền trời; trong tín ngưỡng dân gian được đồng nhất với Thánh Mẫu Liễu Hạnh.",
     "Thánh Mẫu Liễu Hạnh là một trong \"Tứ bất tử\" của tín ngưỡng dân gian Việt Nam. Theo truyền thuyết phổ biến, "
     "bà là công chúa trên thiên đình giáng trần nhiều lần, lần giáng sinh được nhắc đến nhiều nhất là ở vùng Vân Cát "
     "(Phủ Dầy ngày nay).\n\nKhi hầu giá, Mẫu Thượng Thiên thường gắn với sắc đỏ. Phủ Dầy được coi là nơi thờ tự trung tâm.",
     "Phủ Dầy (Vụ Bản, Nam Định cũ); Phủ Tây Hồ (Hà Nội); đền Sòng Sơn (Thanh Hóa)", "Mùng 3 tháng 3 âm lịch",
     "Năm, thứ tự và địa điểm các lần giáng sinh khác nhau giữa các bản thần tích và truyện kể; cần đối chiếu với tư liệu của từng nhà đền."),
    ("mau-thuong-ngan", "thanh_mau", "Mẫu Đệ Nhị Thượng Ngàn", "Lâm Cung Thánh Mẫu", "nhac",
     "Mẫu cai quản miền núi rừng (Nhạc phủ), gắn với sắc xanh lá.",
     "Mẫu Thượng Ngàn được tôn là chủ của núi rừng, cây cỏ, muông thú. Nhiều đền thờ Mẫu Thượng Ngàn nằm ở vùng "
     "trung du và miền núi phía Bắc.",
     "Đền Bắc Lệ (Lạng Sơn), đền Suối Mỡ (Bắc Giang) và nhiều đền vùng núi", "",
     "Truyện kể về thân thế Mẫu Thượng Ngàn có nhiều dị bản; một số nơi đồng nhất bà với các vị nữ thần địa phương."),
    ("mau-thoai", "thanh_mau", "Mẫu Đệ Tam Thoải Phủ", "Mẫu Thoải, Thủy Cung Thánh Mẫu", "thoai",
     "Mẫu cai quản miền sông nước (Thoải phủ), gắn với sắc trắng.",
     "Theo truyền thuyết phổ biến, Mẫu Thoải là con gái Vua Bát Hải Động Đình. Mẫu cai quản sông hồ, biển cả, "
     "che chở cho người làm nghề sông nước.",
     "Nhiều đền ven sông, ven biển ở Bắc Bộ", "",
     "Thần tích Mẫu Thoải có nhiều bản khác nhau về thân thế."),
    ("mau-dia", "thanh_mau", "Mẫu Địa Phủ", "Địa Tiên Thánh Mẫu", "dia",
     "Mẫu cai quản miền đất đai (Địa phủ), gắn với sắc vàng.",
     "Mẫu Địa Phủ được thờ trong hệ thống Tứ phủ, tượng trưng cho đất đai, mùa màng, sự sinh sôi. "
     "Trong thực hành hầu đồng, giá Mẫu Địa ít khi được hầu riêng.",
     "", "", ""),

    ("quan-de-nhat", "quan_lon", "Quan Đệ Nhất Thượng Thiên", "Quan Lớn Đệ Nhất", "thien",
     "Vị quan đứng đầu Ngũ vị Tôn Quan, thuộc Thiên phủ.", "Tư liệu về thần tích đang được thu thập.", "", "", ""),
    ("quan-de-nhi", "quan_lon", "Quan Đệ Nhị Giám Sát", "Quan Lớn Đệ Nhị", "nhac",
     "Vị quan thứ hai trong Ngũ vị Tôn Quan, thường gắn với Nhạc phủ.", "Tư liệu về thần tích đang được thu thập.", "", "", ""),
    ("quan-de-tam", "quan_lon", "Quan Đệ Tam Thoải Phủ", "Quan Lớn Đệ Tam", "thoai",
     "Vị quan cai quản sông nước thuộc Thoải phủ.",
     "Theo truyện kể phổ biến, Quan Đệ Tam là con của Vua Cha Bát Hải Động Đình.",
     "Đền Lảnh Giang (Hà Nam cũ)", "", "Địa điểm và thần tích có dị bản giữa các vùng."),
    ("quan-de-tu", "quan_lon", "Quan Đệ Tứ Khâm Sai", "Quan Lớn Đệ Tứ", "dia",
     "Vị quan thứ tư trong Ngũ vị Tôn Quan.", "Tư liệu về thần tích đang được thu thập.", "", "", ""),
    ("quan-de-ngu", "quan_lon", "Quan Đệ Ngũ Tuần Tranh", "Quan Lớn Tuần Tranh", "thoai",
     "Vị quan thứ năm, gắn với dòng sông Tuần Tranh.",
     "Đền thờ Quan Lớn Tuần Tranh nổi tiếng ở vùng Hải Dương (cũ).", "Đền Tuần Tranh (Hải Dương cũ)", "", ""),

    ("chau-de-nhat", "chau_ba", "Chầu Đệ Nhất", "Chầu Bà Đệ Nhất Thượng Thiên", "thien",
     "Chầu Bà hầu cận Mẫu Thượng Thiên.", "Tư liệu đang được thu thập.", "", "", ""),
    ("chau-de-nhi", "chau_ba", "Chầu Đệ Nhị Thượng Ngàn", "", "nhac",
     "Chầu Bà miền núi rừng, hầu cận Mẫu Thượng Ngàn.", "Tư liệu đang được thu thập.", "", "", ""),
    ("chau-de-tam", "chau_ba", "Chầu Đệ Tam Thoải Phủ", "", "thoai",
     "Chầu Bà miền sông nước.", "Tư liệu đang được thu thập.", "", "", ""),
    ("chau-nam", "chau_ba", "Chầu Năm Suối Lân", "", "nhac",
     "Chầu Bà gắn với vùng Suối Lân (Lạng Sơn).", "Tư liệu đang được thu thập.", "Lạng Sơn", "", ""),
    ("chau-luc", "chau_ba", "Chầu Lục Cung Nương", "", "nhac",
     "Chầu Bà gắn với vùng Lạng Sơn.", "Tư liệu đang được thu thập.", "Lạng Sơn", "", ""),
    ("chau-cuu", "chau_ba", "Chầu Cửu Sòng Sơn", "", "nhac",
     "Chầu Bà gắn với vùng Sòng Sơn (Thanh Hóa).", "Tư liệu đang được thu thập.", "Thanh Hóa", "", ""),
    ("chau-muoi", "chau_ba", "Chầu Mười Đồng Mỏ", "", "nhac",
     "Chầu Bà gắn với vùng Đồng Mỏ, Chi Lăng (Lạng Sơn).", "Tư liệu đang được thu thập.", "Chi Lăng, Lạng Sơn", "", ""),
    ("chau-be", "chau_ba", "Chầu Bé Bắc Lệ", "Chầu Bé Thượng Ngàn", "nhac",
     "Chầu Bà nhỏ nhất miền Thượng Ngàn, gắn với đền Bắc Lệ.", "Tư liệu đang được thu thập.", "Đền Bắc Lệ (Lạng Sơn)", "", ""),

    ("hoang-ca", "quan_hoang", "Ông Hoàng Cả", "Quan Hoàng Cả", "thien", "Ông Hoàng thứ nhất.", "Tư liệu đang được thu thập.", "", "", ""),
    ("hoang-doi", "quan_hoang", "Ông Hoàng Đôi", "Quan Hoàng Đôi", "nhac", "Ông Hoàng thứ hai.", "Tư liệu đang được thu thập.", "", "", ""),
    ("hoang-bo", "quan_hoang", "Ông Hoàng Bơ", "Ông Hoàng Ba", "thoai", "Ông Hoàng thứ ba, thuộc Thoải phủ.", "Tư liệu đang được thu thập.", "", "", ""),
    ("hoang-bay", "quan_hoang", "Ông Hoàng Bảy", "Ông Bảy Bảo Hà", "nhac",
     "Ông Hoàng gắn với vùng Bảo Hà (Lào Cai), trấn giữ biên ải.",
     "Theo truyện kể phổ biến, Ông Hoàng Bảy giúp dân giữ yên vùng biên ải phía Bắc.", "Đền Bảo Hà (Lào Cai)",
     "17 tháng 7 âm lịch (theo tư liệu phổ biến)", ""),
    ("hoang-chin", "quan_hoang", "Ông Hoàng Chín", "Ông Chín Cờn Môn", "thoai",
     "Ông Hoàng gắn với vùng Cờn Môn (Nghệ An).", "Tư liệu đang được thu thập.", "Nghệ An", "", ""),
    ("hoang-muoi", "quan_hoang", "Ông Hoàng Mười", "Ông Mười Nghệ An", "dia",
     "Ông Hoàng gắn với xứ Nghệ, một trong những giá được hầu nhiều nhất.",
     "Truyện kể về Ông Hoàng Mười có nhiều dị bản; nhiều nơi đồng nhất ông với một danh tướng có công với xứ Nghệ.",
     "Đền Ông Hoàng Mười (Nghệ An)", "10 tháng 10 âm lịch (theo tư liệu phổ biến)",
     "Danh tính lịch sử được đồng nhất khác nhau giữa các bản truyện kể."),

    ("co-ca", "thanh_co", "Cô Cả", "Cô Cả Thượng Thiên", "thien", "Thánh Cô thứ nhất.", "Tư liệu đang được thu thập.", "", "", ""),
    ("co-doi", "thanh_co", "Cô Đôi Thượng Ngàn", "", "nhac", "Thánh Cô miền Thượng Ngàn.", "Tư liệu đang được thu thập.", "", "", ""),
    ("co-bo", "thanh_co", "Cô Bơ Thoải", "Cô Ba", "thoai", "Thánh Cô miền sông nước.", "Tư liệu đang được thu thập.", "", "", ""),
    ("co-chin", "thanh_co", "Cô Chín Sòng Sơn", "", "nhac", "Thánh Cô gắn với vùng Sòng Sơn (Thanh Hóa).", "Tư liệu đang được thu thập.", "Thanh Hóa", "", ""),
    ("co-be", "thanh_co", "Cô Bé Thượng Ngàn", "", "nhac", "Thánh Cô nhỏ miền núi rừng.", "Tư liệu đang được thu thập.", "", "", ""),

    ("cau-ca", "thanh_cau", "Cậu Cả", "", "thien", "Thánh Cậu thứ nhất.", "Tư liệu đang được thu thập.", "", "", ""),
    ("cau-doi", "thanh_cau", "Cậu Đôi", "", "nhac", "Thánh Cậu thứ hai.", "Tư liệu đang được thu thập.", "", "", ""),
    ("cau-bo", "thanh_cau", "Cậu Bơ", "", "thoai", "Thánh Cậu miền sông nước.", "Tư liệu đang được thu thập.", "", "", ""),
    ("cau-be", "thanh_cau", "Cậu Bé", "Cậu Bé Bản Đền", "dia", "Thánh Cậu nhỏ, thường hầu ở cuối buổi hầu.", "Tư liệu đang được thu thập.", "", "", ""),
]

PHU_CHINH = dict(
    slug="phu-chinh", name="Phủ Chính", cluster="Cụm di tích Phủ Dầy", kind="phủ",
    address="Thôn Thiên Hương, xã Kim Thái, huyện Vụ Bản, tỉnh Nam Định (địa danh trước sắp xếp 2025)",
    tagline="Không gian thờ tự, lễ hội và thực hành tín ngưỡng thờ Mẫu.",
    image="phu-chinh.jpg", network_status="hat_nhan", verified=False, sort=1,
    history=(
        "Phủ Chính (còn gọi Phủ Tiên Hương) nằm trong cụm di tích Phủ Dầy, nơi gắn với truyền thuyết về sự giáng sinh của "
        "Thánh Mẫu Liễu Hạnh ở vùng Vân Cát – Thiên Hương.\n\n"
        "Năm 2016, \"Thực hành Tín ngưỡng thờ Mẫu Tam phủ của người Việt\" được UNESCO ghi danh là Di sản văn hóa phi vật thể "
        "đại diện của nhân loại; Phủ Dầy là một trong những trung tâm của thực hành này.\n\n"
        "Niên đại khởi dựng, các lần trùng tu, sắc phong và thần tích của Phủ Chính đang được thu thập. "
        "Các thông tin chi tiết sẽ chỉ được công bố sau khi nhà đền xác nhận."),
    architecture=(
        "Hồ sơ kiến trúc (bố cục các tòa, ban thờ, hoành phi câu đối, đồ thờ) đang được khảo sát cùng nhà đền.\n\n"
        "Nội dung cần thu thập: sơ đồ mặt bằng; vị trí và thứ tự các ban thờ (Tam tòa Thánh Mẫu, Ngũ vị Tôn Quan, "
        "Tứ phủ Chầu Bà, Ông Hoàng, Thánh Cô, Thánh Cậu); ảnh chụp được phép công bố."),
    festivals=(
        "Lễ hội Phủ Dầy diễn ra vào đầu tháng Ba âm lịch, gắn với ngày giỗ Mẫu (\"Tháng Tám giỗ Cha, tháng Ba giỗ Mẫu\"). "
        "Trong lễ hội có rước, tế, hát chầu văn, hầu đồng và hội kéo chữ (Hoa Trượng hội).\n\n"
        "Lịch cụ thể từng năm do ban quản lý di tích và nhà đền công bố."),
    sources=("Bộ VHTTDL, hướng dẫn biển tên Phủ Dầy (2023): "
             "https://bvhttdl.gov.vn/bo-vhttdl-huong-dan-treo-bien-ten-phu-day-dung-quy-dinh-phap-luat-20231227084724494.htm\n"
             "Tư liệu tham chiếu: Phuday.com; bài Hoa Trượng hội 2026. Thông tin lịch sử cần nhà đền xác nhận."),
    phone="", zalo="",
    bank_bin="970418", bank_name="BIDV (minh họa)", bank_account="0000000000",
    bank_owner="PHU CHINH - TAI KHOAN MINH HOA", bank_verified=False,
)

OTHER_TEMPLES = [
    dict(slug="phu-van-cat", name="Phủ Vân Cát", cluster="Cụm di tích Phủ Dầy", kind="phủ",
         address="Thôn Vân Cát, xã Kim Thái, huyện Vụ Bản, tỉnh Nam Định (địa danh trước sắp xếp 2025)",
         tagline="Điểm thờ trong cụm Phủ Dầy.", image="le-hoi-phu-day.jpg", network_status="thanh_vien", sort=2,
         history="Phủ Vân Cát thuộc cụm di tích Phủ Dầy. Hồ sơ chi tiết đang được thu thập.\n\n"
                 "Năm 2024, cơ quan chức năng yêu cầu dừng việc làm mới các sắc phong tại Phủ Vân Cát (Báo Chính phủ, 2024).",
         sources="https://baochinhphu.vn/dung-lam-moi-cac-sac-phong-tai-phu-van-cat-huyen-vu-ban-nam-dinh-102240917114123928.htm",
         services_open=False),
    dict(slug="lang-mau", name="Lăng Mẫu", cluster="Cụm di tích Phủ Dầy", kind="lăng",
         address="Xã Kim Thái, huyện Vụ Bản, tỉnh Nam Định (địa danh trước sắp xếp 2025)",
         tagline="Điểm thờ trong cụm Phủ Dầy.", image="hoa-truong-hoi.jpg", network_status="thanh_vien", sort=3,
         history="Lăng Mẫu thuộc cụm di tích Phủ Dầy. Hồ sơ chi tiết đang được thu thập.", services_open=False),
]

KEEPERS = [
    dict(name="Trần Thị Huệ", alias="Kim Huệ", current=True, verification="Thông tin tham chiếu, chờ xác nhận", sort=1),
    dict(name="Trần Viết Đức", current=False, verification="Tư liệu tiền nhiệm cần hiệu đính", sort=2),
    dict(name="Trần Thị Duyên", current=False, verification="Thông tin thời kỳ cần xác minh", sort=3),
]

# (tên, tháng, ngày, ngày kết thúc, loại, mô tả, thuộc Phủ Chính?, ảnh)
FESTIVALS = [
    ("Tết Thượng nguyên (Rằm tháng Giêng)", 1, 15, None, "tuan_tiet", "Rằm đầu năm, nhiều người đi lễ cầu an.", False, ""),
    ("Lễ hội Phủ Dầy", 3, 1, 10, "hoi", "Lễ hội lớn của cụm di tích Phủ Dầy: rước, tế, chầu văn, hầu đồng, kéo chữ.", True, "le-hoi-phu-day.jpg"),
    ("Tiệc Thánh Mẫu Liễu Hạnh (giỗ Mẫu)", 3, 3, None, "tiec", "\"Tháng Tám giỗ Cha, tháng Ba giỗ Mẫu\".", False, ""),
    ("Hoa Trượng hội", 3, 8, None, "hoi",
     "Hội kéo chữ tại Phủ Dầy: hình ảnh hội kéo chữ, hoạt động cộng đồng và ý nghĩa văn hóa. Ngày minh họa theo tư liệu 2026 — chờ nhà đền xác nhận.",
     True, "hoa-truong-hoi.jpg"),
    ("Tiệc Quan Lớn Tuần Tranh", 6, 25, None, "tiec", "Theo tư liệu phổ biến.", False, ""),
    ("Tiệc Ông Hoàng Bảy", 7, 17, None, "tiec", "Theo tư liệu phổ biến.", False, ""),
    ("Tết Trung nguyên – Vu Lan", 7, 15, None, "tuan_tiet", "Rằm tháng Bảy.", False, ""),
    ("Tiệc Đức Thánh Trần (giỗ Cha)", 8, 20, None, "tiec", "\"Tháng Tám giỗ Cha, tháng Ba giỗ Mẫu\".", False, ""),
    ("Tiệc Ông Hoàng Mười", 10, 10, None, "tiec", "Theo tư liệu phổ biến.", False, ""),
    ("Tết Hạ nguyên", 10, 15, None, "tuan_tiet", "Rằm tháng Mười.", False, ""),
]

INTERVIEW_QUESTIONS = [
    "Nhà đền đã trải qua những thế hệ thủ nhang nào?",
    "Ai có thể cung cấp ảnh và tư liệu?",
    "Những đóng góp, biến cố và ký ức nào cần ghi lại?",
    "Thủ nhang mong trao truyền điều gì?",
    "Nội dung nào không được công khai?",
]

NOMINATIONS = [
    ("Điểm thờ đề cử 1", "đền", "Hà Nội (minh họa)", "Thủ nhang Phủ Tiên Hương giới thiệu", "khao_sat"),
    ("Điểm thờ đề cử 2", "phủ", "Thanh Hóa (minh họa)", "Đa dạng loại hình, có điều phối viên tại chỗ", "de_cu"),
    ("Điểm thờ đề cử 3", "điện", "Hải Phòng (minh họa)", "Điện tư gia có nhu cầu dịch vụ ổn định", "de_cu"),
    ("Điểm thờ đề cử 4", "đền", "Lạng Sơn (minh họa)", "Thuận tiện khảo sát", "de_cu"),
]
