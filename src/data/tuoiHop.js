// Xem tuổi hợp, xung giữa hai năm sinh âm lịch: địa chi, thiên can, ngũ hành nạp âm, cung phi bát trạch.
import { CAN, CHI, napAm } from './tuVi.js'

const TAM_HOP = [[8, 0, 4], [5, 9, 1], [2, 6, 10], [11, 3, 7]]
const LUC_HOP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]]
const LUC_HAI = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]]
const HINH = [[2, 5], [5, 8], [2, 8], [1, 10], [10, 7], [1, 7], [0, 3]]
const TU_HINH = [4, 6, 9, 11]
const CAN_HOP = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]]
const CAN_XUNG = [[0, 6], [1, 7], [2, 8], [3, 9]]
const SINH = { Mộc: 'Hoả', Hoả: 'Thổ', Thổ: 'Kim', Kim: 'Thuỷ', Thuỷ: 'Mộc' }
const KHAC = { Mộc: 'Thổ', Thổ: 'Thuỷ', Thuỷ: 'Hoả', Hoả: 'Kim', Kim: 'Mộc' }
const cap = (ds, a, b) => ds.some(([x, y]) => (x === a && y === b) || (x === b && y === a))

// Cung phi (quẻ mệnh bát trạch) theo năm âm lịch và giới tính
const QUAI = { 1: 'Khảm', 2: 'Khôn', 3: 'Chấn', 4: 'Tốn', 6: 'Càn', 7: 'Đoài', 8: 'Cấn', 9: 'Ly' }
const DONG_TU = ['Khảm', 'Ly', 'Chấn', 'Tốn']
export function cungPhi(nam, laNam) {
  const r = nam % 9
  let k = laNam ? (11 - r) % 9 : (r + 4) % 9
  if (k === 0) k = 9
  if (k === 5) k = laNam ? 2 : 8 // số 5: nam gửi Khôn, nữ gửi Cấn
  const q = QUAI[k]
  return { quai: q, nhom: DONG_TU.includes(q) ? 'Đông tứ mệnh' : 'Tây tứ mệnh' }
}
// Du niên giữa hai quẻ mệnh
const DU_NIEN = {
  'Sinh Khí': [['Khảm', 'Tốn'], ['Ly', 'Chấn'], ['Càn', 'Đoài'], ['Khôn', 'Cấn']],
  'Thiên Y': [['Khảm', 'Chấn'], ['Ly', 'Tốn'], ['Càn', 'Cấn'], ['Khôn', 'Đoài']],
  'Diên Niên': [['Khảm', 'Ly'], ['Chấn', 'Tốn'], ['Càn', 'Khôn'], ['Cấn', 'Đoài']],
  'Tuyệt Mệnh': [['Khảm', 'Khôn'], ['Ly', 'Càn'], ['Chấn', 'Đoài'], ['Tốn', 'Cấn']],
  'Ngũ Quỷ': [['Khảm', 'Cấn'], ['Ly', 'Đoài'], ['Chấn', 'Càn'], ['Tốn', 'Khôn']],
  'Lục Sát': [['Khảm', 'Càn'], ['Ly', 'Khôn'], ['Chấn', 'Cấn'], ['Tốn', 'Đoài']],
  'Hoạ Hại': [['Khảm', 'Đoài'], ['Ly', 'Cấn'], ['Chấn', 'Khôn'], ['Tốn', 'Càn']],
}
const DU_NIEN_Y = {
  'Sinh Khí': [2, 'rất tốt: sinh sôi, làm ăn phát đạt, con cháu đông'], 'Thiên Y': [2, 'tốt: có quý nhân, sức khoẻ, được che chở'],
  'Diên Niên': [2, 'tốt: bền lâu, vợ chồng hoà thuận (còn gọi Phúc Đức)'], 'Phục Vị': [1, 'khá: cùng quẻ, bình ổn, hiểu nhau'],
  'Tuyệt Mệnh': [-2, 'rất xấu: dễ tan vỡ, bệnh tật'], 'Ngũ Quỷ': [-2, 'xấu: thị phi, tranh cãi, hao tài'],
  'Lục Sát': [-1, 'xấu: bất hoà, chuyện tình cảm rắc rối'], 'Hoạ Hại': [-1, 'xấu: hay gặp chuyện phiền, thua thiệt'],
}
export function duNien(a, b) {
  if (a === b) return 'Phục Vị'
  return Object.keys(DU_NIEN).find((k) => cap(DU_NIEN[k], a, b))
}

export function moTaNam(nam, laNam) {
  const c = (nam + 6) % 10, z = (nam + 8) % 12
  const na = napAm(nam)
  return { nam, can: c, chi: z, canChi: `${CAN[c]} ${CHI[z]}`, napAm: na, hanh: na.split(' ').pop(), laNam, ...(laNam == null ? {} : cungPhi(nam, laNam)) }
}

