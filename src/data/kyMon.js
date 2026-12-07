// Kỳ Môn Độn Giáp — lập bàn theo giờ: chuyển bàn, định cục theo phép sách bổ (拆補).
export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
export const NGHI_KY = ['Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý', 'Đinh', 'Bính', 'Ất']
export const TINH = { 1: 'Thiên Bồng', 2: 'Thiên Nhuế', 3: 'Thiên Xung', 4: 'Thiên Phụ', 5: 'Thiên Cầm', 6: 'Thiên Tâm', 7: 'Thiên Trụ', 8: 'Thiên Nhậm', 9: 'Thiên Anh' }
export const MON = { 1: 'Hưu', 2: 'Tử', 3: 'Thương', 4: 'Đỗ', 6: 'Khai', 7: 'Kinh', 8: 'Sinh', 9: 'Cảnh' }
export const THAN = ['Trực Phù', 'Đằng Xà', 'Thái Âm', 'Lục Hợp', 'Bạch Hổ', 'Huyền Vũ', 'Cửu Địa', 'Cửu Thiên']
// Tám cung vòng ngoài theo chiều kim đồng hồ (bàn vẽ Nam ở trên)
export const RING = [1, 8, 3, 4, 9, 2, 7, 6]
const GIAP_NGHI = ['Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] // Giáp Tý, Tuất, Thân, Ngọ, Thìn, Dần
// Địa chi → cung (để đánh dấu tuần không)
const CHI_CUNG = [1, 8, 8, 3, 4, 4, 9, 2, 2, 7, 6, 6]

export const TIET = ['Đông chí', 'Tiểu hàn', 'Đại hàn', 'Lập xuân', 'Vũ thuỷ', 'Kinh trập', 'Xuân phân', 'Thanh minh', 'Cốc vũ', 'Lập hạ', 'Tiểu mãn', 'Mang chủng',
  'Hạ chí', 'Tiểu thử', 'Đại thử', 'Lập thu', 'Xử thử', 'Bạch lộ', 'Thu phân', 'Hàn lộ', 'Sương giáng', 'Lập đông', 'Tiểu tuyết', 'Đại tuyết']
// Cục của thượng, trung, hạ nguyên cho từng tiết khí (12 tiết đầu Dương độn, 12 tiết sau Âm độn)
export const CUC = [[1, 7, 4], [2, 8, 5], [3, 9, 6], [8, 5, 2], [9, 6, 3], [1, 7, 4], [3, 9, 6], [4, 1, 7], [5, 2, 8], [4, 1, 7], [5, 2, 8], [6, 3, 9],
  [9, 3, 6], [8, 2, 5], [7, 1, 4], [2, 5, 8], [1, 4, 7], [9, 3, 6], [7, 1, 4], [6, 9, 3], [5, 8, 2], [6, 9, 3], [5, 8, 2], [4, 7, 1]]
export const NGUYEN = ['Thượng nguyên', 'Trung nguyên', 'Hạ nguyên']

const m9 = (n) => ((((n - 1) % 9) + 9) % 9) + 1
const ri = (p) => RING.indexOf(p)
const ringAt = (i) => RING[((i % 8) + 8) % 8]
const k5 = (p) => (p === 5 ? 2 : p) // Trung cung ký Khôn

export function anDiaBan(duong, cuc) {
  const out = {}
  NGHI_KY.forEach((c, i) => { out[duong ? m9(cuc + i) : m9(cuc - i)] = c })
  return out
}

// Hoàng kinh của Mặt Trời (độ) tại thời điểm, công thức Meeus độ chính xác ~0.01°
export function hoangKinh(date) {
  const jd = date.getTime() / 86400000 + 2440587.5
  const T = (jd - 2451545) / 36525, dr = Math.PI / 180
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M * dr) + (0.019993 - 0.000101 * T) * Math.sin(2 * M * dr) + 0.000289 * Math.sin(3 * M * dr)
  const om = 125.04 - 1934.136 * T
  const L = L0 + C - 0.00569 - 0.00478 * Math.sin(om * dr)
  return ((L % 360) + 360) % 360
}

