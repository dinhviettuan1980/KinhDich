// Tử Vi Đẩu Số — an lá số theo cách phổ biến ở Việt Nam.
import { solar2lunar } from './amlich.js'

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
export const CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ']
export const NAP_AM = ['Hải Trung Kim', 'Lư Trung Hoả', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hoả', 'Giản Hạ Thuỷ', 'Thành Đầu Thổ',
  'Bạch Lạp Kim', 'Dương Liễu Mộc', 'Tuyền Trung Thuỷ', 'Ốc Thượng Thổ', 'Tích Lịch Hoả', 'Tùng Bách Mộc', 'Trường Lưu Thuỷ', 'Sa Trung Kim',
  'Sơn Hạ Hoả', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim', 'Phú Đăng Hoả', 'Thiên Hà Thuỷ', 'Đại Dịch Thổ', 'Thoa Xuyến Kim',
  'Tang Đố Mộc', 'Đại Khê Thuỷ', 'Sa Trung Thổ', 'Thiên Thượng Hoả', 'Thạch Lựu Mộc', 'Đại Hải Thuỷ']
// Nạp âm của một năm âm lịch
export function napAm(year) {
  const c = (year + 6) % 10, z = (year + 8) % 12
  for (let i = 0; i < 60; i++) if (i % 10 === c && i % 12 === z) return NAP_AM[Math.floor(i / 2)]
}
const CUC = { Thuỷ: [2, 'Thuỷ nhị cục'], Mộc: [3, 'Mộc tam cục'], Kim: [4, 'Kim tứ cục'], Thổ: [5, 'Thổ ngũ cục'], Hoả: [6, 'Hoả lục cục'] }
export const HANH_SAO = {
  'Tử Vi': 'Thổ', 'Thiên Cơ': 'Mộc', 'Thái Dương': 'Hoả', 'Vũ Khúc': 'Kim', 'Thiên Đồng': 'Thuỷ', 'Liêm Trinh': 'Hoả', 'Thiên Phủ': 'Thổ',
  'Thái Âm': 'Thuỷ', 'Tham Lang': 'Thuỷ', 'Cự Môn': 'Thuỷ', 'Thiên Tướng': 'Thuỷ', 'Thiên Lương': 'Mộc', 'Thất Sát': 'Kim', 'Phá Quân': 'Thuỷ',
}
const TU_HOA = { // Lộc, Quyền, Khoa, Kỵ theo can năm
  0: ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], 1: ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'],
  2: ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'], 3: ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'],
  4: ['Tham Lang', 'Thái Âm', 'Hữu Bật', 'Thiên Cơ'], 5: ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'],
  6: ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'], 7: ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'],
  8: ['Thiên Lương', 'Tử Vi', 'Thiên Phủ', 'Vũ Khúc'], 9: ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'],
}
export const HOA = ['Hoá Lộc', 'Hoá Quyền', 'Hoá Khoa', 'Hoá Kỵ']
const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]
const KHOI_VIET = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [6, 2], [6, 2], [3, 5], [3, 5]]
const TRIET = [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]]
const TRUONG_SINH = ['Trường Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng']
const TS_GOC = { Thuỷ: 8, Thổ: 8, Mộc: 11, Kim: 5, Hoả: 2 }
const BAC_SI = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ']
const MENH_CHU = ['Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc', 'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc', 'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn']
const THAN_CHU = ['Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ', 'Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ']
// Phụ tinh tốt / xấu (để tô màu)
export const CAT = new Set(['Văn Xương', 'Văn Khúc', 'Tả Phù', 'Hữu Bật', 'Thiên Khôi', 'Thiên Việt', 'Lộc Tồn', 'Thiên Mã', 'Hồng Loan', 'Thiên Hỷ', 'Đào Hoa'])
export const SAT = new Set(['Kình Dương', 'Đà La', 'Hoả Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp', 'Thiên Khốc', 'Thiên Hư'])