// So hai người. Điểm chỉ là cách tóm tắt cho dễ đọc, không phải thang chuẩn của sách.
export function soTuoi(a, b) {
  const muc = []
  const them = (nhom, ten, diem, y) => muc.push({ nhom, ten, diem, y })
  // Địa chi
  const za = a.chi, zb = b.chi
  if (za === zb) them('Địa chi', `Cùng tuổi ${CHI[za]}`, TU_HINH.includes(za) ? -1 : 0, TU_HINH.includes(za) ? `${CHI[za]} thuộc nhóm tự hình: cùng tuổi dễ giống nhau cả cái dở, hay va chạm.` : 'Cùng chi: hiểu nhau nhưng không thêm sức cho nhau.')
  if (za !== zb && TAM_HOP.some((g) => g.includes(za) && g.includes(zb))) them('Địa chi', 'Tam hợp', 2, `${CHI[za]} và ${CHI[zb]} cùng nhóm tam hợp: hợp tính, làm việc chung dễ thành.`)
  if (cap(LUC_HOP, za, zb)) them('Địa chi', 'Lục hợp', 2, `${CHI[za]} – ${CHI[zb]} là cặp lục hợp: gắn bó, bù trừ cho nhau.`)
  if ((za - zb + 12) % 12 === 6) them('Địa chi', 'Lục xung', -2, `${CHI[za]} – ${CHI[zb]} đối xung: tính khí trái nhau, dễ xung đột.`)
  if (cap(LUC_HAI, za, zb)) them('Địa chi', 'Lục hại', -1, `${CHI[za]} – ${CHI[zb]} tương hại: dễ hiểu lầm, làm hại nhau ngầm.`)
  if (cap(HINH, za, zb)) them('Địa chi', 'Tương hình', -1, `${CHI[za]} – ${CHI[zb]} tương hình: hay va chạm, khắc chế nhau.`)
  // Thiên can
  if (cap(CAN_HOP, a.can, b.can)) them('Thiên can', 'Can hợp', 1, `${CAN[a.can]} – ${CAN[b.can]} ngũ hợp: dễ đồng thuận.`)
  if (cap(CAN_XUNG, a.can, b.can)) them('Thiên can', 'Can xung', -1, `${CAN[a.can]} – ${CAN[b.can]} tương xung: ý kiến hay trái nhau.`)
  // Ngũ hành nạp âm
  const ha = a.hanh, hb = b.hanh
  if (ha === hb) them('Ngũ hành', 'Tương hoà', 1, `Cùng mệnh ${ha} (${a.napAm} – ${b.napAm}).`)
  else if (SINH[ha] === hb) them('Ngũ hành', 'Tương sinh', 2, `${ha} sinh ${hb}: người thứ nhất nâng đỡ người thứ hai.`)
  else if (SINH[hb] === ha) them('Ngũ hành', 'Tương sinh', 2, `${hb} sinh ${ha}: người thứ hai nâng đỡ người thứ nhất.`)
  else if (KHAC[ha] === hb) them('Ngũ hành', 'Tương khắc', -2, `${ha} khắc ${hb}: người thứ nhất lấn át người thứ hai.`)
  else them('Ngũ hành', 'Tương khắc', -2, `${hb} khắc ${ha}: người thứ hai lấn át người thứ nhất.`)
  // Cung phi
  if (a.quai && b.quai) {
    const dn = duNien(a.quai, b.quai)
    const [d, y] = DU_NIEN_Y[dn]
    them('Cung phi', dn, d, `${a.quai} (${a.nhom}) gặp ${b.quai} (${b.nhom}): ${y}.`)
  }
  const tong = muc.reduce((s, m) => s + m.diem, 0)
  const ket = tong >= 4 ? ['Rất hợp', 'emerald'] : tong >= 2 ? ['Hợp', 'emerald'] : tong >= 0 ? ['Trung bình', 'amber'] : tong >= -2 ? ['Kém hợp', 'rose'] : ['Xung khắc', 'rose']
  return { muc, tong, ket: ket[0], mau: ket[1] }
}

// Nhóm tuổi theo địa chi cho một người
export function nhomTuoi(chi) {
  const tamHop = TAM_HOP.find((g) => g.includes(chi)).filter((z) => z !== chi)
  const lucHop = LUC_HOP.find((p) => p.includes(chi)).find((z) => z !== chi)
  const xung = (chi + 6) % 12
  const hai = LUC_HAI.find((p) => p.includes(chi)).find((z) => z !== chi)
  const hinh = [...new Set(HINH.filter((p) => p.includes(chi)).map((p) => p.find((z) => z !== chi)))]
  const tuHanh = [chi % 3 === 2 ? [2, 8, 5, 11] : chi % 3 === 0 ? [0, 6, 3, 9] : [4, 10, 1, 7]][0]
  return { tamHop, lucHop, xung, hai, hinh, tuHanhXung: tuHanh, tuHinh: TU_HINH.includes(chi) }
}
