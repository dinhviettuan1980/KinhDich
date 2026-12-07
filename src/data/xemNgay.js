// Xem ngày tốt xấu theo lịch truyền thống Việt Nam: hoàng đạo/hắc đạo, 12 trực, ngày kỵ dân gian, giờ hoàng đạo, hướng xuất hành.
import { solar2lunar } from './amlich.js'
import { hoangKinh } from './kyMon.js'

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']

// 12 thần: 6 hoàng đạo (tốt), 6 hắc đạo (xấu)
export const THAN = [
  ['Thanh Long', true], ['Minh Đường', true], ['Thiên Hình', false], ['Chu Tước', false], ['Kim Quỹ', true], ['Kim Đường', true],
  ['Bạch Hổ', false], ['Ngọc Đường', true], ['Thiên Lao', false], ['Huyền Vũ', false], ['Tư Mệnh', true], ['Câu Trận', false],
]
// Vị trí khởi Thanh Long theo chi của tháng (cho ngày) hoặc chi của ngày (cho giờ):
// Dần Thân khởi Tý, Mão Dậu khởi Dần, Thìn Tuất khởi Thìn, Tỵ Hợi khởi Ngọ, Tý Ngọ khởi Thân, Sửu Mùi khởi Tuất
const khoiThanhLong = (z) => [8, 10, 0, 2, 4, 6][z % 6]
export const thanCua = (goc, z) => THAN[(z - khoiThanhLong(goc) + 12) % 12]

export const TRUC = [
  { ten: 'Kiến', tot: false, nen: 'xuất hành, cầu tài, gặp người trên', tranh: 'động thổ, đào đất, an táng' },
  { ten: 'Trừ', tot: true, nen: 'chữa bệnh, dọn dẹp, cúng giải, bỏ cái cũ', tranh: 'cưới hỏi, đi xa' },
  { ten: 'Mãn', tot: false, nen: 'cúng tế, cầu tài, mở kho, thu hàng', tranh: 'kiện tụng, nhậm chức, uống thuốc' },
  { ten: 'Bình', tot: false, nen: 'sửa đường, trát tường, việc thường ngày', tranh: 'việc lớn quan trọng' },
  { ten: 'Định', tot: true, nen: 'cưới hỏi, giao dịch, nhập học, ký kết, mua bán', tranh: 'kiện tụng, đi xa' },
  { ten: 'Chấp', tot: true, nen: 'xây dựng, sửa nhà, trồng trọt, tuyển người', tranh: 'xuất hành, chuyển nhà, khai trương' },
  { ten: 'Phá', tot: false, nen: 'phá dỡ nhà cũ, chữa bệnh', tranh: 'hầu hết việc lớn: cưới hỏi, khai trương, ký kết' },
  { ten: 'Nguy', tot: true, nen: 'cúng lễ, việc cần cẩn trọng', tranh: 'leo cao, đi thuyền, việc mạo hiểm' },
  { ten: 'Thành', tot: true, nen: 'khai trương, cưới hỏi, nhập trạch, nhập học, xuất hành', tranh: 'kiện tụng, tranh chấp' },
  { ten: 'Thu', tot: false, nen: 'thu hoạch, thu nợ, nhập hàng', tranh: 'an táng, khai trương, đi xa' },
  { ten: 'Khai', tot: true, nen: 'khai trương, cưới hỏi, động thổ, nhập học, xuất hành', tranh: 'an táng, chôn cất' },
  { ten: 'Bế', tot: false, nen: 'đắp đê, lấp hố, cất giữ', tranh: 'khai trương, cưới hỏi, chữa mắt, xuất hành' },
]

// Việc → các trực hợp
export const VIEC = {
  'Cưới hỏi': ['Định', 'Thành', 'Khai'],
  'Khai trương': ['Mãn', 'Thành', 'Khai'],
  'Xuất hành': ['Kiến', 'Thành', 'Khai'],
  'Động thổ, xây dựng': ['Chấp', 'Định', 'Thành', 'Khai'],
  'Nhập trạch': ['Định', 'Thành', 'Khai'],
  'Ký kết, giao dịch': ['Định', 'Thành', 'Mãn'],
  'Chữa bệnh': ['Trừ', 'Phá'],
}

