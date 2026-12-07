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

const HY_THAN = ['Đông Bắc', 'Tây Bắc', 'Tây Nam', 'Chính Nam', 'Đông Nam'] // Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý
const TAI_THAN = ['Đông Nam', 'Đông Nam', 'Chính Đông', 'Chính Đông', 'Chính Bắc', 'Chính Nam', 'Tây Nam', 'Tây Nam', 'Chính Tây', 'Tây Bắc']
const DUONG_CONG = { 1: [13], 2: [11], 3: [9], 4: [7], 5: [5], 6: [3], 7: [8, 29], 8: [27], 9: [25], 10: [23], 11: [21], 12: [19] }

function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}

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
  const iTu = (J + 11) % 28
  const tu = { ten: TU[iTu][0], dieu: TU[iTu][1], vat: TU[iTu][2], tot: TU[iTu][3], phuong: PHUONG_TU[Math.floor(iTu / 7)] }
  const diem = (than[1] ? 1 : -1) + (truc.tot ? 1 : -1) + (tu.tot ? 0.5 : -0.5) - ky.length * 1 - (xung ? 2 : 0)
  const danhGia = diem >= 2 ? 'tot' : diem >= 0 ? 'binh' : 'xau'
  return {
    y, m, d, am, can, chi, canChi: `${CAN[can]} ${CHI[chi]}`, than, truc, tu, ky, xung, gioHoangDao, danhGia,
    hyThan: HY_THAN[can % 5], taiThan: TAI_THAN[can],
  }
}

export const hopViec = (n, viec) => !!viec && VIEC[viec].includes(n.truc.ten) && n.than[1] && n.ky.length === 0 && !n.xung
