// Tứ Trụ (Bát Tự): bốn trụ năm–tháng–ngày–giờ, tàng can, thập thần, đại vận.
// Ranh giới năm là Lập xuân (hoàng kinh 315°), ranh giới tháng là 12 "tiết" (315° + 30°k),
// tính theo vị trí thật của Mặt Trời. Giờ nhập là giờ Việt Nam (UTC+7).
import { hoangKinh } from './kyMon'
import { NAP_AM } from './tuVi'

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
export const HANH = ['Mộc', 'Hoả', 'Thổ', 'Kim', 'Thuỷ']
export const hanhCan = (c) => Math.floor(c / 2)
export const HANH_CHI = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]
// Tàng can: can chủ khí đứng đầu, sau là trung khí, dư khí
export const TANG_CAN = [[9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 4, 6], [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]]
const TIET_THANG = ['Lập xuân', 'Kinh trập', 'Thanh minh', 'Lập hạ', 'Mang chủng', 'Tiểu thử', 'Lập thu', 'Bạch lộ', 'Hàn lộ', 'Lập đông', 'Đại tuyết', 'Tiểu hàn']

// Thập thần của can c so với nhật can n
export function thapThan(n, c) {
  const d = (hanhCan(c) - hanhCan(n) + 5) % 5, cung = n % 2 === c % 2
  return [['Tỷ Kiên', 'Kiếp Tài'], ['Thực Thần', 'Thương Quan'], ['Thiên Tài', 'Chính Tài'], ['Thất Sát', 'Chính Quan'], ['Thiên Ấn', 'Chính Ấn']][d][cung ? 0 : 1]
}

const gz60 = (c, z) => { for (let i = 0; i < 60; i++) if (i % 10 === c && i % 12 === z) return i }
const napAmTru = (c, z) => NAP_AM[Math.floor(gz60(c, z) / 2)]
function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}
const tru = (c, z, nhat, ten) => ({
  ten, c, z, can: CAN[c], chi: CHI[z], napAm: napAmTru(c, z),
  than: nhat == null ? null : thapThan(nhat, c),
  tang: TANG_CAN[z].map((t) => ({ c: t, can: CAN[t], than: nhat == null ? null : thapThan(nhat, t) })),
})

// Thời điểm (ms) Mặt Trời tới hoàng kinh `goc`, tìm quanh mốc t0 (lặp Newton, ~1°/ngày)
function thoiDiemGoc(goc, t0) {
  let t = t0
  for (let i = 0; i < 30; i++) {
    const d = ((goc - hoangKinh(new Date(t)) + 540) % 360) - 180
    if (Math.abs(d) < 1e-5) break
    t += d / 0.9856 * 86400000
  }
  return t
}

// y,m,d,h,mi: giờ Việt Nam. nam: true/false. tyMuon: giờ Tý muộn (23h) vẫn tính ngày hôm đó
export function lapTuTru({ y, m, d, h, mi = 0 }, nam, tyMuon = false) {
  const t = Date.UTC(y, m - 1, d, h - 7, mi)
  const L = hoangKinh(new Date(t))
  // Năm: trước Lập xuân thì còn thuộc năm trước
  const Y = m <= 2 && L >= 270 && L < 315 ? y - 1 : y
  const yc = (Y + 6) % 10, yz = (Y + 8) % 12
  // Tháng: k = 0 là tháng Dần (từ Lập xuân)
  const k = Math.floor((((L - 315) % 360) + 360) % 360 / 30)
  const mz = (2 + k) % 12, mc = ((yc % 5) * 2 + 2 + k) % 10
  // Ngày: từ 23h sang ngày mới (trừ khi chọn giờ Tý muộn)
  const J = jdn(y, m, d) + (h >= 23 && !tyMuon ? 1 : 0)
  const dc = (J + 9) % 10, dz = (J + 1) % 12
  // Giờ (Ngũ Thử Độn)
  const hz = Math.floor((h + 1) / 2) % 12
  const hc = ((dc % 5) * 2 + hz) % 10

  const tru4 = [tru(yc, yz, dc, 'Năm'), tru(mc, mz, dc, 'Tháng'), tru(dc, dz, null, 'Ngày'), tru(hc, hz, dc, 'Giờ')]
  tru4[2].than = 'Nhật chủ'

  // Đếm ngũ hành: 8 chữ (chi lấy hành chính)
  const dem = [0, 0, 0, 0, 0]
  for (const p of tru4) { dem[hanhCan(p.c)]++; dem[HANH_CHI[p.z]]++ }
  // Đếm có trọng số tàng can: can lộ 1, tàng can chủ khí 1, trung khí 0.5, dư khí 0.3
  const demTang = [0, 0, 0, 0, 0]
  for (const p of tru4) {
    demTang[hanhCan(p.c)] += 1
    TANG_CAN[p.z].forEach((x, i) => { demTang[hanhCan(x)] += [1, 0.5, 0.3][i] })
  }
  const nh = hanhCan(dc), sinhTa = (nh + 4) % 5
  const phe = demTang[nh] + demTang[sinhTa], tong = demTang.reduce((a, b) => a + b, 0)
  const lenhThang = HANH_CHI[mz]
  const dacLenh = lenhThang === nh || lenhThang === sinhTa

  // Không vong theo trụ ngày
  const i60 = gz60(dc, dz), dauTuan = i60 - (i60 % 10)
  const khongVong = [(dauTuan % 12 + 10) % 12, (dauTuan % 12 + 11) % 12]

  // Đại vận: dương nam / âm nữ đi thuận, ngược lại đi nghịch
  const duongNam = (yc % 2 === 0) === nam
  const gocTruoc = 315 + 30 * k, gocSau = gocTruoc + 30
  const tTruoc = thoiDiemGoc(gocTruoc % 360, t - (((L - gocTruoc) % 360 + 360) % 360) / 0.9856 * 86400000)
  const tSau = thoiDiemGoc(gocSau % 360, t + (((gocSau - L) % 360 + 360) % 360) / 0.9856 * 86400000)
  const soNgay = (duongNam ? tSau - t : t - tTruoc) / 86400000
  // 3 ngày = 1 năm, 1 ngày = 4 tháng
  const thangKhoi = Math.round(soNgay * 4)
  const khoi = { nam: Math.floor(thangKhoi / 12), thang: thangKhoi % 12, soNgay }
  const vanBatDau = y + khoi.nam + (khoi.thang >= 6 ? 1 : 0)
  const daiVan = Array.from({ length: 9 }, (_, i) => {
    const s = duongNam ? i + 1 : -(i + 1)
    const c = ((mc + s) % 10 + 10) % 10, z = ((mz + s) % 12 + 12) % 12
    return { ...tru(c, z, dc, `Vận ${i + 1}`), tuoi: khoi.nam + (khoi.thang >= 6 ? 1 : 0) + 10 * i, nam: vanBatDau + 10 * i }
  })

  return {
    tru: tru4, nhat: dc, namTuTru: Y, dem, demTang, tong, phe, dacLenh, lenhThang,
    tiet: TIET_THANG[k], khongVong, thuan: duongNam, khoi, daiVan,
    tietTruoc: new Date(tTruoc), tietSau: new Date(tSau),
    // Sinh trong vòng 1 giờ quanh lúc giao tiết: trụ tháng (và năm, nếu là Lập xuân) có thể đổi
    ganTiet: Math.min(t - tTruoc, tSau - t) < 3600000,
  }
}