// Nhị thập bát tú: tên, thất diệu, con vật, tốt/xấu. Sao của ngày = (JDN + 11) mod 28, bắt đầu từ Giác.
// Kiểm chứng: sao thuộc Nhật luôn rơi Chủ nhật, Nguyệt thứ Hai… (thất diệu khớp thứ trong tuần).
export const TU = [
  ['Giác', 'Mộc', 'Giao', true], ['Cang', 'Kim', 'Long', false], ['Đê', 'Thổ', 'Lạc', false], ['Phòng', 'Nhật', 'Thố', true],
  ['Tâm', 'Nguyệt', 'Hồ', false], ['Vĩ', 'Hoả', 'Hổ', true], ['Cơ', 'Thuỷ', 'Báo', true], ['Đẩu', 'Mộc', 'Giải', true],
  ['Ngưu', 'Kim', 'Ngưu', false], ['Nữ', 'Thổ', 'Bức', false], ['Hư', 'Nhật', 'Thử', false], ['Nguy', 'Nguyệt', 'Yến', false],
  ['Thất', 'Hoả', 'Trư', true], ['Bích', 'Thuỷ', 'Du', true], ['Khuê', 'Mộc', 'Lang', false], ['Lâu', 'Kim', 'Cẩu', true],
  ['Vị', 'Thổ', 'Trĩ', true], ['Mão', 'Nhật', 'Kê', false], ['Tất', 'Nguyệt', 'Ô', true], ['Chuỷ', 'Hoả', 'Hầu', false],
  ['Sâm', 'Thuỷ', 'Viên', true], ['Tỉnh', 'Mộc', 'Hãn', true], ['Quỷ', 'Kim', 'Dương', false], ['Liễu', 'Thổ', 'Chương', false],
  ['Tinh', 'Nhật', 'Mã', false], ['Trương', 'Nguyệt', 'Lộc', true], ['Dực', 'Hoả', 'Xà', false], ['Chẩn', 'Thuỷ', 'Dẫn', true],
]
export const PHUONG_TU = ['Đông (Thanh Long)', 'Bắc (Huyền Vũ)', 'Tây (Bạch Hổ)', 'Nam (Chu Tước)']

// Thần sát theo tháng tiết khí (k = 0 là tháng Dần), theo Hiệp Kỷ Biện Phương Thư.
// ['can', i] ứng ngày có can i; ['chi', i] ứng ngày có chi i (tháng 2, 5, 8, 11 Thiên Đức ở quẻ Khôn, Càn, Cấn, Tốn, lịch quy về ngày Thân, Hợi, Dần, Tỵ).
const THIEN_DUC = [['can', 3], ['chi', 8], ['can', 8], ['can', 7], ['chi', 11], ['can', 0], ['can', 9], ['chi', 2], ['can', 2], ['can', 1], ['chi', 5], ['can', 6]]
const THIEN_DUC_HOP = [['can', 8], ['chi', 5], ['can', 3], ['can', 2], ['chi', 2], ['can', 5], ['can', 4], ['chi', 11], ['can', 7], ['can', 6], ['chi', 8], ['can', 1]]
const NGUYET_DUC = [2, 0, 8, 6] // theo tam hợp của tháng: Dần Ngọ Tuất Bính, Hợi Mão Mùi Giáp, Thân Tý Thìn Nhâm, Tỵ Dậu Sửu Canh
const NGUYET_DUC_HOP = [7, 5, 3, 1]
const VANG_VONG = [2, 5, 8, 11, 3, 6, 9, 0, 4, 7, 10, 1]
const nhomTamHop = (z) => [2, 1, 0, 3][z % 4] // 0 Dần Ngọ Tuất, 1 Hợi Mão Mùi, 2 Thân Tý Thìn, 3 Tỵ Dậu Sửu

export const SAO_NGAY_Y = {
  'Thiên Đức': 'Phúc đức của trời: mọi việc lành đều tốt, giải được nhiều hung sát.',
  'Thiên Đức hợp': 'Hợp với Thiên Đức: tốt cho cầu phúc, cưới hỏi, khởi tạo.',
  'Nguyệt Đức': 'Phúc đức của tháng: tốt cho cưới hỏi, sửa chữa, nhậm chức, cúng tế.',
  'Nguyệt Đức hợp': 'Hợp với Nguyệt Đức: tốt cho phần lớn việc, nhất là việc cần người giúp.',
  'Thiên Xá': 'Ngày trời tha tội, mỗi mùa một ngày: rất tốt để giải oan, sám hối, sửa sai, bắt đầu lại.',
  'Thiên Hỷ': 'Ngày vui: tốt cho cưới hỏi, hội họp, khai trương.',
  'Vãng vong': 'Ngày “đi mà không về”: kỵ xuất hành, đi xa, cưới hỏi, nhậm chức.',
  'Tứ ly': 'Ngày trước Xuân phân, Hạ chí, Thu phân, Đông chí: khí sắp đổi, kỵ xuất hành, cưới hỏi, việc lớn.',
  'Tứ tuyệt': 'Ngày trước Lập xuân, Lập hạ, Lập thu, Lập đông: khí của mùa cũ đã tận, kỵ khởi sự việc lớn.',
}