function jdn(y, m, d) {
  const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
}
const gz = (i) => `${CAN[i % 10]} ${CHI[i % 12]}`
// Chỉ số lục thập hoa giáp (0 = Giáp Tý) từ chỉ số can, chi
const gz60 = (c, z) => { for (let i = 0; i < 60; i++) if (i % 10 === c && i % 12 === z) return i }

export function lapBan(date) {
  const h = date.getHours()
  // Giờ Tý từ 23h đã sang ngày mới
  const d = new Date(date.getTime() + (h >= 23 ? 3600000 : 0))
  const J = jdn(d.getFullYear(), d.getMonth() + 1, d.getDate())
  const ngay = gz60((J + 9) % 10, (J + 1) % 12)
  const gioChi = Math.floor((h + 1) / 2) % 12
  const gio = gz60(((ngay % 10) % 5 * 2 + gioChi) % 10, gioChi)

  // Tiết khí và nguyên (sách bổ: phù đầu là ngày Giáp/Kỷ gần nhất)
  const L = hoangKinh(date)
  const tiet = Math.floor((((L - 270) % 360) + 360) % 360 / 15)
  const phuDau = (ngay - ((ngay % 10) % 5) + 60) % 60
  const pdChi = phuDau % 12
  const nguyen = [0, 6, 3, 9].includes(pdChi) ? 0 : [2, 8, 5, 11].includes(pdChi) ? 1 : 2
  const duong = tiet < 12
  const cuc = CUC[tiet][nguyen]
  const dia = anDiaBan(duong, cuc)
  const cungCua = (can) => Number(Object.keys(dia).find((k) => dia[k] === can))

  // Tuần thủ của giờ, Trực phù, Trực sử
  const tuan = Math.floor(gio / 10)
  const nghi = GIAP_NGHI[tuan]
  const phuCung = cungCua(nghi)
  const goc = k5(phuCung)
  const trucPhu = phuCung === 5 ? TINH[5] : TINH[goc]
  const trucSu = MON[goc]
  const canGio = CAN[gio % 10]
  const dich = k5(cungCua(canGio === 'Giáp' ? nghi : canGio))

  // Cửu tinh + thiên bàn can: xoay cả vòng sao cho Trực phù tới cung có can giờ
  const sTinh = ri(dich) - ri(goc)
  const cung = {}
  for (let p = 1; p <= 9; p++) cung[p] = { dia: dia[p], tinh: null, thien: [], mon: null, than: null, khong: false }
  RING.forEach((p) => {
    const q = ringAt(ri(p) + sTinh)
    cung[q].tinh = TINH[p]
    cung[q].thien = p === 2 ? [dia[2], dia[5]] : [dia[p]]
    if (p === 2) cung[q].cam = true
  })
  // Bát môn: Trực sử đi từ cung Trực phù gốc, mỗi giờ một cung (dương thuận, âm nghịch)
  const buoc = gio % 10
  const suTho = duong ? m9(phuCung + buoc) : m9(phuCung - buoc)
  const sMon = ri(k5(suTho)) - ri(goc)
  RING.forEach((p) => { cung[ringAt(ri(p) + sMon)].mon = MON[p] })
  // Bát thần: Trực Phù theo sao Trực phù, dương xoay thuận, âm xoay nghịch
  THAN.forEach((t, i) => { cung[ringAt(ri(dich) + (duong ? i : -i))].than = t })
  // Tuần không của giờ
  const khongChi = [(gio - (gio % 10) + 10) % 12, (gio - (gio % 10) + 11) % 12]
  khongChi.forEach((z) => { cung[CHI_CUNG[z]].khong = true })

  return {
    ngay: gz(ngay), gio: gz(gio), tiet: TIET[tiet], hoangKinh: L, nguyen: NGUYEN[nguyen], phuDau: gz(phuDau),
    duong, cuc, tuanThu: `${gz(gio - (gio % 10))} (ẩn dưới ${nghi})`, nghi, phuCung, trucPhu, trucSu,
    canGio, dich, buoc, suTho: k5(suTho), khongChi: khongChi.map((z) => CHI[z]), cung,
    phucNgam: sTinh === 0, phanNgam: Math.abs(sTinh) === 4,
  }
}
