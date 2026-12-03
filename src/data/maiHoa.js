// Mai Hoa Dịch Số (梅花易數) — lập quẻ bằng số Tiên Thiên, luận Thể/Dụng theo ngũ hành.
import { solar2lunar } from './amlich.js'
import { lookupHexagram } from './hexagrams.js'
import { bitsToId, idToBits, hoQuai } from './quanHe.js'

// Số Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8
export const TT_ORDER = ['qian', 'dui', 'li', 'zhen', 'xun', 'kan', 'gen', 'kun']
export const TRI_VI = { qian: 'Càn', dui: 'Đoài', li: 'Ly', zhen: 'Chấn', xun: 'Tốn', kan: 'Khảm', gen: 'Cấn', kun: 'Khôn' }
export const TRI_TUONG = { qian: 'Trời', dui: 'Đầm', li: 'Lửa', zhen: 'Sấm', xun: 'Gió', kan: 'Nước', gen: 'Núi', kun: 'Đất' }
export const HANH = { qian: 'Kim', dui: 'Kim', li: 'Hoả', zhen: 'Mộc', xun: 'Mộc', kan: 'Thuỷ', gen: 'Thổ', kun: 'Thổ' }
const BITS = { qian: [1, 1, 1], dui: [1, 1, 0], li: [1, 0, 1], zhen: [1, 0, 0], xun: [0, 1, 1], kan: [0, 1, 0], gen: [0, 0, 1], kun: [0, 0, 0] }
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']

const SINH = { Mộc: 'Hoả', Hoả: 'Thổ', Thổ: 'Kim', Kim: 'Thuỷ', Thuỷ: 'Mộc' }
const KHAC = { Mộc: 'Thổ', Thổ: 'Thuỷ', Thuỷ: 'Hoả', Hoả: 'Kim', Kim: 'Mộc' }

const mod = (n, m) => ((n - 1) % m) + 1 // chia hết thì lấy chính m (8 → Khôn, 6 → hào 6)
const triOfBits = (b) => Object.keys(BITS).find((k) => BITS[k].join('') === b.join(''))

// Quan hệ ngũ hành, nhìn từ Thể
export function quanHe(the, dung) {
  const a = HANH[the], b = HANH[dung]
  if (a === b) return { key: 'ty-hoa', label: 'Thể Dụng tỷ hoà', tot: 1, y: 'Cùng hành, hai bên hoà hợp: việc thuận lợi.' }
  if (SINH[b] === a) return { key: 'dung-sinh-the', label: `Dụng sinh Thể (${b} sinh ${a})`, tot: 2, y: 'Được bên ngoài nâng đỡ, có lợi đến: tốt nhất.' }
  if (KHAC[a] === b) return { key: 'the-khac-dung', label: `Thể khắc Dụng (${a} khắc ${b})`, tot: 1, y: 'Mình chế ngự được việc: thành, nhưng phải bỏ sức.' }
  if (SINH[a] === b) return { key: 'the-sinh-dung', label: `Thể sinh Dụng (${a} sinh ${b})`, tot: -1, y: 'Mình phải cho đi, hao tổn công sức hay tiền bạc.' }
  return { key: 'dung-khac-the', label: `Dụng khắc Thể (${b} khắc ${a})`, tot: -2, y: 'Hoàn cảnh áp chế mình: bất lợi, nên thận trọng.' }
}

// Lập quẻ từ số thượng quái, số hạ quái, hào động (đã quy về 1-8, 1-8, 1-6)
export function lapQue(tren, duoi, dong) {
  const upper = TT_ORDER[tren - 1], lower = TT_ORDER[duoi - 1]
  const chu = lookupHexagram(upper, lower)
  const bits = idToBits(chu)
  const bienBits = bits.map((b, i) => (i === dong - 1 ? 1 - b : b))
  const bien = bitsToId(bienBits)
  const ho = hoQuai(chu)
  const hoBits = idToBits(ho)
  // Hào động ở quái nào thì quái đó là Dụng
  const dungLaTren = dong > 3
  const the = dungLaTren ? lower : upper
  const dung = dungLaTren ? upper : lower
  const bienDung = triOfBits(dungLaTren ? bienBits.slice(3) : bienBits.slice(0, 3))
  const hoDuoi = triOfBits(hoBits.slice(0, 3)), hoTren = triOfBits(hoBits.slice(3))
  return {
    upper, lower, chu, ho, bien, dong, the, dung, bienDung, hoTren, hoDuoi, dungLaTren,
    qhChu: quanHe(the, dung),
    qhHo: [quanHe(the, hoDuoi), quanHe(the, hoTren)],
    qhBien: quanHe(the, bienDung),
  }
}

// Giờ âm (địa chi) từ giờ đồng hồ: Tý 23–1h = 1 … Hợi 21–23h = 12
export const gioChi = (h) => (Math.floor((h + 1) / 2) % 12) + 1

// Lập quẻ theo năm tháng ngày giờ âm lịch
export function theoThoiGian(date) {
  const h = date.getHours()
  // Giờ Tý từ 23h đã thuộc ngày âm mới
  const d = new Date(date.getTime() + (h >= 23 ? 3600000 : 0))
  const l = solar2lunar(d.getDate(), d.getMonth() + 1, d.getFullYear())
  const nam = ((l.year + 8) % 12) + 1 // số địa chi của năm âm
  const gio = gioChi(h)
  const s3 = nam + l.month + l.day, s4 = s3 + gio
  return {
    lunar: l, nam, thang: l.month, ngay: l.day, gio, s3, s4,
    tren: mod(s3, 8), duoi: mod(s4, 8), dong: mod(s4, 6),
    ...lapQue(mod(s3, 8), mod(s4, 8), mod(s4, 6)),
  }
}

// Lập quẻ theo hai con số (bắt gặp, hoặc người hỏi tự nói ra), cộng số giờ để lấy hào động
export function theoHaiSo(a, b, gio) {
  const s = a + b + gio
  return { a, b, gio, s, tren: mod(a, 8), duoi: mod(b, 8), dong: mod(s, 6), ...lapQue(mod(a, 8), mod(b, 8), mod(s, 6)) }
}