// Ngày (theo giờ Việt Nam) có chứa thời điểm Mặt Trời tới kinh độ deg không
function coTietTrongNgay(y, m, d, deg) {
  const t0 = Date.UTC(y, m - 1, d) - 7 * 3600000
  const a = hoangKinh(new Date(t0)), b = hoangKinh(new Date(t0 + 86400000))
  const da = (((a - deg) % 360) + 360) % 360, db = (((b - deg) % 360) + 360) % 360
  return da > 300 && db < 60
}

// Giờ Sát chủ theo tháng âm (cặp tháng 1–7, 2–8…): Dần, Tỵ, Thân, Thìn, Dậu, Mão
const GIO_SAT_CHU = [2, 5, 8, 4, 9, 3]
// Giờ Thọ tử theo chi của ngày (Tý → Hợi). Bảng dân gian, nguồn ghi rõ là “không mang tính qui luật”.
const GIO_THO_TU = [1, 6, 6, 5, 5, 6, 7, 6, 3, 5, 7, 6]

const HY_THAN = ['Đông Bắc', 'Tây Bắc', 'Tây Nam', 'Chính Nam', 'Đông Nam'] // Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý
const TAI_THAN = ['Đông Nam', 'Đông Nam', 'Chính Đông', 'Chính Đông', 'Chính Bắc', 'Chính Nam', 'Tây Nam', 'Tây Nam', 'Chính Tây', 'Tây Bắc']
const DUONG_CONG = { 1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [3], 7: [8, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19] }

function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}

// Khổng Minh Lục Diệu (theo ngày): đếm từ Đại An ở tháng Giêng, mùng 1 → (tháng − 1 + ngày − 1) mod 6, thứ tự gốc Trung Hoa
export const LUC_DIEU = [
  ['Đại An', true, 'Yên ổn, mọi việc thuận.'], ['Lưu Liên', false, 'Dây dưa, chậm trễ, việc khó dứt.'],
  ['Tốc Hỷ', true, 'Tin vui đến nhanh, nên làm sớm.'], ['Xích Khẩu', false, 'Dễ khẩu thiệt, tranh cãi.'],
  ['Tiểu Cát', true, 'Tốt nhỏ, may mắn, được giúp.'], ['Không Vong', false, 'Hư không, cầu gì khó được.'],
]
// Giờ xuất hành Lý Thuần Phong (bản lịch Việt): thứ tự Đại An, Tốc Hỷ, Lưu Niên, Xích Khẩu, Tiểu Cát, Tuyệt Lộ;
// giờ Tý ứng với (tháng âm − 1 + ngày âm − 1) mod 6, mỗi giờ sau tiến một bậc. Đối chiếu khớp với lịch xemlicham.com.
export const LY_THUAN_PHONG = [
  { ten: 'Đại An', viet: 'Đ.An', tot: true, y: 'Mọi việc êm thấm; cầu tài nên đi hướng Tây Nam; nhà cửa yên, người đi bình an.' },
  { ten: 'Tốc Hỷ', viet: 'T.Hỷ', tot: true, y: 'Tin vui sắp tới; cầu tài đi hướng Nam; gặp gỡ, việc quan thuận lợi.' },
  { ten: 'Lưu Niên', viet: 'L.Niên', tot: false, y: 'Việc khó thành, cầu tài mờ mịt, kiện tụng nên hoãn; làm gì cũng chậm, cần thận trọng.' },
  { ten: 'Xích Khẩu', viet: 'X.Khẩu', tot: false, y: 'Dễ cãi vã, thị phi; tránh họp bàn, tranh luận, việc quan; nếu buộc phải đi thì nên nhịn lời.' },
  { ten: 'Tiểu Cát', viet: 'T.Cát', tot: true, y: 'Rất tốt: đi gặp may, buôn bán có lời, người đi sắp về, việc nhà hoà hợp.' },
  { ten: 'Tuyệt Lộ', viet: 'T.Lộ', tot: false, y: 'Cầu tài không lợi, việc hay trái ý; đi xa dễ hao tổn, việc lớn dễ gặp trở ngại.' },
]