// Độ sáng theo cung Tý → Hợi: M miếu, V vượng, Đ đắc, B bình hoà, H hãm.
// Nguồn: bảng đắc tính trong lasotuvi (doanguyen/lasotuvi, MIT). Thiên Phủ các sách xếp khác nhau nên không ghi.
const DO_SANG = {
  'Tử Vi': 'BĐMBVMMĐMBVB', 'Liêm Trinh': 'VĐVHMHVĐVHMH', 'Thiên Đồng': 'VHMĐHĐHHMHHĐ', 'Vũ Khúc': 'VMVĐMHVMVĐMH',
  'Thái Dương': 'HĐVVVMMĐHHHH', 'Thiên Cơ': 'ĐĐHMMVĐĐVMMH', 'Thái Âm': 'VĐHHHHHĐVMMM', 'Tham Lang': 'HMĐHVHHMĐHVH',
  'Cự Môn': 'VHVMHHVHĐMHĐ', 'Thiên Tướng': 'VĐMHVĐVĐMHVĐ', 'Thiên Lương': 'VĐVVMHMĐVHMH', 'Thất Sát': 'MĐMHHVMĐMHHV',
  'Phá Quân': 'MVHHĐHMVHHĐH', 'Kình Dương': 'HĐHHĐHHĐHHĐH', 'Đà La': 'HĐHHĐHHĐHHĐH', 'Hoả Tinh': 'HHĐĐĐĐĐHHHHH',
  'Linh Tinh': 'HHĐĐĐĐĐHHHHH', 'Địa Không': 'HHĐHHĐHHĐHHĐ', 'Địa Kiếp': 'HHĐHHĐHHĐHHĐ',
}
export const SANG = { M: 'Miếu', V: 'Vượng', Đ: 'Đắc', B: 'Bình hoà', H: 'Hãm' }
export const doSang = (sao, chi) => DO_SANG[sao]?.[chi] || null

const m12 = (n) => ((n % 12) + 12) % 12
const tamHop = (z) => z % 4 // 0: Thân Tý Thìn, 1: Tỵ Dậu Sửu, 2: Dần Ngọ Tuất, 3: Hợi Mão Mùi
export const gioChi = (h) => Math.floor((h + 1) / 2) % 12

// Vị trí sao Tử Vi theo cục và ngày âm
export function viTriTuVi(cuc, ngay) {
  let n = 0
  while ((ngay + n) % cuc) n++
  const q = (ngay + n) / cuc
  return m12(2 + q - 1 + (n % 2 ? -n : n))
}

