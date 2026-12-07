// Phần "Đào sâu" cho 30 bài học (bổ sung cho nội dung bài ở backend).
// Mỗi bài: nguyenVan (trích kinh điển, có nguồn), phan (các mục giảng sâu), hieuLam (hiểu lầm hay gặp),
// tuNgam (câu hỏi tự ngẫm), hocTiep (liên kết trong app).
// Nguyên văn Hệ Từ lấy đúng theo src/data/chu-dich/he-tu.json để hai nơi khớp nhau.

export const BAI_HOC_MO_RONG = {
  1: {
    nguyenVan: [
      {
        hanzi: '古者包犧氏之王天下也，仰則觀象於天，俯則觀法於地，觀鳥獸之文，與地之宜，近取諸身，遠取諸物；於是始作八卦，以通神明之德，以類萬物之情。',
        hanviet: 'Cổ giả Bao Hy thị chi vương thiên hạ dã, ngưỡng tắc quan tượng ư thiên, phủ tắc quan pháp ư địa, quan điểu thú chi văn, dữ địa chi nghi, cận thủ chư thân, viễn thủ chư vật; ư thị thủy tác bát quái, dĩ thông thần minh chi đức, dĩ loại vạn vật chi tình.',
        dich: 'Xưa kia họ Bao Hy (Phục Hy) làm vua thiên hạ, ngửa lên xem hình tượng trên trời, cúi xuống xem phép tắc dưới đất, xem văn vẻ của chim muông và những gì hợp với đất; gần thì lấy ở thân mình, xa thì lấy ở muôn vật; từ đó bắt đầu vạch ra tám quái để thông với đức thần minh, để phân loại tình trạng của muôn vật.',
        nguon: 'Hệ Từ hạ truyện, chương 2',
        link: '/chu-dich/he-tu#ha-2',
      },
    ],
    phan: [
      {
        tieuDe: 'Sách gồm những phần nào?',
        noiDung: [
          'Cái ta gọi chung là "Kinh Dịch" thực ra gồm hai lớp viết cách nhau nhiều thế kỷ. Lớp gốc là Chu Dịch (周易): 64 quẻ, mỗi quẻ có một lời quẻ (Thoán từ) và sáu lời hào (Hào từ), tổng cộng 64 + 384 câu ngắn, thêm hai lời "Dụng" của Càn và Khôn. Giới nghiên cứu thường xếp lớp này vào thời Tây Chu (khoảng thế kỷ 11–8 TCN).',
          'Lớp thứ hai là Dịch truyện, còn gọi Thập Dực (十翼, "mười cánh"): Thoán truyện (2 thiên), Tượng truyện (2 thiên), Hệ Từ (2 thiên), Văn Ngôn, Thuyết Quái, Tự Quái, Tạp Quái. Truyền thống gán cho Khổng Tử; học giả hiện đại cho rằng chúng hình thành dần từ cuối Xuân Thu đến thời Hán. Chính lớp này biến một sách bói thành sách triết học.',
        ],
      },
      {
        tieuDe: 'Từ sách bói thành sách tư duy',
        noiDung: [
          'Không cần né: Chu Dịch ra đời như một bộ lời đoán dùng khi bói cỏ thi. Điều đáng học là người xưa đã làm gì với nó. Tuân Tử viết "thiện Dịch giả bất bốc" (善為易者不占, người giỏi Dịch thì không bói). Khổng Tử trong Luận Ngữ (Tử Lộ, 22) trích hào từ quẻ Hằng rồi nói "bất chiêm nhi dĩ hĩ" (不占而已矣): chỉ cần hiểu lẽ, không cần bói.',
          'Từ thời Hán về sau có hai dòng: Tượng số (象數) chú trọng hình tượng, con số, phép tính quẻ; Nghĩa lý (義理) chú trọng đạo lý trong lời kinh, tiêu biểu là Vương Bật (thế kỷ 3) và Trình Di (thế kỷ 11). Khoá học này đi theo tinh thần nghĩa lý: đọc quẻ như những tình huống mẫu để suy nghĩ về hành xử.',
        ],
      },
      {
        tieuDe: '"Quan sát rồi mô hình hoá"',
        noiDung: [
          'Đoạn Hệ Từ ở trên tả đúng phương pháp: ngửa xem trời, cúi xem đất, gần lấy ở thân, xa lấy ở vật, rồi rút ra tám ký hiệu để "loại vạn vật chi tình", tức phân loại tình trạng của muôn vật. Đó là quy trình quen thuộc của mọi khoa học: quan sát nhiều, trừu tượng hoá thành ít khái niệm, rồi dùng khái niệm để hiểu cái mới.',
        ],
      },
    ],
    hieuLam: [
      'Kinh Dịch không phải do một người viết trong một lần. Phần kinh và phần truyện cách nhau hàng trăm năm, nên giọng văn và mục đích khác nhau.',
      '"Không phải bói toán" không có nghĩa là chối bỏ lịch sử bói của nó; nghĩa là khoá học này quan tâm đến cách nghĩ hơn là việc đoán trước.',
    ],
    tuNgam: [
      'Một tình huống bạn đang gặp có thể mô tả bằng vài "trạng thái" nào? Trạng thái ấy đang có xu hướng chuyển sang đâu?',
      'Bạn thường ra quyết định dựa trên quan sát, hay dựa trên điều mình mong muốn xảy ra?',
    ],
    hocTiep: [
      { label: 'Lịch sử Kinh Dịch: từ Phục Hy đến Leibniz', to: '/chu-dich/lich-su' },
      { label: 'Chu Dịch Nguyên Tác: 64 quẻ và Thập Dực', to: '/chu-dich' },
    ],
  },

  2: {
    nguyenVan: [
      {
        hanzi: '易一名而含三義：易簡一也，變易二也，不易三也。',
        hanviet: 'Dịch nhất danh nhi hàm tam nghĩa: dị giản nhất dã, biến dịch nhị dã, bất dịch tam dã.',
        dich: 'Chữ Dịch một tên mà chứa ba nghĩa: một là dễ giản, hai là biến đổi, ba là không đổi.',
        nguon: 'Trịnh Huyền (127–200), Dịch tán và Dịch luận; dẫn trong Khổng Dĩnh Đạt, Chu Dịch chính nghĩa, lời tựa',
      },
      {
        hanzi: '易，蜥易，蝘蜓，守宮也。象形。《祕書》說：日月為易，象陰陽也。',
        hanviet: 'Dịch, tích dịch, yển đình, thủ cung dã. Tượng hình. "Bí thư" thuyết: nhật nguyệt vi Dịch, tượng âm dương dã.',
        dich: 'Dịch là con tích dịch (thằn lằn), còn gọi yển đình, thủ cung; chữ tượng hình. Sách "Bí thư" nói: mặt trời mặt trăng hợp thành chữ Dịch, tượng trưng âm dương.',
        nguon: 'Hứa Thận, Thuyết văn giải tự (khoảng năm 100)',
      },
    ],
    phan: [
      {
        tieuDe: 'Chữ 易 có ba cách giải nguồn gốc',
        noiDung: [
          'Thuyết thằn lằn: Thuyết văn giải tự cho 易 là hình con thằn lằn (tích dịch). Người xưa thấy loài này đổi màu theo môi trường nên lấy làm biểu tượng cho sự biến đổi.',
          'Thuyết nhật nguyệt: cũng trong Thuyết văn, dẫn sách "Bí thư": phần trên là 日 (mặt trời), phần dưới giống 月 (mặt trăng), ghép lại là sự luân phiên ngày đêm, âm dương.',
          'Thuyết giáp cốt: chữ 易 trên giáp cốt văn và kim văn có hình đổ chất lỏng từ bình này sang bình khác, nghĩa gốc là "ban cho, đổi sang". Đây là cách giải được nhiều nhà văn tự học hiện đại chấp nhận; hai thuyết kia là cách người xưa đọc nghĩa vào chữ. Cả ba đều xoay quanh ý "chuyển đổi".',
        ],
      },
      {
        tieuDe: 'Chữ 經: sợi dọc của khung cửi',
        noiDung: [
          'Thuyết văn giải: "Kinh, chức dã" (經，織也), chữ thuộc bộ mịch (糸, sợi tơ). Khi dệt, sợi dọc (kinh) căng sẵn trên khung, sợi ngang (vĩ, 緯) luồn qua lại. Sợi dọc không đổi suốt tấm vải nên "kinh" chỉ cái khung xuyên suốt, rồi chỉ các sách nền tảng. Vì thế mới có cặp "kinh – vĩ" (kinh tuyến, vĩ tuyến) và loại sách "vĩ thư" thời Hán viết thêm vào bên cạnh kinh.',
          'Lưu ý: tên "Dịch kinh" (易經) chỉ phổ biến từ thời Hán, khi sách được tôn làm một trong Ngũ Kinh. Trước đó người ta gọi là "Chu Dịch" hoặc đơn giản là "Dịch". Chữ "Chu" được giải theo hai cách: tên nhà Chu, hoặc "chu" là vòng khắp (chu biến), tức sự biến hoá xoay vòng.',
        ],
      },
      {
        tieuDe: 'Ba nghĩa của Dịch: bản đồ cho ba bài tiếp theo',
        noiDung: [
          'Trịnh Huyền gói ba nghĩa trong một câu: dị giản (dễ, giản), biến dịch (biến đổi), bất dịch (không đổi). Ba bài kế tiếp học lần lượt từng nghĩa. Hãy nhớ chúng là ba mặt của một thứ: muôn vật biến đổi (biến dịch) theo những lẽ không đổi (bất dịch), và lẽ ấy có thể nắm bằng những ký hiệu rất đơn giản (dị giản).',
        ],
      },
    ],
    hieuLam: [
      'Chữ 易 có hai âm Hán Việt: "dịch" (đổi) và "dị" (dễ). Trong "dị giản" phải đọc là "dị". Đọc "dịch giản" là lẫn âm.',
      '"Kinh" ở đây không mang nghĩa tôn giáo như "kinh Phật". Nó chỉ sách nền tảng, sách làm khuôn mẫu.',
    ],
    tuNgam: [
      'Trong công việc của bạn, đâu là "sợi dọc" (cái ổn định làm khung) và đâu là "sợi ngang" (cái thay đổi từng ngày)?',
      'Bạn có đang lẫn hai thứ đó, ví dụ thay đổi cái khung mỗi khi chi tiết đổi?',
    ],
    hocTiep: [
      { label: 'Tra chữ Hán Kinh Dịch (200 chữ)', to: '/additional/chinese' },
      { label: 'Lịch sử: vì sao gọi là "Chu" Dịch', to: '/chu-dich/lich-su' },
    ],
  },

  3: {
    nguyenVan: [
      {
        hanzi: '易之為書也不可遠，為道也屢遷；變動不居，周流六虛，上下无常，剛柔相易，不可為典要，唯變所適。',
        hanviet: 'Dịch chi vi thư dã bất khả viễn, vi đạo dã lũ thiên; biến động bất cư, chu lưu lục hư, thượng hạ vô thường, cương nhu tương dịch, bất khả vi điển yếu, duy biến sở thích.',
        dich: 'Dịch là sách không thể xa rời; đạo của nó thay đổi luôn: biến động không ở yên, chu lưu khắp sáu ngôi, trên dưới không cố định, cương nhu thay đổi nhau, không thể lấy làm khuôn mẫu cứng nhắc, chỉ theo sự biến mà đi.',
        nguon: 'Hệ Từ hạ truyện, chương 8',
        link: '/chu-dich/he-tu#ha-8',
      },
      {
        hanzi: '易窮則變，變則通，通則久。',
        hanviet: 'Dịch cùng tắc biến, biến tắc thông, thông tắc cửu.',
        dich: 'Dịch, cùng thì biến, biến thì thông, thông thì lâu bền.',
        nguon: 'Hệ Từ hạ truyện, chương 2',
        link: '/chu-dich/he-tu#ha-2',
      },
    ],
    phan: [
      {
        tieuDe: 'Cùng – biến – thông – cửu: một chu trình bốn bước',
        noiDung: [
          'Câu "cùng tắc biến, biến tắc thông, thông tắc cửu" là công thức nổi tiếng nhất về biến dịch. Cùng (窮) là đi đến tận cùng, hết đường. Biến (變) là đổi cách. Thông (通) là đường lại mở. Cửu (久) là bền lâu. Điều đáng chú ý: sự bền lâu không đến từ việc đứng yên, mà từ việc biết đổi đúng lúc. Cái "cửu" này lại sẽ đến lúc "cùng", và chu trình lặp lại.',
          'Trong Hệ Từ, câu này nằm trong đoạn kể các thánh vương "thông kỳ biến, sử dân bất quyện": thay đổi cách làm để dân không mỏi mệt. Tức là biến đổi có chủ đích, đúng lúc, không phải thay đổi cho vui.',
        ],
      },
      {
        tieuDe: '"Không thể làm khuôn mẫu cứng nhắc"',
        noiDung: [
          'Câu "bất khả vi điển yếu, duy biến sở thích" cảnh báo cách học Dịch: đừng biến quẻ thành bảng tra cố định kiểu "quẻ này tốt, quẻ kia xấu". Cùng một hào, ở hoàn cảnh khác thì ý khác. Cái cần học là cách đọc sự biến, không phải học thuộc kết luận.',
        ],
      },
      {
        tieuDe: 'Biến hoá là tiến và lui',
        noiDung: [
          'Hệ Từ thượng chương 2 định nghĩa rất gọn: "biến hoá giả, tiến thoái chi tượng dã" (biến hoá là hình tượng của tiến và lui), "cương nhu giả, trú dạ chi tượng dã" (cương nhu là hình tượng của ngày và đêm). Thay đổi trong Dịch không phải chuyện bí ẩn: nó là tiến và lui, sáng và tối luân phiên. Nhìn một thay đổi lớn trong đời mình như một bước tiến hay một bước lui trong chu kỳ, chứ không phải một tai biến từ trên trời rơi xuống, đã giúp ta bình tĩnh hơn nhiều.',
        ],
      },
    ],
    hieuLam: [
      'Biến dịch không có nghĩa là "cái gì cũng bất định nên làm gì cũng được". Ngay bài sau sẽ thấy: biến đổi theo quy luật.',
      'Thay đổi liên tục không tự động là tốt. Hệ Từ nói biến để "thông", tức thay đổi phải mở ra đường, không phải gây rối thêm.',
    ],
    tuNgam: [
      'Việc nào của bạn đang ở trạng thái "cùng" (bế tắc)? Một "biến" nhỏ nào có thể làm nó "thông"?',
      'Điều gì bạn đang cố giữ nguyên chỉ vì quen, dù nó đã hết hợp?',
    ],
    hocTiep: [
      { label: 'Hệ Từ hạ, chương 8: "biến động bất cư"', to: '/chu-dich/he-tu#ha-8' },
      { label: 'Quẻ Cách (49): thay đổi tận gốc', to: '/chu-dich/que/49' },
    ],
  },

  4: {
    nguyenVan: [
      {
        hanzi: '天尊地卑，乾坤定矣。卑高以陳，貴賤位矣。動靜有常，剛柔斷矣。',
        hanviet: 'Thiên tôn địa ti, Càn Khôn định hĩ. Ti cao dĩ trần, quý tiện vị hĩ. Động tĩnh hữu thường, cương nhu đoán hĩ.',
        dich: 'Trời cao đất thấp, Càn Khôn được định. Thấp cao bày ra, sang hèn có ngôi. Động tĩnh có lẽ thường, cương nhu được phân định.',
        nguon: 'Hệ Từ thượng truyện, chương 1',
        link: '/chu-dich/he-tu#thuong-1',
      },
    ],
    phan: [
      {
        tieuDe: '"Động tĩnh hữu thường": cái thường trong cái động',
        noiDung: [
          'Chương mở đầu Hệ Từ không nói về thay đổi mà nói về trật tự: trời trên đất dưới, động tĩnh "hữu thường" (có lẽ thường). Đó là bất dịch: các hiện tượng thay đổi, nhưng cách chúng thay đổi có thứ tự ổn định. Bốn mùa luôn xuân – hạ – thu – đông, không bao giờ nhảy cóc.',
          'Ngay trong cấu trúc 64 quẻ cũng có cái bất dịch: mọi quẻ đều có sáu hào, đọc từ dưới lên; hào 2 và 5 luôn là ngôi giữa; hào 1 và 4, 2 và 5, 3 và 6 luôn ứng với nhau. Nội dung từng quẻ khác nhau, nhưng "ngữ pháp" đọc quẻ thì cố định. Khi học tới bài về hào, bạn sẽ dùng đúng những quy tắc bất biến này.',
        ],
      },
      {
        tieuDe: 'Quẻ Hằng (恆): bền mà không cứng',
        noiDung: [
          'Quẻ 32 Hằng nói về sự bền lâu. Thoán truyện giải: "Hằng, cửu dã… thiên địa chi đạo, hằng cửu nhi bất dĩ dã" (bền là lâu dài; đạo trời đất bền lâu không ngừng). Điểm tinh tế là cái bền của trời đất là cái bền của một chu trình đang chạy, không phải cái bền của tảng đá đứng im. Bất dịch không đối lập với biến dịch: quy luật bất biến chính là quy luật của sự biến.',
        ],
      },
      {
        tieuDe: 'Lẽ thường và thói quen',
        noiDung: [
          'Cần phân biệt "thường" (lẽ thường, quy luật) với "cố chấp" (giữ một cách làm cũ). Người hiểu bất dịch giữ nguyên tắc, nhưng đổi cách làm theo hoàn cảnh. Người cố chấp giữ cách làm, và vì thế thường đánh mất nguyên tắc.',
        ],
      },
    ],
    hieuLam: [
      '"Bất dịch" không có nghĩa có một thứ gì đó tuyệt đối đứng yên. Nó chỉ trật tự của sự biến đổi.',
      'Câu "quý tiện vị hĩ" xưa hay bị dùng để biện minh cho đẳng cấp xã hội. Đọc theo mạch văn, nó nói về vị trí tương đối (cao, thấp) trong một hệ thống, như các hào trong quẻ.',
    ],
    tuNgam: [
      'Trong những thay đổi vừa qua của bạn, điều gì vẫn đúng từ đầu đến cuối?',
      'Một nguyên tắc nào bạn muốn giữ "bất dịch" dù hoàn cảnh đổi thế nào?',
    ],
    hocTiep: [
      { label: 'Hệ Từ thượng, chương 1: Càn Khôn định vị', to: '/chu-dich/he-tu#thuong-1' },
      { label: 'Quẻ Hằng (32)', to: '/chu-dich/que/32' },
    ],
  },

  5: {
    nguyenVan: [
      {
        hanzi: '乾以易知，坤以簡能。易則易知，簡則易從。……易簡，而天下之理得矣。',
        hanviet: 'Càn dĩ dị tri, Khôn dĩ giản năng. Dị tắc dị tri, giản tắc dị tòng. … Dị giản, nhi thiên hạ chi lý đắc hĩ.',
        dich: 'Càn nhờ dễ mà biết, Khôn nhờ giản mà làm được. Dễ thì dễ hiểu, giản thì dễ theo. … Dễ và giản thì lẽ của thiên hạ nắm được.',
        nguon: 'Hệ Từ thượng truyện, chương 1',
        link: '/chu-dich/he-tu#thuong-1',
      },
    ],
    phan: [
      {
        tieuDe: '"Dị" và "giản" là hai thứ khác nhau',
        noiDung: [
          'Hệ Từ gán "dị" (dễ) cho Càn và "giản" (gọn) cho Khôn. Càn là cái khởi xướng: nguyên lý càng dễ hiểu thì càng nhiều người nắm được (dị tắc dị tri). Khôn là cái thực hiện: cách làm càng gọn thì càng nhiều người làm theo được (giản tắc dị tòng). Một ý tưởng hay cần cả hai: dễ hiểu để người ta đồng ý, và gọn để người ta làm được.',
          'Đoạn văn đi tiếp: dễ hiểu thì có người thân, dễ theo thì có công; có người thân thì lâu dài, có công thì lớn được. Từ cái đơn giản mà thành cái lâu dài và to lớn, đó là lập luận của chương 1.',
        ],
      },
      {
        tieuDe: 'Ba tầng giản hoá',
        noiDung: [
          'Tầng 1: hai vạch âm (- -) và dương (—). Tầng 2: ghép ba vạch thành 2³ = 8 quái, mỗi quái là một "khái niệm" (trời, đất, sấm, gió, nước, lửa, núi, hồ). Tầng 3: chồng hai quái thành 8 × 8 = 64 quẻ, mỗi quẻ là một "tình huống". Chỉ với hai ký hiệu và một quy tắc ghép, người xưa có một bảng 64 mẫu tình huống. Leibniz (1703) đã nhận ra cấu trúc nhị phân này khi đọc bảng sắp quẻ của Thiệu Ung.',
        ],
      },
      {
        tieuDe: 'Giản dịch không phải giản lược',
        noiDung: [
          'Đơn giản ở đây là nền tảng đơn giản, không phải nội dung nông. 64 quẻ với 384 hào, cộng các phép biến hào, cho ra 4.096 cặp "quẻ gốc → quẻ biến". Đơn giản ở gốc mà phong phú ở ngọn. Cái cần tránh là đơn giản hoá kết luận ("quẻ này là tốt") thay vì đơn giản hoá nguyên lý.',
        ],
      },
    ],
    hieuLam: [
      '"Dị giản" đọc là "dị", không phải "dịch" (xem bài 2).',
      'Giản dịch không có nghĩa là Kinh Dịch dễ học. Nó dễ ở nguyên lý, khó ở chỗ áp dụng cho đúng hoàn cảnh.',
    ],
    tuNgam: [
      'Bạn có thể giải thích việc mình đang làm trong hai câu cho người ngoài nghề không? Nếu không, đâu là chỗ chưa "dị"?',
      'Quy trình nào của bạn đang nhiều bước đến mức ít người theo nổi? Bỏ bớt bước nào để "giản"?',
    ],
    hocTiep: [
      { label: 'Bát quái Tiên Thiên và trật tự nhị phân', to: '/chu-dich/bat-quai' },
      { label: 'Finger CPU Lab: đếm nhị phân bằng ngón tay', to: '/finger-cpu' },
    ],
  },

  6: {
    nguyenVan: [
      {
        hanzi: '一陰一陽之謂道：繼之者善也，成之者性也。',
        hanviet: 'Nhất âm nhất dương chi vị đạo: kế chi giả thiện dã, thành chi giả tính dã.',
        dich: 'Một âm một dương, gọi là Đạo. Nối tiếp được đạo ấy là thiện, làm thành đạo ấy là tính.',
        nguon: 'Hệ Từ thượng truyện, chương 5',
        link: '/chu-dich/he-tu#thuong-5',
      },
      {
        hanzi: '立天之道曰陰與陽，立地之道曰柔與剛，立人之道曰仁與義。',
        hanviet: 'Lập thiên chi đạo viết âm dữ dương, lập địa chi đạo viết nhu dữ cương, lập nhân chi đạo viết nhân dữ nghĩa.',
        dich: 'Đạo của trời dựng bằng âm và dương; đạo của đất dựng bằng nhu và cương; đạo của người dựng bằng nhân và nghĩa.',
        nguon: 'Thuyết Quái truyện, chương 2',
      },
    ],
    phan: [
      {
        tieuDe: 'Nguồn gốc hai chữ 陰 陽',
        noiDung: [
          'Nghĩa gốc rất cụ thể: 陽 (dương) là phía có nắng của quả đồi, 陰 (âm) là phía khuất nắng. Cả hai chữ đều có bộ phụ (阝, gò đất). Một quả đồi luôn có cả hai sườn, và sườn nào sáng, sườn nào tối thay đổi theo giờ. Từ hình ảnh đó mà ra hai ý quan trọng: âm dương luôn đi cùng nhau, và vai trò của chúng đổi chỗ được.',
          'Điều thú vị là lời kinh 64 quẻ gần như không dùng hai chữ này: chỉ một lần chữ 陰 với nghĩa "bóng râm" (hào 2 quẻ Trung Phu: "minh hạc tại âm", hạc kêu trong bóng râm). Thoán truyện và Tượng truyện hay nói "cương nhu" (cứng mềm); âm dương thành khái niệm trung tâm ở Hệ Từ và Thuyết Quái.',
        ],
      },
      {
        tieuDe: '"Một âm một dương": chữ "nhất" nói gì?',
        noiDung: [
          'Câu không nói "có âm và có dương" mà nói "nhất âm nhất dương": lúc âm, lúc dương, luân phiên nhau. Đạo không nằm ở âm hay ở dương, mà ở nhịp thay phiên giữa chúng. Chu Hy giải theo hướng này: âm dương luân chuyển không ngừng, cái lý khiến nó luân chuyển gọi là Đạo.',
          'Thuyết Quái mở rộng cặp đôi này ra ba tầng: ở trời là âm – dương, ở đất là nhu – cương, ở người là nhân (thương người) – nghĩa (lẽ phải). Vì thế một quẻ có sáu hào: hai hào cho mỗi tầng trời, người, đất.',
        ],
      },
      {
        tieuDe: 'Bảng tượng của âm và dương',
        noiDung: [
          'Dương: sáng, nóng, động, cứng, mở ra, đi lên, số lẻ, vạch liền. Âm: tối, lạnh, tĩnh, mềm, thu vào, đi xuống, số chẵn, vạch đứt. Lý do vạch liền là dương và số lẻ là dương xuất phát từ phép bói cỏ thi: số 7, 9 cho hào dương, số 6, 8 cho hào âm. Bảng này chỉ là gợi ý để nhận diện; trong thực tế, một thứ có thể là dương so với cái này mà là âm so với cái khác.',
        ],
      },
    ],
    hieuLam: [
      'Âm dương không phải tốt và xấu, cũng không phải nữ và nam theo nghĩa cứng nhắc. Đó là hai vai trò tương đối.',
      'Âm dương luôn là so sánh: nước ấm là dương so với nước đá, là âm so với nước sôi. Hỏi "cái này là âm hay dương?" mà không nói so với cái gì thì không có câu trả lời.',
    ],
    tuNgam: [
      'Trong một mối quan hệ của bạn, ai đang đóng vai "dương" (khởi xướng) và ai đóng vai "âm" (đón nhận)? Vai đó có cố định không?',
      'Bạn đang thiếu cực nào trong nhịp sống tuần này?',
    ],
    hocTiep: [
      { label: 'Hệ Từ thượng, chương 5: "Nhất âm nhất dương chi vị đạo"', to: '/chu-dich/he-tu#thuong-5' },
      { label: 'Cách đọc quẻ: hào dương, hào âm, vị trí', to: '/chu-dich/cach-doc' },
    ],
  },

  7: {
    nguyenVan: [
      {
        hanzi: '復，其見天地之心乎！',
        hanviet: 'Phục, kỳ kiến thiên địa chi tâm hồ!',
        dich: 'Ở quẻ Phục, có lẽ thấy được tấm lòng của trời đất chăng!',
        nguon: 'Thoán truyện, quẻ Phục (24)',
        link: '/chu-dich/que/24',
      },
      {
        hanzi: '雷在地中，復。先王以至日閉關，商旅不行，后不省方。',
        hanviet: 'Lôi tại địa trung, Phục. Tiên vương dĩ chí nhật bế quan, thương lữ bất hành, hậu bất tỉnh phương.',
        dich: 'Sấm ở trong lòng đất là quẻ Phục. Các vua đời trước nhân ngày Đông chí đóng cửa ải, khách buôn không đi lại, vua không đi tuần thú.',
        nguon: 'Đại Tượng, quẻ Phục (24)',
        link: '/chu-dich/que/24',
      },
    ],
    phan: [
      {
        tieuDe: 'Quẻ Phục: một hào dương dưới năm hào âm',
        noiDung: [
          'Quẻ 24 Phục (復, "trở lại") có hình ䷗: năm hào âm ở trên, một hào dương ở dưới cùng. Đó là hình ảnh của khoảnh khắc âm vừa đạt cực điểm và dương vừa quay về. Trong mười hai "quẻ tiêu tức" ứng với mười hai tháng, Phục ứng với tháng Tý, tháng có Đông chí: đêm dài nhất năm, cũng là lúc ngày bắt đầu dài ra.',
          'Ngay trước Phục là quẻ 23 Bác (剝, "bóc lột, rụng"): năm hào âm dưới, một hào dương trên đỉnh sắp rơi. Thứ tự Bác → Phục là hình ảnh trái chín rụng xuống đất rồi nảy mầm. Tự Quái truyện viết: "vật không thể tận cùng mãi, bóc đến hết trên thì quay lại dưới, nên tiếp bằng Phục".',
        ],
      },
      {
        tieuDe: 'Vì sao lúc dương mới sinh lại phải "đóng cửa"?',
        noiDung: [
          'Đại Tượng khuyên vào ngày Đông chí nên đóng cửa ải, ngừng buôn bán đi lại. Lý do: hào dương mới sinh còn rất yếu, cần được nuôi dưỡng yên tĩnh, chưa thể đem ra dùng. Đây là chỗ tinh tế của "âm cực sinh dương": nhận ra mầm hồi phục chưa đủ, còn phải biết giữ gìn nó. Vội vàng dốc sức khi mầm còn non thì dễ làm hỏng.',
        ],
      },
      {
        tieuDe: '"Tâm của trời đất"',
        noiDung: [
          'Thoán truyện nói ở quẻ Phục thấy được "tâm của trời đất". Trình Di giải: cái đạo sinh sôi không ngừng của trời đất lộ ra rõ nhất ở chỗ dương vừa trở lại. Vương Bật giải khác: tâm trời đất là sự tĩnh lặng, gốc của mọi động. Hai cách đọc cho hai bài học khác nhau: một nhấn vào sức sống tái sinh, một nhấn vào giá trị của sự tĩnh trước khi động.',
        ],
      },
    ],
    hieuLam: [
      '"Âm cực sinh dương" không có nghĩa là cứ chờ thì mọi việc tự tốt lên. Mầm dương cần được nhận ra và nuôi dưỡng.',
      'Điểm đảo chiều thường khó thấy: lúc dương mới sinh, bề ngoài vẫn là năm hào âm.',
    ],
    tuNgam: [
      'Trong giai đoạn khó khăn gần nhất của bạn, "hào dương" đầu tiên (dấu hiệu hồi phục) là gì? Lúc đó bạn có nhận ra nó không?',
      'Bạn đang có mầm gì cần "đóng cửa" để nuôi, thay vì vội khoe hay vội dùng?',
    ],
    hocTiep: [
      { label: 'Quẻ Phục (24) nguyên tác', to: '/chu-dich/que/24' },
      { label: 'Quẻ Bác (23): trước khi Phục', to: '/chu-dich/que/23' },
    ],
  },

  8: {
    nguyenVan: [
      {
        hanzi: '上九：亢龍有悔。',
        hanviet: 'Thượng Cửu: Kháng long hữu hối.',
        dich: 'Hào trên cùng, dương: Rồng bay lên quá cao, có hối hận.',
        nguon: 'Hào từ quẻ Càn (1)',
        link: '/chu-dich/que/1',
      },
      {
        hanzi: '亢之為言也，知進而不知退，知存而不知亡，知得而不知喪。',
        hanviet: 'Kháng chi vi ngôn dã, tri tiến nhi bất tri thoái, tri tồn nhi bất tri vong, tri đắc nhi bất tri táng.',
        dich: 'Chữ "kháng" có nghĩa là: chỉ biết tiến mà không biết lui, chỉ biết còn mà không biết mất, chỉ biết được mà không biết thua.',
        nguon: 'Văn Ngôn truyện, quẻ Càn',
        link: '/chu-dich/que/1#van-ngon',
      },
      {
        hanzi: '日中則昃，月盈則食。',
        hanviet: 'Nhật trung tắc trắc, nguyệt doanh tắc thực.',
        dich: 'Mặt trời đứng bóng thì xế, trăng tròn thì khuyết.',
        nguon: 'Thoán truyện, quẻ Phong (55)',
        link: '/chu-dich/que/55',
      },
    ],
    phan: [
      {
        tieuDe: 'Hào cao nhất của quẻ mạnh nhất',
        noiDung: [
          'Quẻ Càn có sáu hào dương, kể chuyện con rồng từ lúc ẩn dưới nước (tiềm long), hiện ra (hiện long), bay lên trời (phi long, hào 5, ngôi tốt nhất) đến lúc bay quá cao (kháng long, hào 6). Điều đáng suy nghĩ: hào 6 cao hơn hào 5 nhưng lại kém hơn. Đỉnh cao về vị trí không phải đỉnh cao về thế.',
          'Văn Ngôn giải "kháng" là chỉ biết tiến, biết còn, biết được, mà không biết lui, biết mất, biết thua. Rồi kết: "Chỉ có thánh nhân mới biết tiến lui còn mất mà không đánh mất cái chính." Vấn đề không nằm ở chỗ lên cao, mà ở chỗ không biết mình đang ở cuối chu kỳ.',
        ],
      },
      {
        tieuDe: 'Quẻ Phong: thịnh lớn và nỗi lo của thịnh lớn',
        noiDung: [
          'Quẻ 55 Phong (豐) nghĩa là thịnh lớn, sung túc. Thoán từ khuyên "nghi nhật trung" (nên như mặt trời đứng bóng: chiếu sáng khắp). Nhưng Thoán truyện nói tiếp ngay: "nhật trung tắc trắc, nguyệt doanh tắc thực; thiên địa doanh hư, dữ thời tiêu tức" (trời đất đầy vơi, theo thời mà tiêu mà lớn). Lúc thịnh nhất cũng là lúc cần nghĩ đến cái vơi.',
        ],
      },
      {
        tieuDe: 'Ở yên không quên lúc nguy',
        noiDung: [
          'Hệ Từ hạ chương 5 dẫn lời Khổng Tử: "Quân tử an nhi bất vong nguy, tồn nhi bất vong vong, trị nhi bất vong loạn" (lúc yên không quên lúc nguy, lúc còn không quên lúc mất, lúc trị không quên lúc loạn). Đây là cách sống với "dương cực sinh âm": không phải sợ thành công, mà là thành công rồi vẫn giữ tâm thế của người đang leo dốc.',
        ],
      },
    ],
    hieuLam: [
      '"Hữu hối" (có hối) chưa phải "hung" (xấu). Hối là lúc còn kịp nhận ra và sửa. Lời hào cảnh báo, không phán xử.',
      'Bài học không phải là "đừng cố lên cao", mà là "lên cao thì phải biết lúc nào nên dừng, nên lui".',
    ],
    tuNgam: [
      'Điều gì bạn đang làm rất tốt đến mức đã lâu không xem lại?',
      'Nếu phải chuẩn bị cho lúc "trăng khuyết" của việc đang thuận lợi nhất, bạn sẽ làm gì từ bây giờ?',
    ],
    hocTiep: [
      { label: 'Quẻ Càn (1) và Văn Ngôn', to: '/chu-dich/que/1#van-ngon' },
      { label: 'Quẻ Phong (55)', to: '/chu-dich/que/55' },
      { label: 'Hệ Từ hạ, chương 5', to: '/chu-dich/he-tu#ha-5' },
    ],
  },

  9: {
    nguyenVan: [
      {
        hanzi: '仁者見之謂之仁，知者見之謂之知；百姓日用而不知，故君子之道鮮矣。',
        hanviet: 'Nhân giả kiến chi vị chi nhân, trí giả kiến chi vị chi trí; bách tính nhật dụng nhi bất tri, cố quân tử chi đạo tiển hĩ.',
        dich: 'Người nhân thấy nó gọi là nhân, người trí thấy nó gọi là trí; trăm họ hằng ngày dùng mà không biết, cho nên đạo người quân tử ít ai thấu.',
        nguon: 'Hệ Từ thượng truyện, chương 5',
        link: '/chu-dich/he-tu#thuong-5',
      },
      {
        hanzi: '山下有雷，頤。君子以慎言語，節飲食。',
        hanviet: 'Sơn hạ hữu lôi, Di. Quân tử dĩ thận ngôn ngữ, tiết ẩm thực.',
        dich: 'Dưới núi có sấm là quẻ Di (nuôi dưỡng). Người quân tử theo đó mà cẩn thận lời nói, tiết độ ăn uống.',
        nguon: 'Đại Tượng, quẻ Di (27)',
        link: '/chu-dich/que/27',
      },
    ],
    phan: [
      {
        tieuDe: '"Ngày ngày dùng mà không biết"',
        noiDung: [
          'Hệ Từ nói trăm họ dùng đạo âm dương hằng ngày mà không biết. Ai cũng ngủ khi tối, thức khi sáng, nghỉ khi mệt, ăn khi đói. Việc học âm dương không thêm gì mới vào đời sống, mà làm cho những nhịp vốn có trở nên có ý thức, để điều chỉnh khi chúng lệch.',
        ],
      },
      {
        tieuDe: 'Quẻ Di: cái miệng làm hai việc',
        noiDung: [
          'Quẻ 27 Di (頤, "cái hàm, nuôi dưỡng") có hình ䷚: hai hào dương ở trên và dưới như hai hàm, bốn hào âm ở giữa như khoang miệng. Đại Tượng rút ra hai lời khuyên song song: thận ngôn ngữ (lời đi ra) và tiết ẩm thực (đồ ăn đi vào). Một cái miệng, hai chiều ra vào: một ví dụ rất cụ thể của cặp âm dương trong đời thường.',
          'Thoán từ quẻ Di còn nói "quan Di, tự cầu khẩu thực": xem cách một người nuôi dưỡng, và xem họ tự tìm cái ăn cho mình thế nào. Ta nuôi ai, nuôi cái gì, và nuôi bằng cách nào, đều cho biết rất nhiều về ta.',
        ],
      },
      {
        tieuDe: 'Luyện mắt nhìn: ba câu hỏi',
        noiDung: [
          'Một: việc này đang thiên về động (dương) hay tĩnh (âm)? Hai: đang ở đầu, giữa hay cuối chu kỳ (mầm, thịnh, suy)? Ba: muốn cân bằng thì cần thêm lực nào, và thêm bao nhiêu là vừa? Hãy áp dụng thử cho một ngày bình thường: giấc ngủ, bữa ăn, công việc, trò chuyện.',
        ],
      },
    ],
    hieuLam: [
      'Cân bằng không có nghĩa là chia đôi 50–50. Mùa hè dương nhiều, mùa đông âm nhiều, đều là "cân" theo thời.',
      'Không phải mọi chuyện đều nên ép vào khung âm dương. Đó là công cụ quan sát, không phải lời giải cho mọi thứ.',
    ],
    tuNgam: [
      'Tuần này lời nói (ra) và việc tiếp nhận (vào) của bạn có cân không? Bạn nói nhiều hơn hay nghe nhiều hơn?',
      'Một thói quen hằng ngày nào của bạn là "dùng mà không biết", và nếu ý thức về nó thì bạn sẽ chỉnh gì?',
    ],
    hocTiep: [
      { label: 'Quẻ Di (27): nuôi dưỡng', to: '/chu-dich/que/27' },
      { label: 'Ghi Quan sát hôm nay', to: '/observe' },
    ],
  },

  10: {
    nguyenVan: [
      {
        hanzi: '天地交而萬物通也，上下交而其志同也。',
        hanviet: 'Thiên địa giao nhi vạn vật thông dã, thượng hạ giao nhi kỳ chí đồng dã.',
        dich: 'Trời đất giao nhau thì muôn vật thông suốt; trên dưới giao nhau thì chí hướng cùng một lòng.',
        nguon: 'Thoán truyện, quẻ Thái (11)',
        link: '/chu-dich/que/11',
      },
      {
        hanzi: '剛柔相推而生變化。',
        hanviet: 'Cương nhu tương suy nhi sinh biến hóa.',
        dich: 'Cương nhu đẩy nhau mà sinh ra biến hoá.',
        nguon: 'Hệ Từ thượng truyện, chương 2',
        link: '/chu-dich/he-tu#thuong-2',
      },
    ],
    phan: [
      {
        tieuDe: 'Thái và Bĩ: hai quẻ về luồng giao tiếp',
        noiDung: [
          'Quẻ 11 Thái (泰, thông suốt) có quái Khôn (đất) ở trên, Càn (trời) ở dưới. Nghe ngược đời, nhưng ý là: khí trời vốn bốc lên, khí đất vốn lắng xuống, nên khi trời ở dưới đất ở trên thì hai bên gặp nhau, "giao" nhau. Quẻ 12 Bĩ (否, bế tắc) là đảo lại: trời ở trên đất ở dưới, đúng chỗ "bình thường" nhưng mỗi bên đi một hướng, không gặp nhau. Thoán truyện Bĩ: "thượng hạ bất giao nhi thiên hạ vô bang" (trên dưới không giao thì thiên hạ như không có nước).',
          'Đây là bài học rất thực tế cho một tổ chức: cấu trúc "đúng sơ đồ" (lãnh đạo ở trên, nhân viên ở dưới) chưa chắc thông. Cái làm cho việc thông là thông tin và ý chí đi được giữa các tầng. Đội ngũ mà quản lý chịu "xuống" và người làm được "lên" tiếng là đội ngũ Thái.',
        ],
      },
      {
        tieuDe: 'Thái cực rồi sẽ Bĩ',
        noiDung: [
          'Hào 3 quẻ Thái viết: "vô bình bất bí, vô vãng bất phục" (không có chỗ bằng nào mà không dốc, không có đi nào mà không trở lại). Hào trên cùng của Thái là "thành phục vu hoàng" (thành đổ xuống hào). Ngay trong quẻ thông suốt nhất đã có lời cảnh báo nó sẽ hết. Một dự án đang chạy rất êm là lúc nên kiểm tra lại các kênh giao tiếp trước khi chúng tắc.',
        ],
      },
      {
        tieuDe: 'Cương nhu: hai cách hành động',
        noiDung: [
          'Hệ Từ nói biến hoá sinh từ việc cương (cứng) và nhu (mềm) đẩy nhau. Trong quản lý dự án, cương là quy trình, deadline, tiêu chuẩn; nhu là linh hoạt, thương lượng, thích nghi. Thiếu cương thì dự án trôi; thiếu nhu thì dự án gãy. Người dẫn dắt giỏi biết lúc nào siết, lúc nào nới.',
        ],
      },
    ],
    hieuLam: [
      'Thái (泰) của quẻ 11 nghĩa là thông suốt, yên ổn; khác chữ Thái (太, "rất, lớn") trong Thái cực. Âm Hán Việt giống nhau nhưng là hai chữ khác nhau.',
      'Quẻ Bĩ không có nghĩa là "mọi việc thất bại", mà là các bên không giao nhau. Gỡ được chỗ không giao thì hết bĩ.',
    ],
    tuNgam: [
      'Trong nhóm của bạn, thông tin có đi được từ dưới lên không, hay chỉ đi từ trên xuống?',
      'Dự án hiện tại của bạn đang thiếu "cương" hay thiếu "nhu"?',
    ],
    hocTiep: [
      { label: 'Quẻ Thái (11)', to: '/chu-dich/que/11' },
      { label: 'Quẻ Bĩ (12)', to: '/chu-dich/que/12' },
      { label: 'Tình huống thực hành', to: '/cases' },
    ],
  },
  11: {
    nguyenVan: [
      {
        hanzi: '是故易有太極，是生兩儀，兩儀生四象，四象生八卦，八卦定吉凶，吉凶生大業。',
        hanviet: 'Thị cố Dịch hữu thái cực, thị sinh lưỡng nghi, lưỡng nghi sinh tứ tượng, tứ tượng sinh bát quái, bát quái định cát hung, cát hung sinh đại nghiệp.',
        dich: 'Cho nên Dịch có Thái Cực, Thái Cực sinh Lưỡng Nghi, Lưỡng Nghi sinh Tứ Tượng, Tứ Tượng sinh Bát Quái. Bát Quái định cát hung, cát hung sinh ra sự nghiệp lớn.',
        nguon: 'Hệ Từ thượng truyện, chương 11',
        link: '/chu-dich/he-tu#thuong-11',
      },
    ],
    phan: [
      {
        tieuDe: 'Bốn tượng là bốn cặp vạch',
        noiDung: [
          'Chồng thêm một vạch lên mỗi vạch âm, dương, ta có 2 × 2 = 4 hình hai vạch. Theo cách gọi phổ biến từ Thiệu Ung và Chu Hy: Thái dương (hai vạch dương), Thiếu âm (dương dưới, âm trên), Thiếu dương (âm dưới, dương trên), Thái âm (hai vạch âm). "Thái" là già, đã cực; "thiếu" là non, mới sinh. Đọc từ dưới lên: vạch dưới là gốc, vạch trên là cái đang nảy ra.',
          'Bốn tượng thường được ghép với bốn mùa: Thiếu dương là xuân (dương mới lớn), Thái dương là hạ (dương cực), Thiếu âm là thu (âm mới lớn), Thái âm là đông (âm cực). Đây là chu trình của bài 7 và 8 chia nhỏ thành bốn chặng.',
        ],
      },
      {
        tieuDe: 'Một câu, nhiều cách hiểu',
        noiDung: [
          'Câu Hệ Từ này được giải theo ít nhất hai hướng. Khổng Dĩnh Đạt (đời Đường) cho rằng tứ tượng là kim, mộc, thuỷ, hoả, ứng với bốn mùa. Chu Hy (đời Tống) theo phép "gia nhất bội" (gấp đôi dần) của Thiệu Ung: Thái cực chia thành âm dương, mỗi bên lại chia đôi thành bốn, rồi tám. Cách của Chu Hy thành chuẩn mực về sau và là cách khoá học này dùng.',
          'Ngoài ra, câu này vốn nằm trong đoạn nói về phép bói cỏ thi, nên có người hiểu đây là quy trình đếm cỏ để lập quẻ hơn là thuyết vũ trụ sinh thành. Biết có nhiều cách đọc giúp ta không coi một cách giải là duy nhất đúng.',
        ],
      },
    ],
    hieuLam: [
      'Tứ tượng (四象, bốn hình hai vạch) khác Tứ linh hay Tứ tượng thú (Thanh Long, Bạch Hổ, Chu Tước, Huyền Vũ). Hai thứ trùng tên nhưng không cùng hệ.',
      'Thiếu âm có hào dưới là dương, Thiếu dương có hào dưới là âm. Nhiều người nhầm vì nhìn vạch dưới để gọi tên; thực ra gọi tên theo vạch trên, vạch đang nảy ra.',
    ],
    tuNgam: [
      'Việc lớn nhất bạn đang làm đang ở "mùa" nào: xuân (mới nảy), hạ (đang thịnh), thu (bắt đầu thu hoạch, chậm lại) hay đông (nghỉ, tích trữ)?',
      'Bạn có đang hành động như thể việc ấy ở mùa khác với thực tế không?',
    ],
    hocTiep: [
      { label: 'Hệ Từ thượng, chương 11', to: '/chu-dich/he-tu#thuong-11' },
      { label: 'Bát quái: Tiên Thiên và sơ đồ Thái cực sinh Bát quái', to: '/chu-dich/bat-quai' },
    ],
  },

  12: {
    nguyenVan: [
      {
        hanzi: '乾：元亨，利貞。',
        hanviet: 'Càn: Nguyên, hanh, lợi, trinh.',
        dich: 'Càn (Trời): mở đầu lớn lao, hanh thông, thuận lợi, chính bền.',
        nguon: 'Thoán từ quẻ Càn (1)',
        link: '/chu-dich/que/1',
      },
      {
        hanzi: '元者，善之長也；亨者，嘉之會也；利者，義之和也；貞者，事之幹也。',
        hanviet: 'Nguyên giả, thiện chi trưởng dã; hanh giả, gia chi hội dã; lợi giả, nghĩa chi hoà dã; trinh giả, sự chi cán dã.',
        dich: 'Nguyên là đứng đầu các điều thiện; hanh là nơi hội tụ cái đẹp; lợi là sự hài hoà của điều nghĩa; trinh là cái cốt cán của mọi việc.',
        nguon: 'Văn Ngôn truyện, quẻ Càn',
        link: '/chu-dich/que/1#van-ngon',
      },
    ],
    phan: [
      {
        tieuDe: 'Nguyên – Hanh – Lợi – Trinh: bốn đức, bốn chặng',
        noiDung: [
          'Bốn chữ mở đầu Kinh Dịch thường được giải là bốn chặng của mọi quá trình, ứng với bốn mùa: Nguyên là khởi đầu, nảy mầm (xuân); Hanh là thông suốt, lớn mạnh (hạ); Lợi là có kết quả, thu hoạch (thu); Trinh là giữ vững, cất giữ, chuẩn bị cho vòng sau (đông). Chu Hy trong Chu Dịch bản nghĩa đọc theo cách này.',
          'Áp vào một dự án: Nguyên là lúc chọn hướng đi và người cùng làm; Hanh là lúc phát triển nhanh, mọi thứ phải thông; Lợi là lúc bàn giao, đo kết quả, chia phần công bằng ("hoà của nghĩa"); Trinh là lúc củng cố, ghi lại bài học, giữ những gì đúng làm nền cho dự án sau. Nhiều dự án làm tốt ba chặng đầu nhưng bỏ chặng Trinh, nên vòng sau lại bắt đầu từ con số không.',
        ],
      },
      {
        tieuDe: 'Một câu, hai cách đọc',
        noiDung: [
          'Có một cách đọc cổ hơn: "nguyên hanh, lợi trinh" là hai cụm, nghĩa là "rất hanh thông; lợi về việc giữ chính" (hoặc "lợi cho việc bói hỏi"). Nhiều học giả hiện đại cho rằng đây là nghĩa gốc của lời bói, còn bốn đức là cách đọc triết học của Văn Ngôn về sau. Cả hai cách đều đáng biết: một cho thấy nguồn gốc, một cho thấy chiều sâu mà người xưa đã khai thác.',
        ],
      },
    ],
    hieuLam: [
      '"Trinh" (貞) ở đây là chính bền, giữ đúng đạo; không phải "trinh tiết".',
      'Bốn chặng không phải lúc nào cũng đều nhau. Có việc Nguyên rất dài, có việc Hanh rất ngắn.',
    ],
    tuNgam: [
      'Dự án gần nhất của bạn có chặng "Trinh" không? Bạn đã giữ lại được gì cho lần sau?',
      'Ở chặng "Lợi", kết quả có được chia theo đúng đóng góp ("hoà của nghĩa") không?',
    ],
    hocTiep: [
      { label: 'Văn Ngôn quẻ Càn: giảng bốn đức', to: '/chu-dich/que/1#van-ngon' },
      { label: 'Tình huống thực hành', to: '/cases' },
    ],
  },

  13: {
    nguyenVan: [
      {
        hanzi: '天地定位，山澤通氣，雷風相薄，水火不相射，八卦相錯。',
        hanviet: 'Thiên địa định vị, sơn trạch thông khí, lôi phong tương bạc, thuỷ hoả bất tương xạ, bát quái tương thác.',
        dich: 'Trời đất định ngôi, núi và đầm thông khí, sấm và gió xô vào nhau, nước và lửa không bắn phá nhau, tám quái đan xen với nhau.',
        nguon: 'Thuyết Quái truyện, chương 3',
      },
    ],
    phan: [
      {
        tieuDe: 'Vì sao là ba vạch, vì sao là tám?',
        noiDung: [
          'Hai vạch cho bốn tượng; thêm vạch thứ ba thì có 2³ = 8 hình. Truyền thống giải con số ba bằng "tam tài": vạch dưới là đất, vạch giữa là người, vạch trên là trời. Một quái vì thế là một bức tranh nhỏ có đủ trời, người, đất.',
          'Tám quái và tượng tự nhiên của chúng: Càn ☰ trời, Đoài ☱ đầm (hồ), Ly ☲ lửa, Chấn ☳ sấm, Tốn ☴ gió (cũng là cây), Khảm ☵ nước, Cấn ☶ núi, Khôn ☷ đất.',
        ],
      },
      {
        tieuDe: 'Bốn cặp đối nhau',
        noiDung: [
          'Câu Thuyết Quái ở trên xếp tám quái thành bốn cặp, mỗi cặp là hai quái có mọi vạch ngược nhau: trời – đất (Càn ☰ – Khôn ☷), núi – đầm (Cấn ☶ – Đoài ☱), sấm – gió (Chấn ☳ – Tốn ☴), nước – lửa (Khảm ☵ – Ly ☲). Thiệu Ung dựa vào câu này để vẽ vòng Bát quái Tiên Thiên: hai quái mỗi cặp đứng đối diện nhau trên vòng tròn.',
          'Mỗi cặp là một kiểu quan hệ: định vị (mỗi bên một chỗ), thông khí (trao đổi qua lại), tương bạc (va chạm tạo năng lượng), bất tương xạ (đối lập mà không huỷ nhau). Bốn kiểu này dùng được để nhìn các mối quan hệ trong đời sống và công việc.',
        ],
      },
      {
        tieuDe: 'Đếm theo nhị phân',
        noiDung: [
          'Nếu coi dương là 1, âm là 0 và lấy vạch dưới cùng (vạch sinh ra trước) làm chữ số cao nhất, thứ tự Tiên Thiên Càn, Đoài, Ly, Chấn, Tốn, Khảm, Cấn, Khôn chính là 7, 6, 5, 4, 3, 2, 1, 0 (Càn ☰ = 111, Đoài ☱ = 110, Ly ☲ = 101…). Đây là điều khiến Leibniz kinh ngạc năm 1703.',
        ],
      },
    ],
    hieuLam: [
      'Khảm ☵ là nước và có hào dương ở giữa; Ly ☲ là lửa và có hào âm ở giữa. Đừng đoán theo "nước là âm thì phải nhiều vạch âm": quái được gọi theo hào ít nhất, hào chủ.',
      'Tốn ngoài "gió" còn là "cây" (mộc), vì gió và rễ cây đều len lỏi thấm vào.',
    ],
    tuNgam: [
      'Trong nhóm của bạn có cặp nào giống "sấm – gió" (va chạm tạo động lực) và cặp nào giống "nước – lửa" (khác hẳn nhau nhưng không phá nhau)?',
    ],
    hocTiep: [
      { label: 'Bát quái Tiên Thiên & Hậu Thiên', to: '/chu-dich/bat-quai' },
      { label: 'Finger CPU Lab: dựng quẻ bằng nhị phân', to: '/finger-cpu' },
    ],
  },

  14: {
    nguyenVan: [
      {
        hanzi: '天行健，君子以自強不息。',
        hanviet: 'Thiên hành kiện, quân tử dĩ tự cường bất tức.',
        dich: 'Trời vận hành mạnh mẽ, không ngừng nghỉ; người quân tử noi theo đó mà tự rèn luyện không thôi.',
        nguon: 'Đại Tượng, quẻ Càn (1)',
        link: '/chu-dich/que/1',
      },
      {
        hanzi: '地勢坤，君子以厚德載物。',
        hanviet: 'Địa thế Khôn, quân tử dĩ hậu đức tải vật.',
        dich: 'Thế đất là sự mềm mại, bao dung; người quân tử noi theo đó mà tu dưỡng đức dày để chở nâng vạn vật.',
        nguon: 'Đại Tượng, quẻ Khôn (2)',
        link: '/chu-dich/que/2',
      },
      {
        hanzi: '乾，健也。坤，順也。',
        hanviet: 'Càn, kiện dã. Khôn, thuận dã.',
        dich: 'Càn là mạnh mẽ. Khôn là thuận theo.',
        nguon: 'Thuyết Quái truyện, chương 7',
      },
    ],
    phan: [
      {
        tieuDe: 'Bảng tượng của Càn và Khôn (theo Thuyết Quái)',
        noiDung: [
          'Càn ☰: trời, tròn, vua, cha, ngọc, kim loại, lạnh, băng, màu đỏ thẫm, ngựa tốt; trên thân người là đầu; trong nhà là cha. Đức: kiện (mạnh, bền bỉ).',
          'Khôn ☷: đất, mẹ, vải, nồi, keo kiệt (giữ của), cân bằng, bò mẹ có con, xe lớn, văn vẻ, đám đông, cán (tay cầm), đất màu đen; trên thân người là bụng; trong nhà là mẹ. Đức: thuận (theo, đón nhận).',
          'Hai câu Đại Tượng "tự cường bất tức" và "hậu đức tải vật" được Đại học Thanh Hoa (Bắc Kinh) chọn làm hiệu huấn từ năm 1914, và đến nay vẫn là hai câu Kinh Dịch được trích nhiều nhất.',
        ],
      },
      {
        tieuDe: 'Khôn không phải là thụ động',
        noiDung: [
          'Thoán từ Khôn có câu "tiên mê, hậu đắc chủ" (đi trước thì lạc, đi sau thì được chủ): Khôn mạnh nhất khi biết theo một hướng đúng. Văn Ngôn Khôn nói: "Khôn chí nhu nhi động dã cương" (Khôn cực mềm mà khi động thì cứng). Mặt đất chở mọi thứ, nuôi mọi thứ; đó là một loại sức mạnh, chỉ là không ồn ào.',
          'Trong một tổ chức, Càn là tầm nhìn, sáng kiến, người dám khởi xướng; Khôn là năng lực thực thi, nâng đỡ, biến ý tưởng thành việc. Thiếu Càn thì không ai dẫn hướng; thiếu Khôn thì ý tưởng không thành hình.',
        ],
      },
    ],
    hieuLam: [
      'Càn không phải "tốt hơn" Khôn. Hai quẻ đứng đầu Kinh Dịch như hai cửa ngõ: Hệ Từ gọi Càn Khôn là "cửa của Dịch" (Dịch chi môn).',
      'Khôn gắn với mẹ, nhưng không có nghĩa phụ nữ phải thuận theo. Đó là vai trò, ai cũng có lúc cần đóng.',
    ],
    tuNgam: [
      'Bạn mạnh hơn ở vai Càn (khởi xướng) hay vai Khôn (nâng đỡ, hoàn thành)? Vai còn lại bạn luyện bằng cách nào?',
    ],
    hocTiep: [
      { label: 'Quẻ Càn (1) nguyên tác và Văn Ngôn', to: '/chu-dich/que/1' },
      { label: 'Quẻ Khôn (2) nguyên tác và Văn Ngôn', to: '/chu-dich/que/2' },
    ],
  },

  15: {
    nguyenVan: [
      {
        hanzi: '洊雷，震；君子以恐懼修省。',
        hanviet: 'Tiến lôi, Chấn; quân tử dĩ khủng cụ tu tỉnh.',
        dich: 'Sấm dồn dập nối tiếp nhau là quẻ Chấn. Người quân tử noi theo đó mà giữ lòng lo sợ, thận trọng để tu dưỡng và tự xét lại mình.',
        nguon: 'Đại Tượng, quẻ Chấn (51)',
        link: '/chu-dich/que/51',
      },
      {
        hanzi: '隨風，巽；君子以申命行事。',
        hanviet: 'Tuỳ phong, Tốn; quân tử dĩ thân mệnh hành sự.',
        dich: 'Gió nối theo gió là quẻ Tốn. Người quân tử noi theo đó mà nhắc lại mệnh lệnh cho rõ rồi mới thi hành.',
        nguon: 'Đại Tượng, quẻ Tốn (57)',
        link: '/chu-dich/que/57',
      },
      {
        hanzi: '風雷，益；君子以見善則遷，有過則改。',
        hanviet: 'Phong lôi, Ích; quân tử dĩ kiến thiện tắc thiên, hữu quá tắc cải.',
        dich: 'Gió và sấm hợp lại là quẻ Ích; người quân tử thấy điều thiện thì theo ngay, có lỗi thì sửa ngay.',
        nguon: 'Đại Tượng, quẻ Ích (42)',
        link: '/chu-dich/que/42',
      },
    ],
    phan: [
      {
        tieuDe: 'Chấn ☳: một hào dương bật lên từ dưới',
        noiDung: [
          'Chấn có một hào dương ở dưới hai hào âm: năng lượng bị đè rồi bật lên, như sấm đầu xuân. Thuyết Quái: "Chấn, động dã" (Chấn là động); tượng: sấm, rồng, chân, con trai trưởng, đường lớn, tre non, phương đông. Trong Hậu Thiên Bát quái, Chấn đứng ở phương Đông, mùa xuân: "Đế xuất hồ Chấn" (muôn vật khởi ra ở Chấn).',
          'Đại Tượng quẻ Chấn không khuyên "hãy mạnh mẽ như sấm" mà khuyên "khủng cụ tu tỉnh": khi có biến động như sấm, hãy dùng nỗi sợ để tự xét mình. Thoán từ Chấn tả người giữ được bình tĩnh giữa tiếng sấm vang trăm dặm "bất táng chuỷ sưởng" (không đánh rơi muỗng và rượu tế).',
        ],
      },
      {
        tieuDe: 'Tốn ☴: một hào âm len vào từ dưới',
        noiDung: [
          'Tốn có một hào âm ở dưới hai hào dương: cái mềm len lỏi vào nền. Thuyết Quái: "Tốn, nhập dã" (Tốn là thấm vào); tượng: gió, cây, đùi, con gái trưởng, dây thừng, thợ mộc, người buôn bán được lời gấp ba, phương đông nam. Gió không phá cửa mà len qua khe; ảnh hưởng của Tốn đến từ sự bền bỉ và lặp lại.',
          '"Thân mệnh hành sự" là bài học quản lý rất thực tế: một chỉ thị cần được nhắc lại, giải thích đến khi mọi người thấm, như gió thổi lớp này đến lớp khác, rồi mới yêu cầu làm.',
        ],
      },
      {
        tieuDe: 'Khi sấm và gió gặp nhau',
        noiDung: [
          'Gió trên sấm dưới là quẻ 42 Ích (tăng thêm). Đại Tượng rút ra câu nổi tiếng: thấy điều tốt thì theo nhanh như gió, có lỗi thì sửa mạnh như sấm. Sấm trên gió dưới là quẻ 32 Hằng (bền lâu). Cùng hai quái, đảo vị trí là ra hai bài học khác nhau: đây là ví dụ đầu tiên cho thấy vì sao vị trí trên dưới quan trọng.',
        ],
      },
    ],
    hieuLam: [
      'Chấn và Tốn là cặp đối (mọi vạch ngược nhau), không phải hai quái "giống nhau vì cùng có tính động".',
      'Trong gia đình quái, quái "trưởng" có hào chủ ở dưới cùng, không phải ở trên cùng.',
    ],
    tuNgam: [
      'Lần gần nhất bạn gặp một "tiếng sấm" (tin xấu bất ngờ), bạn đã phản ứng hay đã tự xét lại?',
      'Có điều gì bạn đã nói một lần rồi trách người khác không làm theo? Có cần "thân mệnh" không?',
    ],
    hocTiep: [
      { label: 'Quẻ Chấn (51)', to: '/chu-dich/que/51' },
      { label: 'Quẻ Tốn (57)', to: '/chu-dich/que/57' },
      { label: 'Quẻ Ích (42) và Hằng (32)', to: '/chu-dich/que/42' },
    ],
  },

  16: {
    nguyenVan: [
      {
        hanzi: '習坎，重險也。水流而不盈，行險而不失其信。',
        hanviet: 'Tập Khảm, trùng hiểm dã. Thuỷ lưu nhi bất doanh, hành hiểm nhi bất thất kỳ tín.',
        dich: 'Tập Khảm là hiểm chồng lên hiểm. Nước chảy mà không đầy tràn, đi qua hiểm mà không mất lòng tin.',
        nguon: 'Thoán truyện, quẻ Khảm (29)',
        link: '/chu-dich/que/29',
      },
      {
        hanzi: '明兩作離，大人以繼明照于四方。',
        hanviet: 'Minh lưỡng tác Ly, đại nhân dĩ kế minh chiếu vu tứ phương.',
        dich: 'Ánh sáng nối tiếp ánh sáng tạo thành Ly; bậc đại nhân noi theo đó mà nối tiếp ánh sáng của mình chiếu khắp bốn phương.',
        nguon: 'Đại Tượng, quẻ Ly (30)',
        link: '/chu-dich/que/30',
      },
    ],
    phan: [
      {
        tieuDe: 'Khảm ☵: dương bị kẹp giữa hai âm',
        noiDung: [
          'Khảm có một hào dương ở giữa hai hào âm: cái cứng bị vây giữa chỗ hiểm, như dòng nước chảy giữa hai vách. Thuyết Quái: "Khảm, hãm dã" (Khảm là sa vào); tượng: nước, mương rãnh, ẩn náu, cung và bánh xe, tai, máu, con trai giữa, kẻ trộm, phương bắc.',
          'Điều Thoán truyện khen ở nước không phải sức mạnh mà là "bất thất kỳ tín": nước chảy qua mọi khe hiểm mà không đổi bản chất, luôn tìm chỗ thấp mà đi, không bao giờ ngừng. Cái "tín" này chính là hào dương ở giữa: lõi cứng, trung thực, giữa vòng vây.',
        ],
      },
      {
        tieuDe: 'Ly ☲: âm nương giữa hai dương',
        noiDung: [
          'Ly có một hào âm ở giữa hai hào dương: bên ngoài sáng, bên trong rỗng, như ngọn lửa. Thuyết Quái: "Ly, lệ dã" (Ly là bám vào); tượng: lửa, mặt trời, chớp, mắt, con gái giữa, áo giáp, mai rùa, phương nam. Lửa không tự cháy được, phải bám vào vật; ánh sáng của Ly vì thế luôn cần một chỗ dựa đúng.',
          'Thoán từ Ly khuyên "súc tẫn ngưu, cát" (nuôi bò cái thì tốt): sự sáng suốt cần đi cùng sự nhu thuận, khiêm tốn, như hào âm ở giữa.',
        ],
      },
      {
        tieuDe: 'Ký Tế và Vị Tế: hai quẻ kết thúc sách',
        noiDung: [
          'Nước trên lửa là quẻ 63 Ký Tế (đã xong): nước và lửa mỗi thứ phát huy đúng chỗ, như nồi nước trên bếp. Đại Tượng vẫn khuyên "tư hoạn nhi dự phòng chi": đã xong thì phải nghĩ trước hoạ để phòng. Lửa trên nước là quẻ 64 Vị Tế (chưa xong), quẻ cuối cùng của Kinh Dịch. Sách kết thúc bằng "chưa xong", vì sự biến hoá không bao giờ kết thúc.',
        ],
      },
    ],
    hieuLam: [
      'Khảm là "hiểm", nhưng quẻ Khảm không chỉ có nghĩa xấu: Thoán truyện kết bằng "Khảm chi thời dụng đại hĩ tai" (cái dùng đúng lúc của hiểm thật lớn), vì vua chúa dựa vào hiểm trở để giữ nước.',
      'Ly vừa là "lìa" vừa là "bám" (麗). Trong Kinh Dịch nghĩa chính là bám vào, nương vào.',
    ],
    tuNgam: [
      'Bạn đang ở trong một tình huống "Khảm" (khó khăn chồng khó khăn) không? Cái "tín", cái lõi không đổi của bạn ở đó là gì?',
      'Ánh sáng (hiểu biết, ảnh hưởng) của bạn đang "bám" vào đâu? Chỗ bám đó có vững không?',
    ],
    hocTiep: [
      { label: 'Quẻ Khảm (29)', to: '/chu-dich/que/29' },
      { label: 'Quẻ Ly (30)', to: '/chu-dich/que/30' },
      { label: 'Quẻ Vị Tế (64): kết thúc mở', to: '/chu-dich/que/64' },
    ],
  },

  17: {
    nguyenVan: [
      {
        hanzi: '艮，止也。時止則止，時行則行，動靜不失其時，其道光明。',
        hanviet: 'Cấn, chỉ dã. Thời chỉ tắc chỉ, thời hành tắc hành, động tĩnh bất thất kỳ thời, kỳ đạo quang minh.',
        dich: 'Cấn là dừng. Lúc nên dừng thì dừng, lúc nên đi thì đi, động hay tĩnh đều không sai thời, đạo ấy sáng tỏ.',
        nguon: 'Thoán truyện, quẻ Cấn (52)',
        link: '/chu-dich/que/52',
      },
      {
        hanzi: '麗澤，兌；君子以朋友講習。',
        hanviet: 'Lệ trạch, Đoài; quân tử dĩ bằng hữu giảng tập.',
        dich: 'Hai đầm nước nối liền nhau là quẻ Đoài; người quân tử noi theo đó mà cùng bạn bè giảng luận, ôn tập.',
        nguon: 'Đại Tượng, quẻ Đoài (58)',
        link: '/chu-dich/que/58',
      },
    ],
    phan: [
      {
        tieuDe: 'Cấn ☶: dương chặn ở trên cùng',
        noiDung: [
          'Cấn có một hào dương nằm trên hai hào âm, như đỉnh núi chặn lại. Thuyết Quái: "Cấn, chỉ dã" (Cấn là dừng); tượng: núi, đường nhỏ, đá nhỏ, cổng, quả và hạt, người gác cửa, ngón tay, chó, con trai út, phương đông bắc. Trong Hậu Thiên, Cấn là nơi "vạn vật chi sở thành chung nhi sở thành thuỷ" (nơi muôn vật kết thúc và cũng là nơi bắt đầu).',
          'Thoán truyện nói rõ: dừng không phải là đứng im mãi, mà là "thời chỉ tắc chỉ, thời hành tắc hành". Đại Tượng Cấn: "quân tử dĩ tư bất xuất kỳ vị" (nghĩ không vượt khỏi phạm vi trách nhiệm của mình). Biết dừng đúng lúc, đúng chỗ là một năng lực khó hơn biết tiến.',
        ],
      },
      {
        tieuDe: 'Đoài ☱: âm vui vẻ ở trên cùng',
        noiDung: [
          'Đoài có một hào âm trên hai hào dương: mặt nước phẳng lặng trên nền vững, cũng là cái miệng mở ra cười. Thuyết Quái: "Đoài, duyệt dã" (Đoài là vui, chữ 說 đọc là "duyệt"); tượng: đầm, miệng, lưỡi, con gái út, thầy cúng (người dùng lời), dê, phương tây. Niềm vui của Đoài đến từ trao đổi: hai đầm nối nhau thì nước qua lại, bạn bè học cùng nhau thì hiểu biết qua lại.',
        ],
      },
      {
        tieuDe: 'Núi và đầm: Hàm và Tổn',
        noiDung: [
          'Đầm trên núi là quẻ 31 Hàm (cảm ứng): "quân tử dĩ hư thụ nhân" (giữ lòng trống để đón nhận người khác), như đỉnh núi lõm xuống mới chứa được nước. Núi trên đầm là quẻ 41 Tổn (bớt đi): "quân tử dĩ trừng phẫn trất dục" (kiềm cơn giận, chặn lòng ham muốn). Một bên dạy mở lòng, một bên dạy bớt đi: cả hai đều là cách "dừng" của Cấn kết hợp với cái "vui" của Đoài.',
        ],
      },
    ],
    hieuLam: [
      '"Cấn" (dừng) không phải "lười". Thoán truyện đặt dừng và đi ngang nhau: cái quý là đúng thời.',
      'Niềm vui của Đoài không phải hưởng lạc. Hào 3 quẻ Đoài "lai đoài, hung" (cố tìm vui đến thì xấu) cảnh báo niềm vui do chạy theo.',
    ],
    tuNgam: [
      'Việc nào bạn nên "dừng" ngay bây giờ nhưng vẫn đang tiếp tục vì ngại bỏ dở?',
      'Lần gần nhất bạn "giảng tập" (học cùng bạn bè, trao đổi đến nơi đến chốn) là khi nào?',
    ],
    hocTiep: [
      { label: 'Quẻ Cấn (52)', to: '/chu-dich/que/52' },
      { label: 'Quẻ Đoài (58)', to: '/chu-dich/que/58' },
      { label: 'Quẻ Hàm (31) và Tổn (41)', to: '/chu-dich/que/31' },
    ],
  },

  18: {
    nguyenVan: [
      {
        hanzi: '八卦成列，象在其中矣；因而重之，爻在其中矣；剛柔相推，變在其中矣。',
        hanviet: 'Bát quái thành liệt, tượng tại kỳ trung hĩ; nhân nhi trùng chi, hào tại kỳ trung hĩ; cương nhu tương suy, biến tại kỳ trung hĩ.',
        dich: 'Tám quái bày thành hàng, hình tượng đã ở trong đó; chồng lên nhau, hào đã ở trong đó; cương nhu đẩy nhau, biến đã ở trong đó.',
        nguon: 'Hệ Từ hạ truyện, chương 1',
        link: '/chu-dich/he-tu#ha-1',
      },
    ],
    phan: [
      {
        tieuDe: 'Ai chồng 8 quái thành 64 quẻ?',
        noiDung: [
          'Hệ Từ chỉ nói "nhân nhi trùng chi" (chồng lên), không nói ai làm. Khổng Dĩnh Đạt trong Chu Dịch chính nghĩa ghi lại bốn thuyết: Vương Bật cho là Phục Hy tự chồng; Trịnh Huyền cho là Thần Nông; Tôn Thịnh cho là vua Vũ nhà Hạ; Tư Mã Thiên cho là Văn Vương (Sử ký, Chu bản kỷ: khi bị giam ở Dũ Lý, "ích Dịch chi bát quái vi lục thập tứ quái"). Thuyết Văn Vương phổ biến nhất ở Việt Nam, nhưng đó chỉ là một trong bốn.',
          'Khảo cổ hiện đại cho thấy các nhóm sáu con số khắc trên giáp cốt và đồ đồng thời Thương – Chu (gọi là "số tự quái") có trước các vạch liền đứt. Tức là quẻ sáu hào có thể xuất hiện trực tiếp từ việc ghi kết quả bói, chứ không nhất thiết từ việc chồng hai quái.',
        ],
      },
      {
        tieuDe: 'Thứ tự 64 quẻ đi theo từng cặp',
        noiDung: [
          'Thứ tự Văn Vương (thứ tự trong sách) xếp quẻ thành 32 cặp. Trong 28 cặp, quẻ sau là quẻ trước lật ngược (như Truân 3 lật thành Mông 4). Bốn cặp còn lại là quẻ đối xứng, lật không đổi, nên được ghép với quẻ có mọi hào ngược lại: Càn – Khôn, Di – Đại Quá, Khảm – Ly, Trung Phu – Tiểu Quá. Hãy nhìn bảng 64 quẻ để tự kiểm tra: mỗi cặp là hai mặt của một tình huống.',
          'Tự Quái truyện còn giải thích vì sao quẻ này tiếp quẻ kia, ví dụ: "Có trời đất rồi muôn vật sinh ra. Đầy khoảng trời đất chỉ có muôn vật, nên tiếp bằng Truân; Truân là đầy, là lúc vật mới sinh."',
        ],
      },
    ],
    hieuLam: [
      '64 quẻ không phải 64 "câu trả lời". Mỗi quẻ có sáu hào, nên có 384 tình huống con, chưa kể các quẻ biến.',
      'Thứ tự Văn Vương và thứ tự Phục Hy (Tiên Thiên, nhị phân) là hai thứ tự khác nhau; đừng lẫn số thứ tự quẻ với giá trị nhị phân.',
    ],
    tuNgam: [
      'Một tình huống của bạn khi "lật ngược" (nhìn từ phía người kia) thì thành tình huống gì?',
    ],
    hocTiep: [
      { label: 'Tự Quái: vì sao quẻ này tiếp quẻ kia', to: '/chu-dich' },
      { label: 'Bảng 64 quẻ', to: '/que' },
    ],
  },

  19: {
    nguyenVan: [
      {
        hanzi: '六爻之動，三極之道也。',
        hanviet: 'Lục hào chi động, tam cực chi đạo dã.',
        dich: 'Sáu hào chuyển động là đạo của ba cực (trời, đất, người).',
        nguon: 'Hệ Từ thượng truyện, chương 2',
        link: '/chu-dich/he-tu#thuong-2',
      },
    ],
    phan: [
      {
        tieuDe: 'Nội quái và ngoại quái',
        noiDung: [
          'Quái dưới (hào 1–3) còn gọi là nội quái, quái trên (hào 4–6) là ngoại quái. Nội là bên trong: bản thân, nội bộ, việc gần, việc đã có. Ngoại là bên ngoài: hoàn cảnh, người khác, việc xa, việc sắp tới. Đọc một quẻ thường bắt đầu bằng câu hỏi: bên trong ta đang thế nào (nội quái), bên ngoài đang thế nào (ngoại quái), hai bên gặp nhau ra sao?',
          'Người xưa còn gọi nội quái là "trinh" (貞), ngoại quái là "hối" (悔). Kinh Thư thiên Hồng Phạm có câu "viết trinh, viết hối"; Tả truyện (Hy công năm 15) chép quẻ Cổ ䷑ là "trinh phong, hối sơn": quái trong là gió (Tốn), quái ngoài là núi (Cấn).',
        ],
      },
      {
        tieuDe: 'Ví dụ: quẻ Tỉnh (48) cái giếng',
        noiDung: [
          'Quẻ Tỉnh ䷯: ngoại quái Khảm (nước), nội quái Tốn (gỗ, cũng là "thấm vào"). Đại Tượng: "Mộc thượng hữu thuỷ, Tỉnh" (trên gỗ có nước là cái giếng): gàu gỗ thả xuống rồi kéo nước lên. Từ hai quái, người xưa dựng ra một hình ảnh cụ thể, rồi từ hình ảnh rút ra bài học: giếng không dời được nhưng nuôi cả làng, ai đến cũng múc được.',
        ],
      },
      {
        tieuDe: 'Hỗ quái: quái ẩn bên trong',
        noiDung: [
          'Ngoài hai quái trên dưới, lấy hào 2–3–4 làm một quái và hào 3–4–5 làm một quái, ta có hai "hỗ quái" (quái đan xen). Ghép lại thành "quẻ hỗ", cho thấy diễn biến bên trong, phần chưa lộ ra. Ví dụ quẻ Tỉnh có hỗ quái Đoài (hào 2–4) và Ly (hào 3–5), quẻ hỗ là Hoả Trạch Khuể (38). Không phải nhà chú giải nào cũng dùng hỗ quái, nhưng đây là công cụ quen thuộc ở dòng Tượng số.',
        ],
      },
    ],
    hieuLam: [
      'Hào được đếm từ dưới lên, giống cây mọc từ gốc. Hào 1 ở dưới cùng, hào 6 ở trên cùng.',
      'Tên quẻ đọc quái trên trước (Thuỷ Phong Tỉnh: Thuỷ trên, Phong dưới), nhưng khi vẽ thì vẽ từ dưới lên.',
    ],
    tuNgam: [
      'Trong vấn đề bạn đang gặp, phần "nội" (do mình) và phần "ngoại" (do hoàn cảnh) là gì? Bạn có đang đổ hết cho một bên không?',
    ],
    hocTiep: [
      { label: 'Cách đọc một quẻ: vị trí, ứng, hỗ quái', to: '/chu-dich/cach-doc' },
      { label: 'Quẻ Tỉnh (48)', to: '/chu-dich/que/48' },
    ],
  },

  20: {
    nguyenVan: [
      {
        hanzi: '雲雷，屯；君子以經綸。',
        hanviet: 'Vân lôi, Truân; quân tử dĩ kinh luân.',
        dich: 'Mây và sấm (chưa thành mưa) là quẻ Truân; người quân tử noi theo đó mà sắp xếp, tổ chức như gỡ mối tơ rối.',
        nguon: 'Đại Tượng, quẻ Truân (3)',
        link: '/chu-dich/que/3',
      },
      {
        hanzi: '山下出泉，蒙；君子以果行育德。',
        hanviet: 'Sơn hạ xuất tuyền, Mông; quân tử dĩ quả hành dục đức.',
        dich: 'Suối nước vừa chảy ra từ chân núi là quẻ Mông; người quân tử noi theo đó mà quả quyết trong hành động để bồi dưỡng đức.',
        nguon: 'Đại Tượng, quẻ Mông (4)',
        link: '/chu-dich/que/4',
      },
    ],
    phan: [
      {
        tieuDe: 'Công thức tên quẻ',
        noiDung: [
          'Tên đầy đủ của một quẻ trong tiếng Việt gồm ba phần: tượng quái trên + tượng quái dưới + tên quẻ. Ví dụ Thuỷ Lôi Truân: Thuỷ (Khảm) ở trên, Lôi (Chấn) ở dưới, tên quẻ là Truân. Tám tượng dùng trong tên: Thiên (Càn), Địa (Khôn), Lôi (Chấn), Phong (Tốn), Thuỷ (Khảm), Hoả (Ly), Sơn (Cấn), Trạch (Đoài).',
          'Tám quẻ có hai quái giống nhau gọi là "bát thuần": Thuần Càn, Thuần Khôn, Thuần Chấn (Chấn vi Lôi), Thuần Tốn, Thuần Khảm, Thuần Ly, Thuần Cấn, Thuần Đoài. Riêng phần tên quẻ (Truân, Mông, Nhu…) là chữ có sẵn trong kinh văn, không suy ra được từ hai quái; phải học thuộc.',
        ],
      },
      {
        tieuDe: 'Đại Tượng nói tên theo cùng một khuôn',
        noiDung: [
          'Câu Đại Tượng nào cũng mở đầu bằng hình ảnh hai quái rồi mới đến tên quẻ: "Vân lôi, Truân" (mây sấm là Truân), "Sơn hạ xuất tuyền, Mông" (dưới núi ra suối là Mông), "Vân thướng ư thiên, Nhu" (mây lên trời là Nhu). Lưu ý Khảm có lúc là mây, có lúc là suối, có lúc là mưa: cùng là nước nhưng tuỳ vị trí mà hiện ra khác nhau.',
          'Vế sau luôn là "quân tử dĩ…" (người quân tử noi theo đó mà…): từ hình ảnh tự nhiên rút ra một hành động. 64 câu Đại Tượng vì thế giống 64 lời khuyên ngắn, rất đáng chép lại.',
        ],
      },
      {
        tieuDe: 'Mẹo nhớ',
        noiDung: [
          'Tập "đọc ngược" một tên quẻ thành hình ảnh: Hoả Thiên Đại Hữu (lửa trên trời, mặt trời chiếu khắp: có được nhiều), Địa Sơn Khiêm (núi ẩn dưới đất: cao mà khiêm), Phong Hoả Gia Nhân (lửa trong bếp, gió từ bếp lan ra: gia đình). Khi tên quẻ thành một bức tranh, bạn sẽ nhớ nó lâu hơn.',
        ],
      },
    ],
    hieuLam: [
      'Thứ tự trong tên luôn là trên trước, dưới sau. "Địa Thiên Thái" là đất trên trời dưới, không phải ngược lại.',
      'Không có quy tắc nào suy tên quẻ (Truân, Mông…) từ hai quái. Phần này phải học như học từ vựng.',
    ],
    tuNgam: [
      'Thử chọn một quẻ bất kỳ trong bảng 64 quẻ, đọc tên, vẽ hình ảnh hai quái trong đầu, rồi đoán ý trước khi đọc lời giải.',
    ],
    hocTiep: [
      { label: 'Bảng 64 quẻ', to: '/que' },
      { label: 'Quẻ Truân (3) và Mông (4)', to: '/chu-dich/que/3' },
      { label: 'Gieo quẻ và đọc tên quẻ', to: '/casting' },
    ],
  },

}