// Thông tin một ngày dương lịch (y, m, d). chiTuoi: chi năm sinh (tuỳ chọn) để báo ngày xung tuổi.
export function xemNgay(y, m, d, chiTuoi = null) {
  const J = jdn(y, m, d)
  const can = (J + 9) % 10, chi = (J + 1) % 12
  const am = solar2lunar(d, m, y)
  const chiThangAm = (am.month + 1) % 12 // tháng Giêng là Dần
  const than = thanCua(chiThangAm, chi)
  // Trực theo tháng tiết khí (Lập xuân bắt đầu tháng Dần)
  const L = hoangKinh(new Date(Date.UTC(y, m - 1, d, 5))) // 12h trưa giờ Việt Nam
  const chiThangTiet = (Math.floor((((L - 315) % 360) + 360) % 360 / 30) + 2) % 12
  const truc = TRUC[(chi - chiThangTiet + 12) % 12]
  const ky = []
  if ([3, 7, 13, 18, 22, 27].includes(am.day)) ky.push(['Tam nương', 'Ngày Tam nương: dân gian kiêng khởi sự việc lớn, cưới hỏi, xuất hành.'])
  if ([5, 14, 23].includes(am.day)) ky.push(['Nguyệt kỵ', 'Mùng 5, 14, 23 âm lịch: “mùng năm, mười bốn, hai ba, đi chơi cũng lỗ nữa là đi buôn”.'])
  if (!am.leap && DUONG_CONG[am.month].includes(am.day)) ky.push(['Dương công kỵ nhật', 'Một trong 13 ngày kỵ của Dương Công: tránh khởi công, cưới hỏi, xuất hành xa.'])
  const xung = chiTuoi != null && (chi - chiTuoi + 12) % 12 === 6
  const gioHoangDao = CHI.map((_, z) => z).filter((z) => thanCua(chi, z)[1])
  const gioSatChu = GIO_SAT_CHU[(am.month - 1) % 6], gioThoTu = GIO_THO_TU[chi]
  const goc6 = (am.month - 1 + am.day - 1) % 6
  const lucDieu = LUC_DIEU[goc6]
  const gio = CHI.map((_, z) => ({ z, than: thanCua(chi, z)[0], hoangDao: thanCua(chi, z)[1], satChu: z === gioSatChu, thoTu: z === gioThoTu, ltp: LY_THUAN_PHONG[(goc6 + z) % 6] }))
  // Thần sát theo tháng tiết khí
  const k = (chiThangTiet - 2 + 12) % 12
  const trung = ([kieu, i]) => (kieu === 'can' ? can === i : chi === i)
  const saoNgay = []
  if (trung(THIEN_DUC[k])) saoNgay.push('Thiên Đức')
  if (trung(THIEN_DUC_HOP[k])) saoNgay.push('Thiên Đức hợp')
  if (can === NGUYET_DUC[nhomTamHop(chiThangTiet)]) saoNgay.push('Nguyệt Đức')
  if (can === NGUYET_DUC_HOP[nhomTamHop(chiThangTiet)]) saoNgay.push('Nguyệt Đức hợp')
  const mua = Math.floor(k / 3) // 0 xuân … 3 đông
  if ([[4, 2], [0, 6], [4, 8], [0, 0]][mua].every((v, i) => (i ? chi : can) === v)) saoNgay.push('Thiên Xá')
  if (chi === (chiThangTiet + 8) % 12) saoNgay.push('Thiên Hỷ')
  if (chi === VANG_VONG[k]) saoNgay.push('Vãng vong')
  const mai = new Date(y, m - 1, d + 1)
  const [y2, m2, d2] = [mai.getFullYear(), mai.getMonth() + 1, mai.getDate()]
  if ([0, 90, 180, 270].some((g) => coTietTrongNgay(y2, m2, d2, g))) saoNgay.push('Tứ ly')
  if ([315, 45, 135, 225].some((g) => coTietTrongNgay(y2, m2, d2, g))) saoNgay.push('Tứ tuyệt')
  const SAO_XAU = ['Vãng vong', 'Tứ ly', 'Tứ tuyệt']
  const sao = saoNgay.map((ten) => ({ ten, tot: !SAO_XAU.includes(ten), y: SAO_NGAY_Y[ten] }))

  const iTu = (J + 11) % 28
  const tu = { ten: TU[iTu][0], dieu: TU[iTu][1], vat: TU[iTu][2], tot: TU[iTu][3], phuong: PHUONG_TU[Math.floor(iTu / 7)] }
  const diemSao = Math.min(1.5, sao.filter((x) => x.tot).length * 0.5) - sao.filter((x) => !x.tot).length
  const diem = (than[1] ? 1 : -1) + (truc.tot ? 1 : -1) + (tu.tot ? 0.5 : -0.5) + diemSao - ky.length * 1 - (xung ? 2 : 0)
  const danhGia = diem >= 2 ? 'tot' : diem >= 0 ? 'binh' : 'xau'
  return {
    y, m, d, am, can, chi, canChi: `${CAN[can]} ${CHI[chi]}`, than, truc, tu, sao, ky, gio, gioSatChu, gioThoTu, xung, gioHoangDao, danhGia, lucDieu,
    hyThan: HY_THAN[can % 5], taiThan: TAI_THAN[can],
  }
}

export const hopViec = (n, viec) => !!viec && VIEC[viec].includes(n.truc.ten) && n.than[1] && n.ky.length === 0 && !n.xung && n.sao.every((x) => x.tot)