// Lập lá số. ngayAm: {day, month, year, leap}; gio: chỉ số địa chi giờ (Tý = 0); nam: true/false
export function lapLaSo({ day, month, year, leap }, gio, nam) {
  const thang = leap && day > 15 ? (month % 12) + 1 : month // tháng nhuận: nửa sau tính sang tháng sau
  const canNam = (year + 6) % 10, chiNam = (year + 8) % 12
  const duongNam = canNam % 2 === 0
  const thuan = duongNam === nam // dương nam, âm nữ đi thuận
  const menh = m12(2 + thang - 1 - gio), than = m12(2 + thang - 1 + gio)
  const canDan = ((canNam % 5) * 2 + 2) % 10
  const canCung = (z) => (canDan + m12(z - 2)) % 10
  const idx60 = (c, z) => { for (let i = 0; i < 60; i++) if (i % 10 === c && i % 12 === z) return i }
  const napMenh = NAP_AM[Math.floor(idx60(canCung(menh), menh) / 2)]
  const hanhCuc = napMenh.split(' ').pop()
  const [cuc, tenCuc] = CUC[hanhCuc]

  const o = Array.from({ length: 12 }, (_, z) => ({
    chi: z, can: CAN[canCung(z)], ten: CUNG[m12(z - menh)], chinh: [], phu: [], hoa: {}, ts: '', bs: '', daiHan: 0,
    than: z === than, tuan: false, triet: false,
  }))
  const dat = (ds, z, ten) => o[m12(z)][ds].push(ten)

  // Chính tinh
  const tv = viTriTuVi(cuc, day), tp = m12(4 - tv)
  ;[['Tử Vi', 0], ['Thiên Cơ', -1], ['Thái Dương', -3], ['Vũ Khúc', -4], ['Thiên Đồng', -5], ['Liêm Trinh', -8]].forEach(([s, d]) => dat('chinh', tv + d, s))
  ;[['Thiên Phủ', 0], ['Thái Âm', 1], ['Tham Lang', 2], ['Cự Môn', 3], ['Thiên Tướng', 4], ['Thiên Lương', 5], ['Thất Sát', 6], ['Phá Quân', 10]].forEach(([s, d]) => dat('chinh', tp + d, s))

  // Phụ tinh
  dat('phu', 10 - gio, 'Văn Xương'); dat('phu', 4 + gio, 'Văn Khúc')
  dat('phu', 4 + thang - 1, 'Tả Phù'); dat('phu', 10 - (thang - 1), 'Hữu Bật')
  dat('phu', KHOI_VIET[canNam][0], 'Thiên Khôi'); dat('phu', KHOI_VIET[canNam][1], 'Thiên Việt')
  const loc = LOC_TON[canNam]
  dat('phu', loc, 'Lộc Tồn'); dat('phu', loc + 1, 'Kình Dương'); dat('phu', loc - 1, 'Đà La')
  const [hoaGoc, linhGoc] = [[2, 10], [3, 10], [1, 3], [9, 10]][tamHop(chiNam)]
  dat('phu', thuan ? hoaGoc + gio : hoaGoc - gio, 'Hoả Tinh'); dat('phu', thuan ? linhGoc - gio : linhGoc + gio, 'Linh Tinh')
  dat('phu', 11 + gio, 'Địa Kiếp'); dat('phu', 11 - gio, 'Địa Không')
  dat('phu', [2, 11, 8, 5][tamHop(chiNam)], 'Thiên Mã')
  dat('phu', [9, 6, 3, 0][tamHop(chiNam)], 'Đào Hoa')
  dat('phu', 3 - chiNam, 'Hồng Loan'); dat('phu', 3 - chiNam + 6, 'Thiên Hỷ')
  dat('phu', 6 - chiNam, 'Thiên Khốc'); dat('phu', 6 + chiNam, 'Thiên Hư')
  dat('phu', chiNam, 'Thái Tuế')

  // Tứ hoá
  TU_HOA[canNam].forEach((s, i) => o.forEach((c) => { if (c.chinh.includes(s) || c.phu.includes(s)) c.hoa[s] = HOA[i] }))

  // Tuần, Triệt
  const nam60 = idx60(canNam, chiNam), dauTuan = (nam60 - (nam60 % 10)) % 12
  ;[m12(dauTuan + 10), m12(dauTuan + 11)].forEach((z) => { o[z].tuan = true })
  TRIET[canNam % 5].forEach((z) => { o[z].triet = true })

  // Vòng Tràng sinh, vòng Bác sĩ, Đại hạn
  TRUONG_SINH.forEach((s, i) => { o[m12(TS_GOC[hanhCuc] + (thuan ? i : -i))].ts = s })
  BAC_SI.forEach((s, i) => { o[m12(loc + (thuan ? i : -i))].bs = s })
  for (let i = 0; i < 12; i++) o[m12(menh + (thuan ? i : -i))].daiHan = cuc + 10 * i
  // Tiểu hạn: năm sinh khởi ở Tuất (Thân Tý Thìn), Mùi (Tỵ Dậu Sửu), Thìn (Dần Ngọ Tuất), Sửu (Hợi Mão Mùi); nam thuận, nữ nghịch
  const khoiTH = m12(10 - 3 * chiNam)
  for (let k = 0; k < 12; k++) o[m12(khoiTH + (nam ? k : -k))].tieuHan = m12(chiNam + k)

  return {
    cung: o, menh, than, cuc, tenCuc, napMenh, banMenh: NAP_AM[Math.floor(nam60 / 2)],
    namCanChi: `${CAN[canNam]} ${CHI[chiNam]}`, amDuong: `${duongNam ? 'Dương' : 'Âm'} ${nam ? 'Nam' : 'Nữ'}`, thuan,
    nam, namAm: year, menhChu: MENH_CHU[menh], thanChu: THAN_CHU[chiNam], thang, gio, tuVi: tv, thienPhu: tp,
  }
}

