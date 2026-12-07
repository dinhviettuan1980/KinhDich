// Phần "Đào sâu" cho 30 tình huống (bổ sung cho lời giải ngắn ở backend /api/kinhdich/cases).
// Mỗi tình huống: trich (khoá trích dẫn, nguyên văn lấy từ tinhHuongTrich.js — sinh tự động từ dữ liệu
// chu-dich nên khớp với trang quẻ / Hệ Từ), phanTich (giảng sâu), saiVi (vì sao từng phương án sai,
// theo chỉ số 0..3; phương án đúng không có), lamGi (việc cụ thể nên làm), tuNgam, hocTiep.

export const TINH_HUONG_MO_RONG = {
  1: {
    trich: ['que:55:thoan'],
    phanTich: [
      'Quẻ Phong (55) là quẻ "thịnh lớn": Ly (sáng) ở dưới, Chấn (động) ở trên, "sáng mà động nên thịnh". Nhưng chính Thoán truyện của quẻ thịnh nhất lại nhắc "mặt trời đến giữa trưa thì xế". Công ty tuyển 50 người trong 2 tháng đang ở giờ ngọ: doanh thu tăng là phần "sáng", còn bug, phàn nàn, lục đục là bóng xế đã bắt đầu đổ.',
      'Âm ở đây không phải "cái xấu" mà là phần thu nạp, chở đỡ: quy trình, onboarding, văn hoá, người dẫn dắt. Người mới vào cần thời gian để "thành hình" (Khôn tác thành vật). Khi lực Dương (mở rộng) vượt xa khả năng hấp thu của Âm, hệ thống không đổ ngay mà rỉ dần ở rìa: chất lượng, khách hàng, quan hệ nội bộ.',
      'Bài học không phải "đừng tăng trưởng" mà là tăng trưởng có nhịp: mở rộng một bước, củng cố một bước. Quẻ Phong không bảo vua đừng lên đỉnh, mà bảo "đừng lo, nên như mặt trời giữa trưa chiếu khắp": ở đỉnh thì phải soi rõ mọi góc, kể cả những góc đang tối dần.',
    ],
    saiVi: {
      0: 'Tăng tốc thêm là đổ thêm Dương vào chỗ đã quá Dương; các triệu chứng (bug, phàn nàn) là tín hiệu hệ thống đã quá tải, không phải nhiễu.',
      2: 'Quy lỗi cho vài cá nhân là nhìn "hào" mà bỏ "quẻ": khi nhiều chỗ cùng hỏng một lúc, nguyên nhân thường nằm ở cấu trúc chứ không ở người.',
      3: 'Phàn nàn tăng đúng lúc tuyển ồ ạt không phải trùng hợp. Đổ cho khách hàng là đóng cửa với "cái cơ", dấu hiệu sớm nhất.',
    },
    lamGi: [
      'Đặt "tỷ lệ hấp thu": mỗi người dẫn dắt chỉ kèm tối đa 3–5 người mới cùng lúc; tuyển chậm lại nếu vượt.',
      'Dành một chu kỳ (2–4 tuần) chỉ để củng cố: viết quy trình, sửa bug tồn đọng, gặp riêng người mới.',
      'Theo dõi chỉ số "Âm" (tỷ lệ lỗi, thời gian onboarding, mức hài lòng nội bộ) song song với chỉ số "Dương" (doanh thu, đầu người).',
    ],
    tuNgam: 'Trong việc của bạn, đâu là phần "Dương" đang chạy nhanh và đâu là phần "Âm" đang bị bỏ lại phía sau?',
    hocTiep: [
      { label: 'Bài 8: Dương cực sinh Âm', to: '/learn/8' },
      { label: 'Quẻ Phong (55): thịnh lớn và giờ ngọ', to: '/chu-dich/que/55' },
    ],
  },

  2: {
    trich: ['que:24:thoan'],
    phanTich: [
      'Quẻ Phục (24) chỉ có một hào dương ở dưới cùng, năm hào âm đè lên trên: hình ảnh đúng của "đáy". Thế mà Thoán truyện gọi đó là lúc "thấy được lòng trời đất": mầm dương quay về từ chính chỗ âm dày nhất. Quẻ đứng ngay sau Bác (23, bóc mòn đến tận cùng), nghĩa là sau khi mất gần hết thì một điểm sống bắt đầu lại.',
      'Nhưng hào dương của Phục còn rất nhỏ, ở vị trí thấp nhất. Lời quẻ nói "ra vào không bệnh", tức là đi chậm, đúng nhịp, không gắng sức. Với startup chạm đáy, đó là: giữ lõi tối thiểu (đội nhỏ nhất, khách hàng trung thành nhất, sản phẩm cốt lõi), cắt mọi thứ không thiết yếu, và tìm "hào dương đầu tiên": một tín hiệu thật, dù nhỏ, rằng có người cần thứ mình làm.',
      'Kinh Dịch không hứa đáy nào cũng bật lên. "Âm cực sinh Dương" chỉ nói khả năng đảo chiều cao nhất nằm ở chỗ cực đoan nhất. Quyết định đóng cửa có thể đúng, nhưng nên dựa vào việc không còn mầm nào, chứ không phải vì cảm xúc lúc tệ nhất.',
    ],
    saiVi: {
      0: '"Đáy là vĩnh viễn" là nhầm một trạng thái với một bản chất. Biến Dịch nói mọi trạng thái đều chuyển.',
      1: 'Vay thật nhiều để "tăng trưởng bằng mọi giá" là đòi hào dương non phải hành động như phi long. Phục dạy đi chậm, ra vào không bệnh.',
      3: 'Đổ lỗi và chờ may mắn là bỏ việc quan sát mầm. Mầm có thể đã nhú mà mình không thấy.',
    },
    lamGi: [
      'Tính "đường băng": với chi phí tối thiểu, còn sống được bao lâu? Đó là thời gian để chờ mầm.',
      'Liệt kê 3 tín hiệu dương thật (khách quay lại, người giới thiệu thêm, một kênh còn lãi) và dồn sức vào đúng chúng.',
      'Đặt mốc dừng rõ ràng trước (ví dụ: sau 3 tháng không có tín hiệu nào thì đóng): vừa kiên nhẫn vừa không ảo tưởng.',
    ],
    tuNgam: 'Lần gần nhất bạn ở "đáy", điều gì đã là hào dương đầu tiên kéo bạn lên? Lúc đó bạn có nhận ra nó không?',
    hocTiep: [
      { label: 'Bài 7: Âm cực sinh Dương', to: '/learn/7' },
      { label: 'Quẻ Phục (24): trở lại', to: '/chu-dich/que/24' },
    ],
  },

  3: {
    trich: ['que:11:yao3'],
    phanTich: [
      'Hào 3 quẻ Thái (11) nằm ở đỉnh của nội quái Càn, ngay sát ranh giới với ngoại quái Khôn: thời thịnh đang đi qua nửa đường. Lời hào là một trong những câu nổi tiếng nhất của Kinh Dịch: "không có gì phẳng mãi mà không nghiêng, không có gì đi mãi mà không quay về". Đặt ở đây, ngay giữa quẻ Thái (thông suốt), nó là lời nhắc: chính lúc tốt nhất là lúc phải nghĩ đến chiều ngược lại.',
      'Đề xuất "giảm R&D, tận hưởng thành quả" là phản xạ tự nhiên của người đang ở đỉnh. Nokia, Kodak, BlackBerry đều dẫn đầu thị phần khi thứ thay thế họ đang lớn lên. Lợi nhuận đỉnh cao chính là nguồn lực rẻ nhất để đầu tư cho chu kỳ sau; khi doanh số đã giảm thì đầu tư đổi mới đắt hơn nhiều.',
      'Lời hào kết bằng "gian trinh vô cữu": giữ chính trong gian nan thì không lỗi. Ở đỉnh vẫn phải hành xử như đang gian nan, tức là vẫn khắt khe, vẫn đầu tư, vẫn tìm điểm yếu.',
    ],
    saiVi: {
      0: 'Đỉnh cao là lúc an toàn nhất về con số, nhưng nguy hiểm nhất về tâm thế: tự mãn bắt đầu ở đây.',
      2: 'Bán công ty ngay là phản ứng thái quá theo chiều ngược lại; Dương cực sinh Âm không có nghĩa là đỉnh sắp sụp ngày mai.',
      3: 'Sa thải R&D để tăng lợi nhuận là "ăn hạt giống": đẹp báo cáo năm nay, trả giá ở chu kỳ sau.',
    },
    lamGi: [
      'Giữ (hoặc tăng) tỷ lệ doanh thu dành cho R&D khi đang đỉnh; dùng lợi nhuận thừa cho các thử nghiệm "có thể thay thế chính mình".',
      'Lập một nhóm nhỏ có nhiệm vụ trả lời: "Nếu muốn đánh bại sản phẩm của chúng ta, đối thủ sẽ làm gì?"',
    ],
    tuNgam: 'Điều gì bạn đang làm tốt nhất hiện nay có thể trở thành gánh nặng sau 3–5 năm nữa?',
    hocTiep: [
      { label: 'Bài 8: Dương cực sinh Âm', to: '/learn/8' },
      { label: 'Quẻ Thái (11): thông suốt', to: '/chu-dich/que/11' },
    ],
  },

  4: {
    trich: ['que:60:thoan', 'hetu:thuong-5:一陰一陽'],
    phanTich: [
      'Quẻ Tiết (60) nói về tiết độ: có chừng mực thì hanh thông. Thoán truyện đưa ra hình ảnh "trời đất có tiết độ mà bốn mùa thành": không mùa nào kéo dài mãi, nhờ thế mà vạn vật sống được. Một người làm 80 giờ/tuần suốt nhiều tháng là đang sống một mùa Hạ không bao giờ hết.',
      'Câu "một âm một dương gọi là Đạo" không có nghĩa là chia đôi 50/50, mà là luân phiên: làm rồi nghỉ, căng rồi chùng. Cơ thể và trí não có nhịp tự nhiên (ngủ, tiêu hoá trí nhớ, phục hồi cơ bắp); hiệu suất là thứ sinh ra từ nhịp đó, không phải từ số giờ ngồi.',
      'Quẻ Tiết cũng cảnh báo chiều ngược lại: "khổ tiết bất khả trinh", tiết chế khắc nghiệt thì không bền. Giải pháp không phải chuyển sang cực đoan khác (nghỉ hẳn, buông hết) mà là thiết kế lại một nhịp có thể giữ lâu.',
    ],
    saiVi: {
      0: 'Làm nhiều hơn khi hiệu suất đã giảm là đổ thêm Dương vào chỗ thiếu Âm; vòng xoáy kiệt sức sẽ nhanh hơn.',
      1: 'Cà phê mạnh hơn là vay năng lượng của ngày mai; chữa triệu chứng, không chữa nhịp.',
      3: 'Các dấu hiệu ốm, cáu, giảm hiệu suất là của quá tải, không phải của nhàm chán.',
    },
    lamGi: [
      'Chặn cứng một khoảng "Âm" mỗi ngày (ngủ đủ, không màn hình sau một giờ nhất định) và một ngày nghỉ thật mỗi tuần.',
      'Làm theo khối tập trung (ví dụ 90 phút) xen nghỉ ngắn, thay vì liên tục nhiều giờ.',
      'Đo đầu ra (việc quan trọng đã xong) thay cho đầu vào (số giờ).',
    ],
    tuNgam: 'Nhịp làm–nghỉ của bạn hiện nay có thể giữ được trong 5 năm không? Nếu không, điều gì phải thay đổi?',
    hocTiep: [
      { label: 'Bài 9: Âm Dương trong đời sống', to: '/learn/9' },
      { label: 'Quẻ Tiết (60): tiết độ', to: '/chu-dich/que/60' },
    ],
  },

  5: {
    trich: ['que:2:yao1', 'vanngon:其所由來者漸矣'],
    phanTich: [
      'Hào đầu quẻ Khôn chỉ có bốn chữ: "lý sương, kiên băng chí", giẫm lên sương thì biết băng dày sắp tới. Văn Ngôn giảng rộng: những tai hoạ lớn "đâu phải chuyện một sớm một chiều", chúng dồn dần mà đến, "chỉ vì không sớm phân biệt". Cảnh báo trong log là sương; sự cố production lúc 2 giờ sáng là băng.',
      'Câu "đang chạy ổn, đừng đụng" có một phần đúng: thay đổi vô cớ cũng sinh rủi ro. Nhưng nó thường che một thực tế: không ai còn hiểu hệ thống đủ để dám sửa. Đó chính là tech debt, thứ nợ tích dần như sương đọng thành băng; lãi suất của nó là thời gian xử lý sự cố, sự sợ hãi khi deploy, và người giỏi bỏ đi.',
      'Chữ quan trọng là "tiệm" (漸, dần dần). Vì nó đến dần, nên cũng sửa được dần: không cần đập đi làm lại, chỉ cần mỗi lần chạm vào thì để nó tốt hơn một chút.',
    ],
    saiVi: {
      0: '"Không bao giờ cần đụng" bỏ qua việc môi trường xung quanh thay đổi (thư viện, bảo mật, tải). Hệ thống đứng yên trong thế giới động là đang lùi.',
      2: 'Chờ sập rồi làm lại là để băng dày rồi mới đi phá băng, chi phí lớn nhất và vào lúc tệ nhất.',
      3: 'Xoá log là bịt mắt trước sương: mất luôn khả năng thấy dấu hiệu sớm.',
    },
    lamGi: [
      'Phân loại cảnh báo: cái nào lặp lại, cái nào tăng dần. Mỗi sprint xử lý dứt điểm 1–2 cái lặp nhiều nhất.',
      'Áp dụng quy tắc "hướng đạo sinh": mỗi lần sửa một file, để lại nó sạch hơn lúc đến.',
      'Viết test bao quanh phần cũ trước khi refactor, để "đụng vào" không còn đáng sợ.',
    ],
    tuNgam: 'Có cảnh báo nhỏ nào bạn đã quen đến mức không còn nhìn thấy nữa?',
    hocTiep: [
      { label: 'Bài 22: Quẻ Thuần Khôn', to: '/learn/22' },
      { label: 'Quẻ Khôn (2), hào Sơ Lục', to: '/chu-dich/que/2' },
    ],
  },

  6: {
    trich: ['hetu:ha-2:窮則變'],
    phanTich: [
      '"Dịch, cùng thì biến, biến thì thông, thông thì lâu bền." Câu này mô tả đúng vòng đời một phong cách lãnh đạo: cách "tự tay làm hết" đã thông suốt khi công ty có 5 người, đến 200 người thì "cùng" (hết đường). Lúc ấy không đổi thì tắc; đổi thì mới thông, và chỉ thông thì mới lâu bền.',
      'Sáu hào quẻ Càn là sáu giai đoạn của cùng một con rồng: ẩn (tiềm long), xuất hiện (hiện long), lo toan (chung nhật kiền kiền), thử nhảy (hoặc dược), bay (phi long), và quá cao (kháng long). Không hào nào sai; chỉ sai khi dùng cách của hào này ở thời của hào khác. Người sáng lập giỏi giai đoạn đầu cần học cách chuyển từ "làm" sang "xây người làm".',
      'Thay đổi phong cách không có nghĩa là thay đổi giá trị. Bất Dịch là những điều giữ nguyên (tầm nhìn, chuẩn mực, sự chính trực); Biến Dịch là cách làm. Lãnh đạo hợp thời giữ cái lõi, đổi cái vỏ.',
    ],
    saiVi: {
      0: 'Nhân viên không đổi mà tổ chức tắc, thì nút thắt nằm ở cách điều phối, không phải ở từng người.',
      2: 'Thu nhỏ công ty để vừa với phong cách lãnh đạo là bắt thời phải theo người, ngược với lẽ người theo thời.',
      3: 'Thêm họp là thêm kênh đi qua đúng một nút thắt; càng họp nhiều càng tắc.',
    },
    lamGi: [
      'Liệt kê mọi quyết định người sáng lập đang tự làm; chuyển hẳn các quyết định lặp lại cho người khác kèm tiêu chí rõ.',
      'Xây tầng quản lý giữa và dành thời gian cho việc chỉ người sáng lập làm được: tầm nhìn, tuyển người chủ chốt, văn hoá.',
    ],
    tuNgam: 'Thói quen nào từng giúp bạn thành công nhưng nay đang kìm bạn lại?',
    hocTiep: [
      { label: 'Bài 3: Biến Dịch', to: '/learn/3' },
      { label: 'Bài 27: Ứng dụng quản trị và lãnh đạo', to: '/learn/27' },
    ],
  },

  7: {
    trich: ['que:52:daTuong'],
    phanTich: [
      'Trong quẻ, mỗi hào có "vị" (vị trí): hào dương ở vị dương (1, 3, 5) là đắc vị, hào dương ở vị âm (2, 4, 6) là thất vị. Thất vị không có nghĩa hào ấy xấu, mà nghĩa là tính chất của nó không khớp với đòi hỏi của chỗ nó đứng. Một kỹ sư cương trực (dương) đặt vào vai hoà giải (cần mềm, cần nhẫn, tức vị âm) là thất vị điển hình.',
      'Đại Tượng quẻ Cấn nói người quân tử "suy nghĩ không vượt khỏi vị của mình": hiểu rõ vai mình đòi hỏi gì. Ở đây, cả người được đề bạt lẫn người đề bạt đều chưa làm điều đó; đề bạt theo thành tích ở vai cũ chứ không theo yêu cầu của vai mới (cái mà quản trị học gọi là "nguyên lý Peter").',
      'Kinh Dịch cũng cho thấy thất vị có thể bù: hào thất vị mà "đắc trung" (ở hào 2 hoặc 5) hay có "ứng" tốt vẫn có thể cát. Nghĩa là nếu buộc phải giữ người này ở vai đó, cần ghép cho anh một người cộng sự mềm mỏng, hoặc thu hẹp vai về phần cần sự thẳng thắn.',
    ],
    saiVi: {
      0: 'Năng lực anh ấy đã được chứng minh ở vai kỹ thuật; vấn đề là độ khớp giữa tính chất và vị trí.',
      2: 'Thêm quyền cho người thất vị làm sai lệch lớn hơn: tính cương có thêm quyền sẽ thành áp đặt.',
      3: 'Mâu thuẫn giữa phòng ban giải được bởi đúng người; kết luận "không giải được" là bỏ qua gốc vấn đề.',
    },
    lamGi: [
      'Trước khi đề bạt, viết ra vai mới đòi hỏi những phẩm chất gì, rồi so với người được chọn.',
      'Trao cho kỹ sư này vai hợp tính: ra quyết định kỹ thuật, review kiến trúc; giao việc hoà giải cho người kiên nhẫn hơn.',
    ],
    tuNgam: 'Vai bạn đang giữ đòi hỏi tính chất gì? Bạn đang "đắc vị" hay "thất vị"?',
    hocTiep: [
      { label: 'Bài 24: Hào Dương và Hào Âm (đắc vị, thất vị)', to: '/learn/24' },
      { label: 'Quẻ Cấn (52)', to: '/chu-dich/que/52' },
    ],
  },

  8: {
    trich: ['que:57:daTuong'],
    phanTich: [
      'Quẻ Tốn là gió chồng lên gió. Đại Tượng nói người quân tử "nhắc lại mệnh lệnh rồi mới thi hành": gió không đẩy đổ cây mà thổi mãi, len vào mọi khe hở. Một email duy nhất là một cơn gió thoảng; văn hoá chỉ thay đổi khi thông điệp được lặp lại nhiều lần, bằng nhiều cách, và nhất là bằng hành động của chính người lãnh đạo.',
      'Chấn (sấm) có chỗ dùng: một cú sốc làm mọi người giật mình, phá thế đứng yên. Nhưng sấm đến rồi đi. Nếu sau tiếng sấm không có gió thấm dần, mọi thứ trở về như cũ. Lời kêu gọi "chủ động hơn" thiếu cả hai: không đủ mạnh để là sấm, không đủ kiên trì để là gió.',
      'Hơn nữa, "chủ động" là một hành vi, không phải một mệnh lệnh. Người ta chủ động khi được phép sai, được ghi nhận khi thử, và thấy người trên cũng làm vậy. Thay đổi môi trường thì hành vi mới đổi.',
    ],
    saiVi: {
      0: 'Độ dài không thay được sự lặp lại và làm gương. Email dài vẫn chỉ là một lần gió.',
      2: 'Gán "chống đối" bỏ qua việc thói quen có quán tính; phần lớn người ta chỉ chưa thấy lý do và điều kiện để đổi.',
      3: 'Phạt tiền tạo ra tuân thủ bề ngoài và sợ sai, tức là ngược hẳn với chủ động.',
    },
    lamGi: [
      'Chọn 1–2 hành vi cụ thể (ví dụ "đề xuất giải pháp kèm khi báo vấn đề") thay cho khẩu hiệu chung.',
      'Lãnh đạo làm mẫu trước, ghi nhận công khai mỗi lần có người làm, nhắc lại trong mọi cuộc họp vài tháng liền.',
    ],
    tuNgam: 'Một thay đổi bạn từng muốn tạo ra nhưng thất bại: bạn đã dùng "sấm" hay "gió"?',
    hocTiep: [
      { label: 'Bài 15: Chấn và Tốn', to: '/learn/15' },
      { label: 'Quẻ Tốn (57)', to: '/chu-dich/que/57' },
    ],
  },

  9: {
    trich: ['que:52:thoan'],
    phanTich: [
      '"Lúc nên dừng thì dừng, lúc nên đi thì đi; động tĩnh không sai thời, đạo ấy sáng tỏ." Thoán truyện quẻ Cấn đặt việc dừng ngang hàng với việc đi: cả hai đều là hành động có chủ đích. Dừng không phải là thua, mà là quyết định.',
      'Bẫy "chi phí chìm" (sunk cost) khiến ta nhìn về phía sau: đã bỏ 2 tỷ, 1 năm. Nhưng quyết định chỉ có thể ảnh hưởng tương lai. Câu hỏi đúng là: nếu hôm nay bắt đầu từ con số không, ta có đầu tư vào dự án này không? Nếu không, mỗi đồng thêm vào là "ném tốt theo xấu".',
      'Cấn cũng có nghĩa "dừng đúng chỗ" (chỉ kỳ sở). Cắt lỗ đúng cách là thu lại những gì còn giá trị: bài học, code dùng lại được, quan hệ khách hàng, và giải phóng con người cho việc có tương lai hơn.',
    ],
    saiVi: {
      0: 'Số tiền đã mất không đổi được dù làm gì; đổ thêm chỉ làm phần mất lớn hơn.',
      2: 'Giấu kết quả biến một quyết định kinh doanh thành vấn đề niềm tin, thiệt hại còn lớn hơn tiền.',
      3: 'Chờ phép màu là không quyết định, và không quyết định cũng là một quyết định tốn kém.',
    },
    lamGi: [
      'Hỏi câu "zero-based": nếu bắt đầu lại hôm nay, có chọn dự án này không?',
      'Với dự án mới, đặt trước tiêu chí dừng (mốc thời gian, chỉ số) khi đầu óc còn tỉnh táo.',
      'Làm buổi tổng kết không đổ lỗi để giữ lại bài học trước khi đóng dự án.',
    ],
    tuNgam: 'Có việc gì bạn đang tiếp tục chỉ vì "đã lỡ đầu tư quá nhiều"?',
    hocTiep: [
      { label: 'Bài 17: Cấn và Đoài', to: '/learn/17' },
      { label: 'Quẻ Cấn (52): dừng', to: '/chu-dich/que/52' },
    ],
  },

  10: {
    trich: ['hetu:ha-5:藏器於身'],
    phanTich: [
      '"Người quân tử cất giữ khí cụ trong mình, chờ thời mà động." Khổng Tử giảng hào 6 quẻ Giải: người bắn chim cắt thành công vì đã có sẵn cung tên và ra tay đúng lúc. Ở đây "thời" là mùa của thị trường; "khí cụ" là tiền mặt, năng lực, đội ngũ.',
      'Tứ Tượng gắn với bốn mùa: Thiếu Dương (xuân, gieo), Thái Dương (hạ, lớn), Thiếu Âm (thu, thu hoạch), Thái Âm (đông, tàng trữ). Mùa đông không phải để gieo hạt ra đồng mà để giữ hạt giống. Mở 20 chi nhánh bằng nợ vay giữa suy thoái là gieo hạt vào đất đóng băng: chi phí cố định tăng đúng lúc doanh thu co lại.',
      'Nhưng "chờ thời" không có nghĩa là ngồi yên. Mùa đông là lúc tích khí cụ: tinh gọn vận hành, giữ tiền mặt, đào tạo, tìm mặt bằng rẻ. Khi xuân về, người đã chuẩn bị sẽ mở rộng nhanh và rẻ hơn người phải bắt đầu từ đầu.',
    ],
    saiVi: {
      0: '"Càng khó càng bành trướng" chỉ đúng khi có khí cụ dư thừa (tiền mặt lớn, không nợ); vay lớn để làm vậy là đặt cược cả công ty.',
      2: 'Thời điểm là một trong năm yếu tố cốt lõi (Thời–Vị–Thế–Động–Biến); cùng một việc, đúng thời là cát, sai thời là hung.',
      3: 'Thị trường sẽ hồi phục, nhưng không ai biết khi nào; công ty vay nợ có thể không sống được đến lúc đó.',
    },
    lamGi: [
      'Nếu muốn "đón đầu", làm theo cách ít rủi ro: ký trước mặt bằng giá rẻ, mở thử 1–2 điểm, giữ tiền mặt cho 12–18 tháng.',
      'Đặt điều kiện kích hoạt mở rộng (ví dụ nhu cầu tăng hai quý liên tiếp) thay vì đoán.',
    ],
    tuNgam: 'Lĩnh vực của bạn đang ở mùa nào? Việc bạn định làm có hợp với mùa đó không?',
    hocTiep: [
      { label: 'Bài 11: Tứ Tượng', to: '/learn/11' },
      { label: 'Bài 12: Tứ Tượng trong vòng đời dự án', to: '/learn/12' },
    ],
  },

  11: {
    trich: ['hetu:ha-5:幾者'],
    phanTich: [
      '"Cơ là chỗ nhỏ nhất của sự động, là dấu hiệu hiện ra trước." Người quân tử "thấy cơ thì làm ngay, không đợi hết ngày". Một người trụ cột bỗng ít nói, hay xin nghỉ, né dự án dài hạn: mỗi dấu hiệu riêng lẻ đều nhỏ, nhưng gộp lại là cái cơ của việc rời đi.',
      'Trong một quẻ, hào động là hào sắp đổi từ âm sang dương hay ngược lại; chỉ một hào động cũng đủ biến cả quẻ thành quẻ khác. Đội "yên ổn" bề ngoài vẫn có thể có một hào động. Mất người trụ cột không chỉ là mất một người: kiến thức, quan hệ, tinh thần của cả đội có thể chuyển hoá theo.',
      'Hành động ở giai đoạn cơ thì rẻ: một cuộc trò chuyện thật lòng, điều chỉnh vai trò, giải quyết một khúc mắc. Khi đã có đơn nghỉ việc thì đã sang giai đoạn "chương" (rõ ràng), lúc ấy lựa chọn ít đi rất nhiều.',
    ],
    saiVi: {
      0: '"Ai cũng có ngày mệt" đúng với một ngày, không đúng với một chuỗi thay đổi kéo dài nhiều tuần.',
      2: 'Giao thêm việc cho người đang có dấu hiệu rút lui thường đẩy nhanh việc họ rời đi.',
      3: 'Chờ đơn nghỉ việc là chờ cơ thành chương; lúc ấy chi phí giữ người cao gấp nhiều lần.',
    },
    lamGi: [
      'Gặp riêng, hỏi mở ("Gần đây công việc thế nào với bạn?") và lắng nghe là chính.',
      'Tìm nguyên nhân: công việc nhàm, mâu thuẫn, đãi ngộ, chuyện riêng? Mỗi loại cần cách xử lý khác.',
      'Giảm rủi ro "một người": chia sẻ kiến thức, ghép cặp, tài liệu hoá.',
    ],
    tuNgam: 'Trong đội hay gia đình bạn, ai đang có những thay đổi nhỏ mà bạn chưa hỏi đến?',
    hocTiep: [
      { label: 'Bài 25: Hào động', to: '/learn/25' },
      { label: 'Hệ Từ hạ, chương 5: "tri cơ"', to: '/chu-dich/he-tu#ha-5' },
    ],
  },

  12: {
    trich: ['que:29:judg'],
    phanTich: [
      'Khảm là nước, và là hiểm. Quẻ Thuần Khảm là hiểm chồng hiểm ("Tập Khảm"), thế nhưng lời quẻ không bảo trốn mà nói: "có lòng thành tín thì tâm thông suốt; hành động thì được coi trọng". Cái thoát hiểm nằm ở bên trong: giữ tâm không loạn, giữ lời nói đáng tin.',
      'Nước đi qua vực sâu không gào thét mà cứ chảy, theo một hướng, lấp đầy chỗ trũng rồi đi tiếp. Thoán truyện quẻ Khảm nói nước "chảy mà không đầy tràn, đi qua hiểm mà không mất tín". Trong khủng hoảng truyền thông, đó là: một tiếng nói chính thức, một thông điệp nhất quán, thừa nhận phần sai thật, hành động khắc phục cụ thể.',
      'Mỗi lời đính chính cảm tính, mâu thuẫn là một lần nhảy xuống hố sâu thêm. Công chúng tha thứ cho sai lầm dễ hơn tha thứ cho sự không nhất quán, vì không nhất quán là mất "phu" (lòng tin).',
    ],
    saiVi: {
      0: 'Nhanh và nhiều mà không nhất quán là tự tạo thêm chỗ cho người ta bắt lỗi.',
      2: 'Im lặng hoàn toàn và xoá bài bị hiểu là che giấu; nước đọng lại thành vực sâu hơn.',
      3: 'Đổ lỗi cho khách hàng đánh mất lòng tin, đúng thứ duy nhất đưa mình ra khỏi hiểm.',
    },
    lamGi: [
      'Tạm dừng đăng bài cá nhân; giao một người phát ngôn duy nhất.',
      'Xác minh sự việc trước, rồi ra một thông báo: điều gì đã xảy ra, phần nào là lỗi của mình, mình sẽ làm gì, khi nào cập nhật tiếp.',
      'Thực hiện đúng những gì đã hứa; đó là cách lấy lại "phu".',
    ],
    tuNgam: 'Lần gần nhất bạn hoảng trước một chuyện xấu, phản ứng đầu tiên của bạn giúp hay làm nó sâu thêm?',
    hocTiep: [
      { label: 'Bài 16: Khảm và Ly', to: '/learn/16' },
      { label: 'Quẻ Khảm (29): hiểm', to: '/chu-dich/que/29' },
    ],
  },

  13: {
    trich: ['que:30:thoan'],
    phanTich: [
      '"Ly là bám vào: mặt trời mặt trăng bám vào trời, lúa cỏ bám vào đất." Lửa không tự cháy; nó sáng nhờ bám vào thứ khác. Danh tiếng của một người sáng tạo nội dung là lửa; thứ nó bám vào là thực lực, sự hiểu biết, và chất lượng nội dung.',
      'Câu quan trọng hơn là "sáng lại thêm sáng mà bám vào lẽ chính, thì giáo hoá được thiên hạ". Ly tốt khi bám vào điều chính đáng. Chạy theo lượt xem là bám vào thứ dễ cháy nhưng chóng tàn: sáng rất nhanh rồi tắt. Lượng theo dõi cao mà tương tác tụt chính là ngọn lửa còn hình mà đã hết củi.',
      'Hào 3 quẻ Ly nói về "mặt trời xế chiều" (nhật trắc chi ly): ánh sáng nào cũng có lúc lặn. Người khôn biết điều đó nên không dựa hết vào hào quang hiện tại, mà liên tục bồi thêm củi: học thêm, làm sâu hơn, giữ chuẩn mực.',
    ],
    saiVi: {
      0: 'Danh tiếng không tự nuôi; nó là ánh sáng, cần nhiên liệu liên tục.',
      2: 'Quảng cáo đưa thêm người đến xem ngọn lửa đang tàn, không thêm củi cho nó.',
      3: 'Đổi tên là đổi vỏ; ngọn lửa vẫn bám vào cùng một thứ đang cạn.',
    },
    lamGi: [
      'Dành cố định một phần thời gian mỗi tuần để học và nghiên cứu, không chỉ để sản xuất.',
      'Đo bằng chỉ số chiều sâu (tỷ lệ xem hết, bình luận có nội dung, người quay lại) thay vì lượt xem.',
    ],
    tuNgam: 'Uy tín của bạn trong công việc đang bám vào điều gì? Thứ đó có đang được bồi đắp không?',
    hocTiep: [
      { label: 'Bài 16: Khảm và Ly', to: '/learn/16' },
      { label: 'Quẻ Ly (30): bám vào', to: '/chu-dich/que/30' },
    ],
  },

  14: {
    trich: ['hetu:ha-5:安而不忘危'],
    phanTich: [
      'Khổng Tử nói một câu nghe như nghịch lý: "Kẻ gặp nguy là kẻ từng cho ngôi mình là yên." Nguy hiểm không đến từ hoàn cảnh xấu mà từ tâm thế cho rằng mọi thứ đã chắc chắn. Vì thế người quân tử "lúc yên không quên lúc nguy, lúc còn không quên lúc mất, lúc trị không quên lúc loạn".',
      'Câu "chẳng có gì phải lo" là một dữ kiện đáng chú ý: hoặc mọi thứ thật sự tốt, hoặc người ta đã ngừng tìm vấn đề. Đội không báo sự cố có khi là đội không còn đo, hoặc không dám nói. Lời hào Bĩ được dẫn kèm: "sắp mất rồi, sắp mất rồi! Buộc chặt vào gốc dâu", tức là chính nỗi lo đúng mức khiến mọi thứ vững.',
      'Đây không phải lời khuyên sống trong lo âu. Ăn mừng thành công là cần thiết. Điều Kinh Dịch nhắc là giữ một phần sự chú ý cho những điều chưa thấy, đặc biệt khi mọi thứ đang tốt.',
    ],
    saiVi: {
      0: 'Thư giãn hoàn toàn đúng là tâm thế "an kỳ vị" mà Khổng Tử cảnh báo.',
      2: 'Ăn mừng liên tục củng cố cảm giác mọi thứ đã chắc chắn, trong khi đỉnh là chỗ cần tỉnh táo nhất.',
      3: 'Ngừng báo cáo là tắt hết các cảm biến đúng lúc hệ thống cần chúng nhất.',
    },
    lamGi: [
      'Tổ chức buổi "pre-mortem": giả sử một năm nữa thất bại, nguyên nhân có thể là gì?',
      'Hỏi riêng những người ít nói nhất trong đội: điều gì khiến bạn lo?',
      'Kiểm tra lại các chỉ số rủi ro (khách hàng tập trung, người chủ chốt, nợ kỹ thuật) dù chưa có dấu hiệu gì.',
    ],
    tuNgam: 'Điều gì trong cuộc sống bạn đang coi là "chắc chắn rồi"? Nếu nó mất đi, bạn có chuẩn bị chưa?',
    hocTiep: [
      { label: 'Bài 8: Dương cực sinh Âm', to: '/learn/8' },
      { label: 'Hệ Từ hạ, chương 5', to: '/chu-dich/he-tu#ha-5' },
    ],
  },

  15: {
    trich: ['que:1:yao1'],
    phanTich: [
      '"Tiềm long vật dụng": rồng còn ẩn, chưa nên dùng. Tiểu Tượng giải thích ngắn gọn: "vì khí dương còn ở dưới thấp". Rồng vẫn là rồng; tài năng là thật. Vấn đề là vị trí và thời: ở hào 1, nội lực chưa đủ, quan hệ chưa có, hiểu biết về tổ chức còn mỏng.',
      'Văn Ngôn giảng hào này là người "có đức rồng mà ẩn": không đổi mình theo đời, không vội cầu danh, "không được người biết đến mà không buồn". Ẩn không phải là im lặng hèn nhát, mà là tích luỹ: học cách hệ thống vận hành, hiểu vì sao người cũ làm vậy, xây uy tín qua việc nhỏ làm tốt.',
      'Người mới phê phán người cũ thường đúng một phần về chuyên môn nhưng sai về thời. Ý kiến tốt nói ở hào 1 bị nghe như kiêu ngạo; cùng ý kiến ấy nói ở hào 2 ("hiện long tại điền", rồng đã xuất hiện trên đồng, có uy tín) thì được lắng nghe.',
    ],
    saiVi: {
      0: 'Nói nhiều để gây ấn tượng ở giai đoạn đầu dễ để lại ấn tượng ngược.',
      2: 'Nghỉ việc là bỏ cả giai đoạn tích luỹ; ở chỗ mới, hào 1 lại bắt đầu.',
      3: 'Đối đầu trực diện khi chưa có vị và thế là thua trước khi bắt đầu.',
    },
    lamGi: [
      '3 tháng đầu: hỏi nhiều hơn nói, ghi chép những điều thấy bất hợp lý thay vì phê phán ngay.',
      'Chọn một việc nhỏ và làm thật tốt để có uy tín; rồi đề xuất cải tiến bằng dữ liệu, riêng với người phụ trách trước.',
    ],
    tuNgam: 'Trong lĩnh vực mới nhất bạn tham gia, bạn đang ở hào nào? Cách bạn thể hiện có hợp với hào đó không?',
    hocTiep: [
      { label: 'Bài 21: Quẻ Thuần Càn', to: '/learn/21' },
      { label: 'Quẻ Càn (1): sáu hào rồng', to: '/chu-dich/que/1' },
    ],
  },

  16: {
    trich: ['que:1:yao6', 'vanngon:亢之為言也'],
    phanTich: [
      'Hào trên cùng quẻ Càn: rồng bay quá cao, có điều hối tiếc. Văn Ngôn giảng chữ "kháng" rất rõ: "chỉ biết tiến mà không biết lui, chỉ biết còn mà không biết mất, chỉ biết được mà không biết thua". Người trưởng phòng ôm hết việc chính là chỉ biết "tôi làm tốt nhất" mà không biết cái giá: cả phòng không ai lớn lên được.',
      'Văn Ngôn còn nói về hào này: "cao quý mà không có ngôi, cao mà không có dân, người hiền ở dưới mà không ai phò tá". Khi một người nắm mọi quyết định, những người giỏi bên dưới không còn chỗ để góp; dần dần họ rời đi hoặc thôi cố gắng. Người lãnh đạo bị cô lập trên đỉnh do chính mình dựng.',
      'Quẻ Càn có thêm lời "Dụng Cửu": "thấy bầy rồng không đầu, tốt". Lý tưởng của sức mạnh không phải một con rồng to nhất, mà là nhiều con rồng cùng bay, không con nào phải tranh làm đầu. Uỷ quyền là cách biến một con rồng thành bầy rồng.',
    ],
    saiVi: {
      0: 'Kiểm soát mọi thứ giới hạn tổ chức ở mức năng lực của một người.',
      2: 'Thêm người để một người quản lý nhiều hơn là làm nút thắt to thêm.',
      3: 'Nghẽn cổ chai và phụ thuộc hoàn toàn là rủi ro lớn: người ấy ốm hay nghỉ thì cả phòng đứng.',
    },
    lamGi: [
      'Phân việc theo hai trục: quan trọng và có thể đảo ngược. Việc đảo ngược được thì giao hẳn, chấp nhận người khác làm 80% tốt như mình.',
      'Giao kết quả, không giao từng bước; đặt mốc kiểm tra thay vì duyệt mọi thứ.',
    ],
    tuNgam: 'Việc gì bạn đang giữ vì "không ai làm tốt bằng mình"? Nếu giao đi, bạn sẽ dùng thời gian đó cho điều gì quan trọng hơn?',
    hocTiep: [
      { label: 'Bài 21: Quẻ Thuần Càn', to: '/learn/21' },
      { label: 'Bài 27: Quản trị và lãnh đạo', to: '/learn/27' },
    ],
  },

  17: {
    trich: ['hetu:thuong-1:乾知大始'],
    phanTich: [
      '"Càn chủ việc khởi đầu lớn, Khôn làm nên muôn vật." Hệ Từ chia rõ hai đức: Càn khởi xướng, Khôn hoàn thành. Một ý tưởng thuộc về Càn; một sản phẩm thuộc về Khôn. Đội toàn Càn có rất nhiều khởi đầu và không có kết thúc.',
      'Đoạn này còn nói "Càn nhờ dễ mà biết, Khôn nhờ giản mà làm được; dễ thì có người thân, giản thì có công". Ý tưởng hay cần dễ hiểu để kéo người theo; thực thi tốt cần giản dị để làm được. Đội nhiều ý tưởng thường phức tạp hoá: thêm, mở rộng, đổi hướng liên tục, thay vì làm nhỏ và làm xong.',
      'Đây không phải vấn đề "người sáng tạo kém". Mỗi người có cả Càn lẫn Khôn trong mình, chỉ là đội đang thưởng cho Càn (ý tưởng được khen) mà không thưởng cho Khôn (hoàn thành không ai thấy). Cân bằng lại cần cả tuyển người lẫn đổi cách ghi nhận.',
    ],
    saiVi: {
      0: 'Thêm ý tưởng là thêm Càn vào chỗ đã thừa Càn; danh sách việc dang dở dài thêm.',
      2: 'Ý tưởng đủ hay hay chưa chỉ biết được khi đưa ra thị trường, tức là cần Khôn trước.',
      3: 'Thi ý tưởng vẫn là sân chơi của Càn; người thực thi vẫn không có chỗ.',
    },
    lamGi: [
      'Tuyển hoặc chỉ định rõ người "về đích": quản lý sản phẩm, vận hành, người chốt phạm vi.',
      'Áp giới hạn: không mở ý tưởng mới khi chưa xong cái cũ; mỗi chu kỳ chỉ một mục tiêu ra mắt.',
      'Ghi nhận công khai việc hoàn thành, không chỉ việc nảy ra ý.',
    ],
    tuNgam: 'Bạn mạnh về khởi đầu hay về hoàn thành? Ai bên cạnh bạn đang bù phần còn lại?',
    hocTiep: [
      { label: 'Bài 14: Càn và Khôn', to: '/learn/14' },
      { label: 'Hệ Từ thượng, chương 1', to: '/chu-dich/he-tu#thuong-1' },
    ],
  },

  18: {
    trich: ['hetu:ha-1:吉凶悔吝者，生乎動'],
    phanTich: [
      '"Cát hung hối lận đều sinh ra từ động." Một quẻ tĩnh chỉ mô tả hiện trạng; điều quyết định tốt xấu là các hào động, tức những yếu tố đang thay đổi. Kênh quảng cáo đang lãi là quẻ gốc; giá tăng và bão hoà là hào động; quẻ biến là hình ảnh kênh ấy sau vài quý: đắt hơn, kém hiệu quả hơn.',
      'Dồn 100% ngân sách vào một kênh là quyết định cho quẻ gốc, trong khi tiền sẽ được tiêu ở thời của quẻ biến. Đây là lỗi "chụp ảnh tĩnh": nhìn một khoảnh khắc và coi như nó kéo dài mãi.',
      'Cách đọc của Kinh Dịch cũng nhắc đa dạng hoá theo nghĩa khác: không phải chia đều cho có, mà giữ một phần nguồn lực cho những kênh đang lên (hào âm sắp thành dương), để khi kênh chính đổi chiều, đã có chỗ khác để chuyển sang.',
    ],
    saiVi: {
      0: '"Đang lãi là đủ" là nhìn quẻ gốc, bỏ qua hào động đã hiện rõ.',
      2: 'Dồn gấp đôi vào một kênh sắp bão hoà khuếch đại cả rủi ro lẫn tốc độ giảm hiệu quả.',
      3: 'Kênh quảng cáo là một trong những thứ thay đổi nhanh nhất; giả định nó đứng yên là trái ngược với Biến Dịch.',
    },
    lamGi: [
      'Theo dõi xu hướng, không chỉ con số: chi phí mỗi khách hàng qua từng tháng, mức độ cạnh tranh.',
      'Giữ một tỷ lệ cố định (ví dụ 20–30%) cho thử nghiệm kênh mới.',
    ],
    tuNgam: 'Trong quyết định gần nhất của bạn, bạn đã tính đến "hào động" nào, và đã bỏ qua hào nào?',
    hocTiep: [
      { label: 'Bài 26: Quẻ biến', to: '/learn/26' },
      { label: 'Bài 28: Ứng dụng kinh doanh', to: '/learn/28' },
    ],
  },

  19: {
    trich: ['vanngon:其所由來者漸矣'],
    phanTich: [
      'Văn Ngôn quẻ Khôn kết đoạn giảng hào 1 bằng câu: "chỉ vì không sớm phân biệt". Không phải không ai thấy; nhiều người đã thấy những lời phàn nàn nhẹ. Thiếu sót là không phân biệt được đâu là phàn nàn ngẫu nhiên, đâu là một dòng chảy đang tích tụ.',
      'Tín hiệu nhỏ lặp lại có hai đặc điểm nguy hiểm. Thứ nhất, mỗi lần riêng lẻ đều có vẻ không đáng xử lý. Thứ hai, người phàn nàn nhẹ thường là người còn muốn ở lại; khi họ thôi phàn nàn, có khi là lúc họ đã quyết định đi.',
      'Chữ "thuận" trong câu cuối ("cái ngôn thuận dã") nghĩa là sự việc thuận theo đà mà lớn dần. Đà ấy chặn được dễ nhất khi còn nhỏ.',
    ],
    saiVi: {
      0: '"Việc nhỏ" chỉ nhỏ khi đứng một mình; lặp lại thì nó là một xu hướng.',
      2: 'Gán "khó tính" là cách bỏ qua tín hiệu mà không cần kiểm chứng.',
      3: 'Chờ nhiều khách rời đi rồi mới xử lý là để sương thành băng mới cầm cuốc.',
    },
    lamGi: [
      'Gom và đếm phàn nàn theo chủ đề; chủ đề nào xuất hiện từ 3 lần trở lên thì có người chịu trách nhiệm.',
      'Gọi lại cho khách phàn nàn: cảm ơn, hỏi thêm, báo lại khi đã sửa.',
    ],
    tuNgam: 'Lời phàn nàn nhẹ nào bạn đã nghe nhiều lần trong công việc hay gia đình mà chưa thật sự xử lý?',
    hocTiep: [
      { label: 'Tình huống 5: "Hệ thống đang chạy ổn"', to: '/cases?id=5' },
      { label: 'Quẻ Khôn (2)', to: '/chu-dich/que/2' },
    ],
  },

  20: {
    trich: ['que:12:thoan'],
    phanTich: [
      'Thoán truyện quẻ Bĩ (12, bế tắc) mô tả chính xác tình trạng này: "trong âm ngoài dương, trong mềm ngoài cứng". Hạ quái (bên trong) là Khôn, yếu; thượng quái (bên ngoài) là Càn, mạnh. Marketing rầm rộ là ngoại cứng; sản phẩm lỗi, hạ tầng chưa scale là nội mềm. Và kết quả, như tên quẻ, là bế tắc: người dùng đến rồi đi, "trên dưới không giao nhau".',
      'Đảo ngược hai quái ta được quẻ Thái (11, thông suốt): Càn ở trong, Khôn ở ngoài, tức nội lực mạnh, biểu hiện khiêm tốn. Một sản phẩm tốt với marketing vừa phải là Thái: người dùng đến, ở lại, rủ thêm người. Thứ tự đúng là xây trong trước, mở ngoài sau.',
      'Cái giá của "ngoài bóng trong rỗng" còn lớn hơn tiền quảng cáo: người dùng có trải nghiệm tệ lần đầu rất khó quay lại. Marketing quá sớm là đốt mất cơ hội ấn tượng đầu tiên với đúng những người quan tâm nhất.',
    ],
    saiVi: {
      0: 'Marketing mạnh hơn là đổ thêm người vào trải nghiệm đang tệ: càng nhiều người thất vọng.',
      2: 'Người dùng bỏ đi vì lỗi và chậm là phản hồi chính xác nhất, không phải sự thiếu thưởng thức.',
      3: 'Giảm giá không sửa lỗi; nó chỉ làm người ta thất vọng với giá rẻ hơn.',
    },
    lamGi: [
      'Tạm giảm chi marketing cho đến khi tỷ lệ giữ chân người dùng ổn định.',
      'Ra mắt theo đợt (danh sách chờ, mở dần) để hạ tầng lớn cùng nhu cầu.',
    ],
    tuNgam: 'Trong dự án của bạn, phần "ngoại quái" (cách trình bày) và "nội quái" (thực chất), phần nào đang mạnh hơn?',
    hocTiep: [
      { label: 'Bài 19: Thượng quái và Hạ quái', to: '/learn/19' },
      { label: 'Quẻ Bĩ (12) và quẻ Thái (11)', to: '/chu-dich/que/12' },
    ],
  },

  21: {
    trich: ['que:42:daTuong'],
    phanTich: [
      'Quẻ Ích (42) có Tốn (gió) ở trên, Chấn (sấm) ở dưới: chính là hai cách thay đổi trong tình huống này gộp lại thành một quẻ "tăng ích". Đại Tượng nói: "thấy điều thiện thì theo, có lỗi thì sửa". Sửa mình cần cả sấm (quyết tâm, dứt khoát lúc bắt đầu) lẫn gió (kiên trì, lặp lại hằng ngày).',
      'Cai đột ngột (Chấn) hợp với người có ý chí mạnh, thói quen chưa quá sâu, hoặc khi có thể thay đổi môi trường (cất điện thoại ra phòng khác). Giảm dần (Tốn) hợp với thói quen đã gắn với cảm xúc, hoặc người từng thất bại khi cai đột ngột. Cả hai đều có thể đúng; sai là dùng một cách cho mọi người, mọi thói quen.',
      'Thực tế, cách bền nhất thường là sấm mở đầu, gió duy trì: một thay đổi môi trường dứt khoát (sạc điện thoại ngoài phòng ngủ), rồi một thói quen thay thế được lặp lại (đọc sách 15 phút).',
    ],
    saiVi: {
      0: 'Một công thức duy nhất bỏ qua "thời" và "vị" của từng người.',
      2: 'Thói quen là thứ học được, nên cũng thay được; nói "không thể" là đóng cửa với Biến Dịch.',
      3: 'Để tự nhiên thì thói quen cũ, vốn đã là "tự nhiên" hiện tại, sẽ thắng.',
    },
    lamGi: [
      'Thử một cách trong 2 tuần, ghi lại kết quả; không hiệu quả thì đổi cách, không đổi mục tiêu.',
      'Thay vì chỉ bỏ, hãy thêm một thói quen thay thế vào đúng khung giờ cũ.',
    ],
    tuNgam: 'Với bạn, thay đổi nào từng thành công nhờ "sấm", thay đổi nào nhờ "gió"?',
    hocTiep: [
      { label: 'Bài 15: Chấn và Tốn', to: '/learn/15' },
      { label: 'Tình huống 8: Đổi văn hoá bằng một email', to: '/cases?id=8' },
    ],
  },

  22: {
    trich: ['que:2:daTuong'],
    phanTich: [
      '"Thế đất là Khôn; người quân tử noi theo mà lấy đức dày chở muôn vật." Đất không ai để ý, nhưng mọi thứ đứng trên nó. Người giữ tài liệu, nhắc deadline, kết nối mọi người là "đất" của đội: chỉ khi họ vắng mặt, người ta mới thấy mình đã đứng trên gì.',
      'Hào 2 quẻ Khôn, hào đẹp nhất của quẻ, nói "thẳng, vuông, lớn; không cần tập mà không gì không lợi". Văn Ngôn giảng thêm hào 3: "có cái đẹp mà giấu đi... không dám tự nhận thành công, mà làm đến cùng" (vô thành hữu chung). Đó là chân dung người làm việc thầm lặng: không nhận công, nhưng việc nào cũng có kết thúc.',
      'Sai lầm của tổ chức là đánh giá bằng độ hiện diện (ai nói nhiều trong họp) thay vì độ đóng góp. Hệ quả là người kiểu Khôn không được thăng tiến, không được giữ, và đội chỉ nhận ra giá trị của họ khi đã mất.',
    ],
    saiVi: {
      0: 'Phát biểu ít không đồng nghĩa với đóng góp ít; đội rối loạn khi họ nghỉ đã chứng minh điều ngược lại.',
      2: 'Chỉ coi trọng người nói nhiều là thiên về Càn, làm tổ chức mất nền.',
      3: 'Thay bằng người nói nhiều hơn là đổi đất lấy sấm: ồn hơn nhưng không chở được gì.',
    },
    lamGi: [
      'Đưa những việc "giữ nhịp" vào tiêu chí đánh giá: tài liệu, hỗ trợ người khác, việc đã đóng.',
      'Hỏi đội: "Nếu người này nghỉ một tháng, việc gì sẽ hỏng?", rồi ghi nhận và chia sẻ bớt tải cho họ.',
    ],
    tuNgam: 'Ai là "đất" trong đội hoặc gia đình bạn? Lần gần nhất bạn cảm ơn họ cụ thể là khi nào?',
    hocTiep: [
      { label: 'Bài 22: Quẻ Thuần Khôn', to: '/learn/22' },
      { label: 'Quẻ Khôn (2)', to: '/chu-dich/que/2' },
    ],
  },

  23: {
    trich: ['que:37:thoan'],
    phanTich: [
      'Quẻ Gia Nhân (37) nói về đạo nhà, nhưng nguyên lý là của mọi tổ chức: "cha ra cha, con ra con, anh ra anh, em ra em... thì đạo nhà chính; nhà chính thì thiên hạ định". Tôn ti cụ thể là của thời xưa; ý lõi là mỗi người giữ đúng vai (chính vị) thì cả hệ thống yên.',
      'Trong quẻ Gia Nhân, hào 2 (âm, ở vị âm, giữa nội quái) và hào 5 (dương, ở vị dương, giữa ngoại quái) đều đắc vị và ứng nhau: hai vai khác nhau, mỗi bên rõ chỗ của mình, nên hợp tác được. Phòng Sản phẩm và phòng Kỹ thuật cãi nhau không phải vì họ khác nhau, mà vì cả hai cùng đứng một vị: "quyết định cuối về tính năng".',
      'Khi vị mập mờ, mọi bất đồng chuyên môn đều biến thành tranh quyền. Phân định rõ (ví dụ: Sản phẩm quyết định "làm gì và vì sao", Kỹ thuật quyết định "làm thế nào và mất bao lâu") giúp hai bên tranh luận về nội dung thay vì về quyền.',
    ],
    saiVi: {
      0: 'Quy về ghét nhau là bỏ qua cấu trúc; đổi trưởng phòng mà giữ vai mập mờ thì người mới cũng sẽ cãi.',
      2: 'Bỏ một phòng là bỏ một chức năng cần thiết chỉ vì chưa phân vai rõ.',
      3: 'Để cãi nhau mãi tốn thời gian, làm chậm sản phẩm và mài mòn quan hệ.',
    },
    lamGi: [
      'Lập bảng phân quyền (kiểu RACI) cho các loại quyết định chính; ghi rõ ai quyết, ai được hỏi ý kiến.',
      'Thống nhất cơ chế khi bất đồng không giải được: ai là người phân xử cuối, trong bao lâu.',
    ],
    tuNgam: 'Có quyết định nào trong việc của bạn mà không rõ ai là người chốt?',
    hocTiep: [
      { label: 'Bài 24: Hào Dương và Hào Âm', to: '/learn/24' },
      { label: 'Quẻ Gia Nhân (37)', to: '/chu-dich/que/37' },
    ],
  },

  24: {
    trich: ['que:31:daTuong'],
    phanTich: [
      'Quẻ Hàm (31) là quẻ cảm ứng: Cấn (núi) ở dưới, Đoài (hồ) ở trên. Đại Tượng: "trên núi có hồ; người quân tử lấy lòng trống để tiếp nhận người". Hồ trên núi đọng được nước vì có chỗ trũng; lòng người lãnh đạo nhận được thông tin vì có chỗ trống.',
      'Điều thú vị là trong quẻ Hàm, cái cứng (núi, Cấn) ở dưới cái mềm (hồ, Đoài). Thoán truyện nói "mềm ở trên, cứng ở dưới, hai khí cảm ứng mà cùng nhau". Người có quyền (cứng) đặt mình xuống dưới để lắng nghe thì mới có cảm ứng. Quản lý luôn áp đặt là núi không có hồ: cao nhưng khô.',
      'Hệ quả trong tình huống là kép: mất thông tin (quyết định lệch thực tế) và mất người (người giỏi rời đi, vì người giỏi cần được nghe). Hai thứ này nuôi nhau: càng ít người giỏi, càng ít thông tin tốt, quyết định càng lệch.',
    ],
    saiVi: {
      0: 'Nói to hơn là thêm Dương vào chỗ đã lệch Dương; người nghe càng im.',
      2: 'Cho rằng đội kém nên không đáng nghe là tự hoàn thành lời tiên đoán: người giỏi đã rời đi vì không được nghe.',
      3: 'Lắng nghe không phải yếu đuối; trong quẻ Hàm, đó là cách cái cứng tạo được cảm ứng.',
    },
    lamGi: [
      'Trong họp, để người khác nói trước, quản lý nói sau cùng.',
      'Gặp 1–1 định kỳ với câu hỏi mở; nhắc lại điều đã nghe để người nói biết họ được hiểu.',
      'Khi quyết định khác ý đội, giải thích lý do.',
    ],
    tuNgam: 'Trong cuộc trò chuyện gần nhất, bạn nói bao nhiêu phần trăm thời gian?',
    hocTiep: [
      { label: 'Bài 9: Âm Dương trong đời sống', to: '/learn/9' },
      { label: 'Quẻ Hàm (31): cảm ứng', to: '/chu-dich/que/31' },
    ],
  },

  25: {
    trich: ['vanngon:同聲相應'],
    phanTich: [
      '"Cùng tiếng thì ứng nhau, cùng khí thì tìm nhau; nước chảy chỗ ẩm, lửa bén chỗ khô... mỗi vật theo loài của nó." Văn Ngôn giảng hào 5 quẻ Càn bằng một nguyên lý đơn giản: mọi thứ phát huy khi ở đúng môi trường của nó. Lửa đặt vào chỗ ẩm thì tắt, không phải vì lửa yếu.',
      'Chuyên gia kỹ thuật xếp vào vai chăm sóc khách hàng là lửa đặt vào chỗ ẩm. Hai vai đều quý, nhưng đòi hỏi khác: một vai cần chiều sâu và tập trung, một vai cần kiên nhẫn với nhiều người, nhiều câu hỏi lặp lại. Người giỏi ở vai này không tự động giỏi ở vai kia.',
      'Có hai thiệt hại: việc chăm sóc khách hàng làm kém hơn so với một người hợp vai, và một chuyên gia hiếm bị lãng phí rồi có thể rời đi. "Đang thiếu người" là lý do của hôm nay; cái giá thì kéo dài.',
    ],
    saiVi: {
      0: '"Người giỏi làm gì cũng giỏi" bỏ qua việc tài năng luôn gắn với một loại việc cụ thể.',
      2: 'Kết quả kém ở vai sai không chứng minh năng lực ảo; nó chứng minh vị trí sai.',
      3: 'Lấp chỗ trống bằng người sai vị là đổi một lỗ hổng lấy hai.',
    },
    lamGi: [
      'Nếu buộc phải tạm điều chuyển, nói rõ thời hạn và lý do, và giao kèm việc chuyên môn để giữ người.',
      'Tuyển đúng vai còn thiếu thay vì lấy người từ vai khác.',
    ],
    tuNgam: 'Ở công việc nào bạn thấy mình như "lửa gặp chỗ khô"? Bạn đang dành bao nhiêu thời gian cho loại việc đó?',
    hocTiep: [
      { label: 'Tình huống 7: Kỹ sư giỏi bị ép hoà giải', to: '/cases?id=7' },
      { label: 'Bài 24: đắc vị, thất vị', to: '/learn/24' },
    ],
  },

  26: {
    trich: ['que:11:yao6'],
    phanTich: [
      'Hào cuối quẻ Thái (11): "tường thành đổ sụp lại xuống hào". Thành được đắp bằng đất đào từ hào; khi thời Thái hết, thành lại đổ về chỗ cũ. Quẻ đứng ngay sau Thái chính là Bĩ (12), bế tắc. Tự Quái truyện giải thích: "vật không thể thông mãi, nên tiếp theo là Bĩ".',
      'Quan liêu là cách sự thịnh vượng tự xây tường quanh mình. Mỗi tầng phê duyệt ra đời vì một lý do hợp lý (một lần sai sót, một rủi ro); cộng lại, chúng làm tổ chức "trên dưới không giao nhau", đúng hình ảnh của Bĩ. Người giỏi rời đi vì họ cần sự thông, không phải sự an toàn.',
      'Lời hào khuyên "đừng dùng quân đội": khi thời đã chuyển, phản ứng bằng sức mạnh (thêm quy định, thêm kiểm soát) không cứu được. Điều cần làm là trở về gốc: giảm tầng, trả quyền quyết định về gần nơi có thông tin.',
    ],
    saiVi: {
      0: 'Không có gì lớn mạnh mãi; quẻ Thái tự nó đã kết thúc bằng hình ảnh thành đổ.',
      2: 'Thêm quy trình để chữa bệnh quy trình là đắp thêm tường lên bức tường đang đổ.',
      3: 'Đây chính là quy luật Thái–Bĩ, Dương cực sinh Âm, một trong những mô hình rõ nhất của Kinh Dịch.',
    },
    lamGi: [
      'Rà soát mọi bước phê duyệt: bước nào không còn lý do tồn tại thì bỏ; đặt hạn thời gian cho mỗi bước còn lại.',
      'Tạo vùng tự chủ: nhóm nhỏ có ngân sách và quyền quyết định riêng cho việc đổi mới.',
    ],
    tuNgam: 'Quy định nào ở nơi bạn làm từng có lý do chính đáng nhưng giờ chỉ còn làm chậm mọi thứ?',
    hocTiep: [
      { label: 'Quẻ Thái (11)', to: '/chu-dich/que/11' },
      { label: 'Quẻ Bĩ (12)', to: '/chu-dich/que/12' },
    ],
  },

  27: {
    trich: ['que:12:yao6'],
    phanTich: [
      'Hào cuối quẻ Bĩ: "lật đổ thế bế tắc; trước bế tắc, sau vui mừng". Bĩ, giống Thái, không kéo dài mãi; ở hào trên cùng, bế tắc đã đến cực điểm và bắt đầu đổ. Tiểu Tượng nói: "Bĩ đến cùng thì đổ, sao kéo dài được?"',
      'Khi phần lớn đối thủ rút lui, có ba điều xảy ra cùng lúc: cạnh tranh giảm, tài sản và nhân lực của ngành trở nên rẻ, và khách hàng còn lại tập trung vào số ít nhà cung cấp còn trụ. Người còn đứng vững vì thế có lợi thế lớn khi chu kỳ đổi chiều.',
      'Nhưng hào này dành cho người còn sức để "lật". Kinh Dịch không khuyên trụ bằng mọi giá: phải tách bạch giữa ngành đang ở đáy chu kỳ (sẽ hồi) và ngành đang bị thay thế vĩnh viễn (sẽ không hồi). Câu hỏi then chốt là nhu cầu gốc còn không.',
    ],
    saiVi: {
      0: 'Bỏ cuộc theo số đông là bán ở đúng chỗ thấp nhất của chu kỳ.',
      2: 'Không có đáy nào vĩnh viễn trong một ngành mà nhu cầu gốc vẫn còn.',
      3: 'Phá giá tiêu hao chính nguồn lực cần để đón chu kỳ lên, và làm hỏng giá của cả ngành.',
    },
    lamGi: [
      'Kiểm tra nhu cầu gốc: khách hàng vẫn cần sản phẩm, chỉ đang hoãn mua; hay đã có thứ thay thế?',
      'Nếu nhu cầu còn: giữ khách hàng tốt, tuyển người giỏi từ đối thủ rút lui, mua lại tài sản rẻ.',
    ],
    tuNgam: 'Có điều gì mà mọi người xung quanh bạn đã bỏ, nhưng bạn tin là vẫn còn giá trị?',
    hocTiep: [
      { label: 'Bài 7: Âm cực sinh Dương', to: '/learn/7' },
      { label: 'Quẻ Bĩ (12)', to: '/chu-dich/que/12' },
    ],
  },

  28: {
    trich: ['que:52:yao1'],
    phanTich: [
      'Hào đầu quẻ Cấn: "dừng ở ngón chân, không lỗi, lợi giữ bền lâu". Sáu hào Cấn đi từ dưới lên theo thân người (ngón chân, bắp chân, ngang lưng, thân, má, rồi hào trên cùng là "đôn Cấn", dừng một cách đôn hậu); dừng ở ngón chân là dừng từ lúc chưa bước, rẻ nhất và dễ nhất.',
      'Code freeze là dừng ở ngón chân của giai đoạn ra mắt: mọi tính năng mới, dù hay, đều chờ phiên bản sau. Mỗi tính năng nhồi thêm sát ngày là thêm một điểm có thể hỏng mà không đủ thời gian để kiểm thử. Lỗi và trễ hạn là kết quả tất yếu, không phải xui xẻo.',
      'Chữ "lợi vĩnh trinh" nhắc rằng dừng phải được giữ. Code freeze mà ai xin cũng ngoại lệ thì không còn là dừng. Kỷ luật này khó nhất khi có ý tưởng hay, và cần nhất cũng chính lúc đó.',
    ],
    saiVi: {
      0: 'Nhiều tính năng mà đầy lỗi kém hơn ít tính năng chạy tốt; người dùng nhớ lỗi lâu hơn nhớ tính năng.',
      2: 'Lùi vô thời hạn là sai theo chiều ngược lại: Cấn là dừng đúng chỗ, không phải đứng yên mãi.',
      3: 'Bỏ kiểm thử là bỏ chính lý do của giai đoạn đóng băng.',
    },
    lamGi: [
      'Định ngày freeze rõ ràng; sau ngày đó chỉ sửa lỗi.',
      'Mở một danh sách "phiên bản sau" để ý tưởng mới có chỗ đặt, không bị mất mà cũng không chen vào.',
    ],
    tuNgam: 'Có việc nào của bạn đang trễ vì cứ thêm "một chút nữa"?',
    hocTiep: [
      { label: 'Tình huống 9: Biết dừng', to: '/cases?id=9' },
      { label: 'Bài 29: Ứng dụng CNTT', to: '/learn/29' },
    ],
  },

  29: {
    trich: ['hetu:thuong-2:居則觀其象'],
    phanTich: [
      '"Lúc ở yên thì xem hình tượng mà ngẫm lời; lúc hành động thì xem sự biến mà ngẫm lời chiêm." Hệ Từ chỉ ra hai trạng thái dùng Dịch: bình thường thì học để hiểu, lúc phải quyết thì quan sát thay đổi. Quyết định đổi việc là lúc "động": cần nhìn sự biến, không chỉ một con số.',
      'Năm câu hỏi Thời–Vị–Thế–Động–Biến chính là cách "xem sự biến" có hệ thống. Thời: ngành và công ty mới đang ở mùa nào? Vị: vai mới có hợp tính chất của mình? Thế: mình đang cần ổn định hay bứt phá, có đủ dự phòng không? Động: yếu tố nào thực sự quyết định (người sếp, dự án, cơ hội học)? Biến: 5 năm sau, lựa chọn này dẫn mình đến đâu?',
      'Lương là một yếu tố thật, nhưng chỉ là một hào. Người ta thường hối tiếc khi quyết định chỉ theo một hào mà bỏ năm hào kia. Khung này không cho đáp án; nó giúp đặt câu hỏi đủ rộng để đáp án tự rõ.',
    ],
    saiVi: {
      0: 'Chỉ nhìn lương là quyết định theo một hào, bỏ qua thời, vị, thế và hướng biến.',
      2: 'Số đông không ở trong hoàn cảnh của bạn; ý kiến người khác là dữ liệu, không phải quyết định.',
      3: 'Tung đồng xu là trao quyết định cho may rủi, ngược với tinh thần Dịch là hiểu để chọn.',
    },
    lamGi: [
      'Viết ra câu trả lời cho năm câu hỏi, cho cả hai lựa chọn (đi và ở).',
      'Hỏi những gì "chưa rõ" trực tiếp với công ty mới, và nếu được, nói chuyện với người đang làm ở đó.',
    ],
    tuNgam: 'Với quyết định lớn tiếp theo của bạn, câu nào trong năm câu Thời–Vị–Thế–Động–Biến là khó trả lời nhất?',
    hocTiep: [
      { label: 'Bài 30: Ra quyết định theo Kinh Dịch', to: '/learn/30' },
      { label: 'Hệ Từ thượng, chương 2', to: '/chu-dich/he-tu#thuong-2' },
    ],
  },

  30: {
    trich: ['hetu:thuong-1:易簡'],
    phanTich: [
      '"Dễ, giản thì lẽ của thiên hạ nắm được." Giản Dịch không phải là làm qua loa, mà là quy cái phức tạp về vài gốc. 15 vấn đề hiếm khi có 15 nguyên nhân độc lập; thường chỉ có 2–3 gốc (một quy trình hỏng, một người thiếu, một hệ thống cũ) sinh ra nhiều triệu chứng.',
      'Kết hợp với hào động: trong sáu hào, chỉ một vài hào động quyết định quẻ biến. Trong 15 vấn đề, chỉ vài vấn đề mà nếu giải quyết sẽ kéo theo những cái khác. Tập trung vào đó là dùng đòn bẩy; dàn mỏng 15 nhóm là đẩy 15 tảng đá cùng lúc bằng tay.',
      'Lập 15 nhóm còn có chi phí ẩn: người bị kéo vào nhiều nhóm, họp nhiều hơn làm, các nhóm giẫm chân nhau. Ít mặt trận hơn thường nhanh hơn, kể cả về tổng thời gian giải quyết cả 15 việc.',
    ],
    saiVi: {
      0: 'Thêm nhóm là dàn mỏng thêm chính nguồn lực đang thiếu.',
      2: 'Bỏ mặc thì triệu chứng tiếp tục sinh ra từ cùng các gốc.',
      3: 'Ngẫu nhiên là bỏ qua việc các vấn đề có thứ bậc ảnh hưởng khác nhau.',
    },
    lamGi: [
      'Vẽ quan hệ nhân quả giữa 15 vấn đề; tìm 2–3 nút có nhiều mũi tên đi ra nhất.',
      'Dồn người giỏi nhất vào các nút đó; các vấn đề còn lại chỉ "giữ không cho tệ hơn".',
      'Sau mỗi nút được giải quyết, đánh giá lại: nhiều vấn đề sẽ tự biến mất.',
    ],
    tuNgam: 'Trong danh sách việc của bạn, việc nào nếu xong sẽ làm cho nhiều việc khác dễ hơn hoặc không cần nữa?',
    hocTiep: [
      { label: 'Bài 5: Giản Dịch', to: '/learn/5' },
      { label: 'Bài 25: Hào động', to: '/learn/25' },
    ],
  },
}
