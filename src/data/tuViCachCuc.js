// Cách cục Tử Vi — dò các cách phổ biến quanh cung Mệnh. Điều kiện viết theo cách hiểu thông dụng; sách khác nhau có thể đặt điều kiện chặt hơn.
import { CHI, doSang } from './tuVi.js'

const m12 = (n) => ((n % 12) + 12) % 12

export function timCachCuc(ls) {
  const C = ls.cung, M = ls.menh
  const viTri = (sao) => C.findIndex((c) => c.chinh.includes(sao) || c.phu.includes(sao))
  const viTriHoa = (h) => C.findIndex((c) => Object.values(c.hoa).includes(h))
  const tp = [M, m12(M + 4), m12(M + 8), m12(M + 6)] // tam phương tứ chính của Mệnh
  const giap = [m12(M - 1), m12(M + 1)]
  const o = (sao, z) => C[z].chinh.includes(sao) || C[z].phu.includes(sao)
  const oMenh = (sao) => o(sao, M)
  const hoi = (sao) => tp.includes(viTri(sao))
  const sang = (sao) => ['M', 'V', 'Đ'].includes(doSang(sao, viTri(sao)))
  const ham = (sao) => doSang(sao, viTri(sao)) === 'H'
  const noi = (sao) => `${sao} ở ${CHI[viTri(sao)]} (${C[viTri(sao)].ten})`
  const menhChi = CHI[M]
  const vcd = C[M].chinh.length === 0
  const kq = []
  const them = (ten, loai, ly, y) => kq.push({ ten, loai, ly, y })

  // — Bộ chính tinh —
  if (oMenh('Tử Vi') && oMenh('Thiên Phủ'))
    them('Tử Phủ đồng cung', 'tốt', `Tử Vi và Thiên Phủ cùng ở Mệnh (${menhChi}).`, 'Đế tinh và kho tinh cùng thủ Mệnh: người trầm ổn, có uy, đời sống vững vàng, dễ được hưởng phúc lộc. Cần thêm Tả Hữu, Xương Khúc để thành cách lớn.')
  if (['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng'].every(hoi))
    them('Tử Phủ Vũ Tướng', 'tốt', 'Tử Vi, Thiên Phủ, Vũ Khúc, Thiên Tướng đều nằm trong tam phương tứ chính của Mệnh.', 'Bộ sao của người có tổ chức, quản lý, giữ gìn: hợp làm việc trong cơ quan, doanh nghiệp lớn, giữ chức vụ; đời sống ổn định.')
  if (['Thất Sát', 'Phá Quân', 'Tham Lang'].some(oMenh))
    them('Sát Phá Tham', 'trung', `Mệnh có ${['Thất Sát', 'Phá Quân', 'Tham Lang'].filter(oMenh).join(', ')}; ba sao này luôn hội nhau trong tam hợp.`, 'Cách của người năng động, dám thay đổi, thích mạo hiểm; đời nhiều biến động, thành bại rõ ràng. Sáng sủa và có cát tinh thì làm nên việc lớn, nhất là võ nghiệp, kinh doanh; hãm và gặp sát tinh thì nhiều sóng gió.')
  if (['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'].every(hoi))
    them('Cơ Nguyệt Đồng Lương', 'trung', 'Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương đều hội về Mệnh.', '“Cơ Nguyệt Đồng Lương tác lại nhân”: hợp làm công chức, nhân viên, chuyên môn, nghiên cứu; tính ôn hoà, cẩn thận, ít mạo hiểm; đời bình ổn hơn là đột phát.')
  if (oMenh('Cự Môn') && oMenh('Thái Dương'))
    them('Cự Nhật đồng cung', ham('Thái Dương') ? 'trung' : 'tốt', `Cự Môn và Thái Dương cùng ở Mệnh (${menhChi}).`, 'Ăn nói có sức thuyết phục, có danh tiếng nhờ lời nói; hợp ngoại giao, luật, giảng dạy, truyền thông. Ở Dần tốt hơn ở Thân.')
  if (oMenh('Tham Lang') && oMenh('Vũ Khúc'))
    them('Tham Vũ đồng hành', 'trung', `Tham Lang và Vũ Khúc cùng ở Mệnh (${menhChi}).`, '“Tham Vũ đồng hành, tiên bần hậu phú”: tuổi trẻ vất vả, khoảng sau 30 tuổi mới phát; giỏi kinh doanh, tích luỹ.')
  if (oMenh('Thiên Cơ') && oMenh('Thiên Lương'))
    them('Cơ Lương gia hội', 'tốt', `Thiên Cơ và Thiên Lương cùng ở Mệnh (${menhChi}).`, 'Thông minh, mưu lược, ăn nói giỏi, “thiện đàm binh”; hợp tham mưu, kế hoạch, tư vấn. Có thể thiên về triết lý, tôn giáo.')
  if (oMenh('Thiên Đồng') && oMenh('Thái Âm') && M === 0)
    them('Thuỷ trừng quế ngạc', 'tốt', 'Thiên Đồng và Thái Âm cùng ở Mệnh tại Tý.', 'Trăng in đáy nước trong: người thanh tú, hiền hoà, có văn tài, đời êm đềm, được hưởng.')
  if (oMenh('Liêm Trinh') && oMenh('Thiên Tướng') && oMenh('Kình Dương'))
    them('Hình tù giáp ấn', 'xấu', `Liêm Trinh, Thiên Tướng và Kình Dương cùng ở Mệnh (${menhChi}).`, 'Ấn tinh bị hình tinh kẹp: dễ vướng kiện tụng, thị phi pháp lý, tai nạn; nên giữ mình ngay thẳng, tránh việc mờ ám.')

  // — Sao đặc biệt ở vị trí đặc biệt —
  if (oMenh('Thất Sát') && [0, 6, 2, 8].includes(M))
    them([2, 8].includes(M) ? 'Thất Sát triều đẩu' : 'Thất Sát ngưỡng đẩu', 'tốt', `Thất Sát thủ Mệnh tại ${menhChi}, hướng về Tử Vi.`, 'Tướng tinh chầu về đế tinh: chí lớn, quyết đoán, chịu khó, có thể lập nghiệp, giữ quyền.')
  if (oMenh('Cự Môn') && [0, 6].includes(M))
    them('Thạch trung ẩn ngọc', 'tốt', `Cự Môn thủ Mệnh tại ${menhChi}.`, 'Ngọc ẩn trong đá: tài năng không lộ sớm, phải trải qua khó khăn mới thành; gặp Hoá Lộc, Quyền, Khoa thì càng quý.')
  if (oMenh('Thái Dương') && M === 3)
    them('Nhật xuất phù tang', 'tốt', 'Thái Dương thủ Mệnh tại Mão.', 'Mặt trời mọc: khởi đầu sáng sủa, có chí tiến thủ, danh tiếng lên dần.')
  if (oMenh('Thái Dương') && M === 6)
    them('Nhật lệ trung thiên', 'tốt', 'Thái Dương thủ Mệnh tại Ngọ.', 'Mặt trời giữa trưa: rực rỡ, có danh vọng, quyền thế; cũng dễ quá cương, cần giữ khiêm tốn.')
  if (oMenh('Thái Âm') && M === 11)
    them('Nguyệt lãng thiên môn', 'tốt', 'Thái Âm thủ Mệnh tại Hợi.', 'Trăng sáng cửa trời: thanh cao, giàu tình cảm, có của cải, được hưởng phúc.')
  if (vcd && M === 7 && viTri('Thái Dương') === 3 && viTri('Thái Âm') === 11)
    them('Minh châu xuất hải', 'tốt', 'Mệnh vô chính diệu ở Mùi, Thái Dương ở Mão và Thái Âm ở Hợi cùng chiếu về.', 'Ngọc sáng ra biển: tuy Mệnh không có chính tinh nhưng được Nhật Nguyệt sáng chiếu, công danh hiển đạt.')
  if (oMenh('Kình Dương') && M === 6)
    them('Mã đầu đới kiếm', 'trung', 'Kình Dương thủ Mệnh tại Ngọ.', 'Đầu ngựa đeo gươm: có uy dũng, hợp võ nghiệp, biên cương; nhưng đời nhiều xung đột, dễ thương tích.')
  if (hoi('Thái Dương') && hoi('Thái Âm')) {
    if (sang('Thái Dương') && sang('Thái Âm'))
      them('Nhật Nguyệt tịnh minh', 'tốt', `${noi('Thái Dương')} và ${noi('Thái Âm')} đều sáng, cùng hội về Mệnh.`, 'Mặt trời, mặt trăng cùng sáng: thông minh, có danh, được cha mẹ hoặc người trên giúp đỡ, công danh hanh thông.')
    else if (ham('Thái Dương') && ham('Thái Âm'))
      them('Nhật Nguyệt phản bối', 'xấu', `${noi('Thái Dương')} và ${noi('Thái Âm')} đều hãm, cùng hội về Mệnh.`, 'Nhật Nguyệt quay lưng: vất vả, ít được nhờ cha mẹ, phải tự lập; gặp Hoá Lộc, Quyền, Khoa thì lại thành “phản bối mà phát”.')
  }

  // — Cát tinh —
  if (oMenh('Tử Vi') && hoi('Tả Phù') && hoi('Hữu Bật'))
    them('Quân thần khánh hội', 'tốt', 'Tử Vi thủ Mệnh, Tả Phù và Hữu Bật hội về.', 'Vua có bề tôi giúp: có uy, được nhiều người ủng hộ, làm việc lớn có người phò trợ.')
  if (oMenh('Tả Phù') && oMenh('Hữu Bật'))
    them('Tả Hữu đồng cung', 'tốt', `Tả Phù và Hữu Bật cùng ở Mệnh (${menhChi}).`, 'Được người giúp đỡ nhiều, có bạn bè, cộng sự tốt; tính rộng rãi.')
  else if (giap.every((z) => o('Tả Phù', z) || o('Hữu Bật', z)) && !oMenh('Tả Phù') && !oMenh('Hữu Bật'))
    them('Tả Hữu giáp Mệnh', 'tốt', 'Tả Phù và Hữu Bật ở hai cung kẹp hai bên Mệnh.', 'Hai bên có người nâng đỡ, đi đâu cũng có quý nhân.')
  if (oMenh('Văn Xương') && oMenh('Văn Khúc'))
    them('Xương Khúc đồng cung', 'tốt', `Văn Xương và Văn Khúc cùng ở Mệnh (${menhChi}).`, 'Học giỏi, văn hay, có tài nghệ; lợi thi cử, giấy tờ.')
  else if (giap.every((z) => o('Văn Xương', z) || o('Văn Khúc', z)))
    them('Xương Khúc giáp Mệnh', 'tốt', 'Văn Xương và Văn Khúc ở hai cung kẹp Mệnh.', 'Có môi trường học hành tốt, được tiếng về văn học, thi cử.')
  if (hoi('Thiên Khôi') && hoi('Thiên Việt'))
    them(oMenh('Thiên Khôi') || oMenh('Thiên Việt') ? 'Toạ quý hướng quý' : 'Khôi Việt chiếu Mệnh', 'tốt', `${noi('Thiên Khôi')}, ${noi('Thiên Việt')}, cùng hội về Mệnh.`, 'Thiên Ất quý nhân: hay gặp người có địa vị giúp đỡ, lợi thi cử, thăng tiến, gặp nạn có người cứu.')
  {
    const loc = viTri('Lộc Tồn'), hl = viTriHoa('Hoá Lộc'), ma = viTri('Thiên Mã')
    if (tp.includes(ma) && (ma === loc || ma === hl))
      them('Lộc Mã giao trì', 'tốt', `Thiên Mã cùng cung với ${ma === loc ? 'Lộc Tồn' : 'Hoá Lộc'} ở ${CHI[ma]} (${C[ma].ten}), hội về Mệnh.`, 'Lộc gặp ngựa: đi xa, buôn bán, xuất ngoại mà được lợi; càng năng động càng có tiền.')
    if (tp.includes(loc) && tp.includes(hl))
      them('Song Lộc', 'tốt', `Lộc Tồn ở ${CHI[loc]} và Hoá Lộc ở ${CHI[hl]} cùng hội về Mệnh.`, 'Hai sao lộc cùng chiếu: tài lộc dồi dào, có nhiều nguồn thu.')
  }
  if (['Hoá Lộc', 'Hoá Quyền', 'Hoá Khoa'].every((h) => tp.includes(viTriHoa(h))))
    them('Tam hoá liên châu (Khoa Quyền Lộc hội)', 'tốt', 'Hoá Lộc, Hoá Quyền, Hoá Khoa đều nằm trong tam phương tứ chính của Mệnh.', 'Có tiền, có quyền, có danh cùng lúc: một trong những cách quý nhất, công danh tài lộc thuận lợi.')

  // — Sát tinh —
  {
    const tham = viTri('Tham Lang')
    if (tp.includes(tham) && (o('Hoả Tinh', tham) || o('Linh Tinh', tham)))
      them(o('Hoả Tinh', tham) ? 'Hoả Tham' : 'Linh Tham', 'tốt', `Tham Lang cùng ${o('Hoả Tinh', tham) ? 'Hoả Tinh' : 'Linh Tinh'} ở ${CHI[tham]} (${C[tham].ten}), hội về Mệnh.`, 'Phát nhanh, phát bất ngờ về tiền bạc hay địa vị, nhất là trong võ nghiệp, kinh doanh; nhưng cũng dễ mất nhanh nếu không biết giữ.')
  }
  if (oMenh('Địa Không') && oMenh('Địa Kiếp'))
    them('Không Kiếp đồng cung', ['Đ'].includes(doSang('Địa Không', M)) ? 'trung' : 'xấu', `Địa Không và Địa Kiếp cùng ở Mệnh (${menhChi}).`, 'Đời nhiều thăng trầm, có lúc phát rất nhanh rồi mất cũng nhanh; đầu óc khác người. Ở Tỵ, Hợi (đắc địa) thì gan dạ, dám làm việc lớn.')
  else if (giap.every((z) => o('Địa Không', z) || o('Địa Kiếp', z)))
    them('Không Kiếp giáp Mệnh', 'xấu', 'Địa Không và Địa Kiếp ở hai cung kẹp Mệnh.', 'Hay gặp trắc trở, hao tán từ bên ngoài; cần thận trọng trong tiền bạc và hợp tác.')
  if (oMenh('Lộc Tồn'))
    them('Lộc Tồn thủ Mệnh, Kình Đà giáp', 'trung', `Lộc Tồn ở Mệnh (${menhChi}); Kình Dương và Đà La luôn đứng hai bên kẹp lấy.`, 'Có lộc, biết giữ của, cần kiệm; nhưng bị hai sát tinh kẹp nên tính dè dặt, ít bạn, làm gì cũng phải tự lực và bền bỉ.')
  if (vcd) {
    const coKhong = C[M].tuan || C[M].triet || oMenh('Địa Không') || oMenh('Địa Kiếp')
    them(coKhong ? 'Vô chính diệu đắc tam không' : 'Mệnh vô chính diệu', coKhong ? 'tốt' : 'trung',
      coKhong ? 'Mệnh không có chính tinh nhưng gặp Tuần, Triệt hoặc Không, Kiếp.' : 'Mệnh không có chính tinh, mượn sao cung Thiên Di để luận.',
      coKhong ? 'Sách cho rằng Mệnh vô chính diệu gặp “không” lại thành cách tốt: thông minh, linh hoạt, có thể phú quý.' : 'Dễ thích nghi, chịu ảnh hưởng nhiều của hoàn cảnh và người xung quanh; nên xem kỹ cung xung chiếu.')
  }

  // Yếu tố làm giảm cách tốt
  const pha = []
  if (C[M].tuan) pha.push('Tuần')
  if (C[M].triet) pha.push('Triệt')
  if (Object.values(C[M].hoa).includes('Hoá Kỵ')) pha.push('Hoá Kỵ')
  ;['Địa Không', 'Địa Kiếp', 'Kình Dương', 'Đà La'].forEach((s) => { if (oMenh(s) && !vcd) pha.push(s) })
  return { ds: kq, pha }
}