// Từ ngày giờ dương lịch (giờ Việt Nam). Giờ Tý từ 23h tính sang ngày hôm sau.
export function laSoTuDuong(date, nam) {
  const h = date.getHours()
  const d = new Date(date.getTime() + (h >= 23 ? 3600000 : 0))
  const am = solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear())
  return { am, ...lapLaSo(am, gioChi(h), nam) }
}

// Lưu niên cho một năm âm lịch: tuổi, cung đại hạn và tiểu hạn, các sao lưu, tứ hoá lưu
export function luuNien(ls, namXem) {
  const can = (namXem + 6) % 10, chi = (namXem + 8) % 12
  const tuoi = namXem - ls.namAm + 1
  const sao = Array.from({ length: 12 }, () => [])
  const dat = (z, ten) => sao[m12(z)].push(ten)
  const loc = LOC_TON[can]
  dat(chi, 'L. Thái Tuế'); dat(chi + 2, 'L. Tang Môn'); dat(chi + 8, 'L. Bạch Hổ')
  dat(loc, 'L. Lộc Tồn'); dat(loc + 1, 'L. Kình Dương'); dat(loc - 1, 'L. Đà La')
  dat([2, 11, 8, 5][tamHop(chi)], 'L. Thiên Mã')
  dat(6 - chi, 'L. Thiên Khốc'); dat(6 + chi, 'L. Thiên Hư')
  const hoa = {}
  TU_HOA[can].forEach((s, i) => { hoa[s] = HOA[i] })
  const daiHan = ls.cung.find((c) => tuoi >= c.daiHan && tuoi < c.daiHan + 10)
  const tieuHanCung = ls.cung.find((c) => c.tieuHan === chi).chi
  // Lưu đại hạn (Tử Vi Thực Hành tr.141, Tân Biên tr.21): năm đầu ở cung đại hạn, năm 2 sang cung xung chiếu,
  // năm 3 lùi một cung, năm 4 về lại cung xung chiếu, từ năm 5 đi tiếp mỗi năm một cung theo chiều đại hạn.
  let luuDaiHanCung = null
  if (daiHan) {
    const k = tuoi - daiHan.daiHan, h = ls.thuan ? 1 : -1, xung = m12(daiHan.chi + 6)
    luuDaiHanCung = k === 0 ? daiHan.chi : k === 1 ? xung : k === 2 ? m12(xung - h) : m12(xung + h * (k - 3))
  }
  // Đồng hạn cho trẻ 1–12 tuổi (Tử Vi Thực Hành tr.22–23): cung cố định theo tuổi
  const DONG = ['Mệnh', 'Tài Bạch', 'Tật Ách', 'Phu Thê', 'Phúc Đức', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tử Tức', 'Huynh Đệ', 'Phụ Mẫu', 'Điền Trạch']
  const dongHanCung = tuoi >= 1 && tuoi <= 12 ? ls.cung.find((c) => c.ten === DONG[tuoi - 1]).chi : null
  // Nguyệt hạn: từ cung tiểu hạn kể là tháng Giêng, đếm nghịch đến tháng sinh, kể đó là giờ Tý, đếm thuận đến giờ sinh
  // được cung tháng Giêng; các tháng sau mỗi tháng tiến một cung.
  const thangGieng = m12(tieuHanCung - (ls.thang - 1) + ls.gio)
  const nguyetHan = Array(12)
  for (let t = 1; t <= 12; t++) nguyetHan[m12(thangGieng + t - 1)] = t
  return {
    namXem, canChi: `${CAN[can]} ${CHI[chi]}`, tuoi, sao, hoa,
    daiHanCung: daiHan ? daiHan.chi : null, tieuHanCung, luuDaiHanCung, dongHanCung, nguyetHan, thangGieng,
  }
}