// Trụ của một năm dương lịch (lưu niên), tính từ Lập xuân năm đó
export function truNam(Y, nhat) { return tru((Y + 6) % 10, (Y + 8) % 12, nhat, String(Y)) }

export const NHAT_CHU_Y = {
  Giáp: 'Cây đại thụ: thẳng, vươn lên, có chí lớn, thích dẫn dắt; kém mềm dẻo khi gặp cản trở.',
  Ất: 'Cây cỏ, dây leo: mềm dẻo, khéo thích nghi, biết dựa thế; đôi khi thiếu quyết đoán.',
  Bính: 'Mặt Trời: sáng sủa, hào phóng, nhiệt tình, thích được thấy; dễ nóng vội.',
  Đinh: 'Ngọn đèn, ánh nến: tinh tế, ấm áp, chu đáo, sâu sắc bên trong; dễ lo nghĩ.',
  Mậu: 'Núi lớn, đất dày: vững vàng, đáng tin, bao dung; chậm thay đổi, đôi khi cố chấp.',
  Kỷ: 'Đất ruộng vườn: nuôi dưỡng, thực tế, chịu khó; hay ôm việc, dễ nặng lòng.',
  Canh: 'Kim loại thô, binh khí: cương quyết, trọng nghĩa, dám làm; dễ cứng rắn quá mức.',
  Tân: 'Châu ngọc, kim loại tinh: tinh tế, trọng hình thức và chuẩn mực; nhạy cảm, tự tôn.',
  Nhâm: 'Sông lớn, biển: rộng rãi, linh hoạt, nhiều ý tưởng; dễ phóng túng, thiếu bền.',
  Quý: 'Mưa móc, sương: kín đáo, thông minh, giàu trực giác; dễ đa nghi, ưu tư.',
}

export const THAP_THAN_Y = {
  'Tỷ Kiên': 'Cùng hành, cùng âm dương với Nhật chủ: anh em, bạn bè ngang hàng; tự lập, tự tin, cạnh tranh.',
  'Kiếp Tài': 'Cùng hành, khác âm dương: người tranh phần; quyết liệt, dám liều, dễ hao tài.',
  'Thực Thần': 'Ta sinh, cùng âm dương: tài năng tự nhiên, ăn uống hưởng thụ, sự ôn hoà; với nữ là con cái.',
  'Thương Quan': 'Ta sinh, khác âm dương: tài hoa, biểu đạt, phá cách, phản biện; dễ va chạm cấp trên.',
  'Thiên Tài': 'Ta khắc, cùng âm dương: tiền bất ngờ, kinh doanh, cơ hội; với nam còn chỉ cha.',
  'Chính Tài': 'Ta khắc, khác âm dương: tiền lương, tài sản ổn định, sự cần kiệm; với nam là vợ.',
  'Thất Sát': 'Khắc ta, cùng âm dương: áp lực, thử thách, quyền uy cứng; với nữ là người tình/chồng.',
  'Chính Quan': 'Khắc ta, khác âm dương: kỷ luật, danh dự, chức vị, luật lệ; với nữ là chồng.',
  'Thiên Ấn': 'Sinh ta, cùng âm dương: học thuật riêng, huyền học, trực giác, cô độc (còn gọi Kiêu thần).',
  'Chính Ấn': 'Sinh ta, khác âm dương: mẹ, học vấn chính quy, sự che chở, bằng cấp, danh tiếng.',
}
