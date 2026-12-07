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

// ---------------- Thần sát ----------------
// Thiên Ất quý nhân theo can ngày: "Giáp Mậu Canh ngưu dương, Ất Kỷ thử hầu hương,
// Bính Đinh trư kê vị, Nhâm Quý thố xà tàng, Lục Tân phùng mã hổ"
const QUY_NHAN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [2, 6], [3, 5], [3, 5]]
const VAN_XUONG = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3]
const LOC = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0]
const DUONG_NHAN = { 0: 3, 2: 6, 4: 6, 6: 9, 8: 0 }
// Theo nhóm tam hợp của chi (năm hoặc ngày): nhóm = z % 4 → Thân Tý Thìn(0), Tỵ Dậu Sửu(1), Dần Ngọ Tuất(2), Hợi Mão Mùi(3)
const DICH_MA = [2, 11, 8, 5], DAO_HOA = [9, 6, 3, 0], HOA_CAI = [4, 1, 10, 7], KIEP_SAT = [5, 2, 11, 8]
const KHOI_CUONG = ['Canh Thìn', 'Canh Tuất', 'Nhâm Thìn', 'Mậu Tuất']

export const THAN_SAT_Y = {
  'Thiên Ất quý nhân': 'Cát thần hàng đầu: gặp khó có người giúp, được quý nhân nâng đỡ, hoá giải hung sự.',
  'Văn Xương': 'Thông minh, ham học, giỏi chữ nghĩa, thi cử thuận.',
  'Lộc thần': 'Can ngày có "lộc" ở chi (Lâm quan): có gốc rễ, tự lập, cơm áo đủ đầy.',
  'Dương nhận': 'Can dương quá vượng ở chi (Đế vượng): cương mãnh, quyết đoán, dễ nóng nảy, va chạm; cần Quan Sát chế.',
  'Dịch mã': 'Di chuyển, thay đổi, đi xa, bôn ba; gặp cát thì thăng tiến nhờ đổi chỗ.',
  'Đào hoa': 'Duyên dáng, có sức hút, giao thiệp rộng, nghệ thuật; nhiều thì dễ vướng chuyện tình cảm.',
  'Hoa cái': 'Thiên hướng nghệ thuật, tôn giáo, triết học; thích yên tĩnh, đôi khi cô độc.',
  'Kiếp sát': 'Hung thần: dễ gặp tổn thất, tranh đoạt bất ngờ; nếu có cát thần đi kèm thì thành người mưu lược, quyết liệt.',
  'Khôi Cương': 'Trụ ngày là Canh Thìn, Canh Tuất, Nhâm Thìn hoặc Mậu Tuất: tính cương cường, thông minh, có uy; kỵ gặp xung phá.',
}

export function thanSat(r) {
  const n = r.nhat, tru = r.tru, kq = []
  const tim = (ten, chi, goc) => {
    const o = tru.filter((p) => p.z === chi).map((p) => p.ten)
    if (o.length) kq.push({ ten, chi: CHI[chi], tru: o, goc })
  }
  QUY_NHAN[n].forEach((z) => tim('Thiên Ất quý nhân', z, 'can ngày'))
  tim('Văn Xương', VAN_XUONG[n], 'can ngày')
  tim('Lộc thần', LOC[n], 'can ngày')
  if (n in DUONG_NHAN) tim('Dương nhận', DUONG_NHAN[n], 'can ngày')
  for (const [goc, z0] of [['chi năm', tru[0].z], ['chi ngày', tru[2].z]]) {
    const g = z0 % 4
    tim('Dịch mã', DICH_MA[g], goc); tim('Đào hoa', DAO_HOA[g], goc)
    tim('Hoa cái', HOA_CAI[g], goc); tim('Kiếp sát', KIEP_SAT[g], goc)
  }
  if (KHOI_CUONG.includes(`${tru[2].can} ${tru[2].chi}`)) kq.push({ ten: 'Khôi Cương', chi: tru[2].chi, tru: ['Ngày'], goc: 'trụ ngày' })
  // Gộp trùng (cùng sao, cùng chi, tính từ cả năm lẫn ngày)
  const gop = new Map()
  for (const x of kq) {
    const k = x.ten + x.chi
    if (gop.has(k)) { const y = gop.get(k); if (!y.goc.includes(x.goc)) y.goc += ', ' + x.goc } else gop.set(k, { ...x })
  }
  return [...gop.values()]
}

// ---------------- Quan hệ can chi ----------------
const HOP_HOA = ['Thổ', 'Kim', 'Thuỷ', 'Mộc', 'Hoả'] // Giáp-Kỷ, Ất-Canh, Bính-Tân, Đinh-Nhâm, Mậu-Quý
const lucHopHoa = (a, b) => ({ '0-1': 'Thổ', '2-11': 'Mộc', '3-10': 'Hoả', '4-9': 'Kim', '5-8': 'Thuỷ', '6-7': 'Hoả/Thổ' })[`${Math.min(a, b)}-${Math.max(a, b)}`]
const TAM_HOP = [[[8, 0, 4], 'Thuỷ'], [[5, 9, 1], 'Kim'], [[2, 6, 10], 'Hoả'], [[11, 3, 7], 'Mộc']]
const TAM_HOI = [[[2, 3, 4], 'Mộc', 'Đông'], [[5, 6, 7], 'Hoả', 'Nam'], [[8, 9, 10], 'Kim', 'Tây'], [[11, 0, 1], 'Thuỷ', 'Bắc']]
const PHA = ['0-9', '3-6', '5-8', '2-11', '1-4', '7-10']

export const QUAN_HE_Y = {
  'Ngũ hợp': 'Hai can hợp nhau: gắn bó, kéo nhau lại; có thể "hợp hoá" thành hành mới nếu lệnh tháng trợ.',
  'Can xung': 'Hai can cách 7 ngôi (dương khắc dương, âm khắc âm): va chạm, giằng co trong việc thể hiện ra ngoài.',
  'Lục hợp': 'Hai chi hợp: hoà thuận, có người giúp, việc dễ kết nối.',
  'Lục xung': 'Hai chi đối nhau: biến động, thay đổi, chia lìa; xung trụ ngày–tháng hay trụ năm–ngày thường được chú ý nhất.',
  'Lục hại': 'Hai chi hại nhau (vì xung phá chi hợp của nhau): ngấm ngầm tổn hại, hiểu lầm, thị phi.',
  'Tương phá': 'Hai chi phá nhau: việc dễ dở dang, hao tổn nhỏ.',
  'Tam hình': 'Hình phạt: Dần–Tỵ–Thân (vô ân), Sửu–Tuất–Mùi (cậy thế), Tý–Mão (vô lễ). Dễ kiện tụng, va chạm, tai nạn nhỏ.',
  'Tự hình': 'Thìn, Ngọ, Dậu, Hợi gặp chính nó: tự làm khó mình, nội tâm giằng co.',
  'Tam hợp cục': 'Ba chi hợp thành một cục ngũ hành mạnh, làm hành đó nổi trội trong lá số.',
  'Bán hợp': 'Hai trong ba chi của tam hợp (có chi giữa): lực hợp nửa phần.',
  'Tam hội': 'Ba chi cùng phương hội lại: lực ngũ hành rất mạnh, mạnh hơn tam hợp.',
}

// ds: [{ten, c, z}] — các trụ cần xét (có thể thêm đại vận, lưu niên)
export function quanHe(ds) {
  const kq = []
  const them = (loai, tru, chu, hoa) => kq.push({ loai, tru, chu, hoa })
  for (let i = 0; i < ds.length; i++) for (let j = i + 1; j < ds.length; j++) {
    const a = ds[i], b = ds[j], tr = [a.ten, b.ten]
    const dc = (b.c - a.c + 10) % 10, dz = (b.z - a.z + 12) % 12
    if (dc === 5) them('Ngũ hợp', tr, `${CAN[a.c]}–${CAN[b.c]}`, HOP_HOA[Math.min(a.c, b.c) % 5])
    if (dc === 6 || dc === 4) { const lo = Math.min(a.c, b.c), hi = Math.max(a.c, b.c); if (hi - lo === 6 && lo < 4) them('Can xung', tr, `${CAN[a.c]}–${CAN[b.c]}`) }
    if ((a.z + b.z) % 12 === 1) them('Lục hợp', tr, `${CHI[a.z]}–${CHI[b.z]}`, lucHopHoa(a.z, b.z))
    if (dz === 6) them('Lục xung', tr, `${CHI[a.z]}–${CHI[b.z]}`)
    if ((a.z + b.z) % 12 === 7) them('Lục hại', tr, `${CHI[a.z]}–${CHI[b.z]}`)
    if (PHA.includes(`${Math.min(a.z, b.z)}-${Math.max(a.z, b.z)}`)) them('Tương phá', tr, `${CHI[a.z]}–${CHI[b.z]}`)
    if (a.z === b.z && [4, 6, 9, 11].includes(a.z)) them('Tự hình', tr, `${CHI[a.z]}–${CHI[b.z]}`)
    const cap = [a.z, b.z].sort((x, y) => x - y).join('-')
    if (cap === '0-3') them('Tam hình', tr, 'Tý–Mão (vô lễ)')
  }
  // Hình ba chi và tam hợp / tam hội
  const co = (z) => ds.filter((p) => p.z === z).map((p) => p.ten)
  for (const [bo, ten] of [[[2, 5, 8], 'Dần–Tỵ–Thân (vô ân)'], [[1, 10, 7], 'Sửu–Tuất–Mùi (cậy thế)']]) {
    const g = bo.filter((z) => co(z).length)
    if (g.length >= 2) them('Tam hình', g.flatMap(co), g.length === 3 ? ten : `${g.map((z) => CHI[z]).join('–')} (thuộc ${ten.split(' ')[0]})`)
  }
  for (const [bo, hanh] of TAM_HOP) {
    const g = bo.filter((z) => co(z).length)
    if (g.length === 3) them('Tam hợp cục', g.flatMap(co), bo.map((z) => CHI[z]).join('–'), hanh)
    else if (g.length === 2 && g.includes(bo[1])) them('Bán hợp', g.flatMap(co), g.map((z) => CHI[z]).join('–'), hanh)
  }
  for (const [bo, hanh, phuong] of TAM_HOI) {
    if (bo.every((z) => co(z).length)) them('Tam hội', bo.flatMap(co), `${bo.map((z) => CHI[z]).join('–')} (phương ${phuong})`, hanh)
  }
  return kq
}

// ---------------- Thập nhị trường sinh ----------------
export const TRUONG_SINH = ['Trường sinh', 'Mộc dục', 'Quan đới', 'Lâm quan', 'Đế vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng']
// Chi khởi Trường sinh của 10 can (Mậu theo Bính, Kỷ theo Đinh); can dương đi thuận, can âm đi nghịch
const KHOI_TS = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3]
export const truongSinh = (c, z) => TRUONG_SINH[c % 2 === 0 ? (z - KHOI_TS[c] + 12) % 12 : (KHOI_TS[c] - z + 12) % 12]
export const TRUONG_SINH_Y = {
  'Trường sinh': 'mới sinh, có sức sống, được nuôi dưỡng',
  'Mộc dục': 'tắm gội, non nớt, dễ dao động',
  'Quan đới': 'đội mũ, trưởng thành dần',
  'Lâm quan': 'ra làm việc, tự lập (cũng là Lộc)',
  'Đế vượng': 'cực thịnh',
  'Suy': 'bắt đầu yếu',
  'Bệnh': 'yếu',
  'Tử': 'hết lực',
  'Mộ': 'thu tàng, cất giữ (kho)',
  'Tuyệt': 'đứt khí, yếu nhất',
  'Thai': 'khí mới hình thành',
  'Dưỡng': 'được nuôi trong bụng mẹ, chờ sinh',
}

// ---------------- Cách cục theo Tử Bình chân thuyên ----------------
export const CACH_Y = {
  'Chính Quan': { nhom: 'cát', y: 'Kỷ luật, danh dự, hợp làm việc trong tổ chức.', hy: ['Chính Tài', 'Thiên Tài', 'Chính Ấn', 'Thiên Ấn'], ky: ['Thương Quan', 'Thất Sát'], ghi: 'Cần Tài sinh Quan, Ấn hộ Quan; kỵ Thương Quan khắc Quan, kỵ Thất Sát lẫn vào (Quan Sát hỗn tạp).' },
  'Thất Sát': { nhom: 'hung', y: 'Áp lực lớn, quyền uy, dám đương đầu; cần được chế phục mới thành.', hy: ['Thực Thần', 'Chính Ấn', 'Thiên Ấn'], ky: ['Chính Tài', 'Thiên Tài'], ghi: 'Hỷ Thực Thần chế Sát, hoặc Ấn hoá Sát; kỵ Tài sinh Sát khi không có chế.' },
  'Chính Tài': { nhom: 'cát', y: 'Thực tế, cần mẫn, trọng tài sản ổn định.', hy: ['Chính Quan', 'Thực Thần', 'Thương Quan'], ky: ['Tỷ Kiên', 'Kiếp Tài'], ghi: 'Hỷ Thực Thương sinh Tài, Tài vượng sinh Quan; kỵ Tỷ Kiếp đoạt Tài.' },
  'Thiên Tài': { nhom: 'cát', y: 'Nhạy kinh doanh, hào phóng, tiền đến đi nhanh.', hy: ['Chính Quan', 'Thực Thần', 'Thương Quan'], ky: ['Tỷ Kiên', 'Kiếp Tài'], ghi: 'Như Chính Tài: hỷ Thực Thương, Quan; kỵ Tỷ Kiếp.' },
  'Chính Ấn': { nhom: 'cát', y: 'Học vấn, nhân hậu, được che chở.', hy: ['Chính Quan', 'Thất Sát'], ky: ['Chính Tài', 'Thiên Tài'], ghi: 'Hỷ Quan Sát sinh Ấn; kỵ Tài phá Ấn (tham Tài hoại Ấn).' },
  'Thiên Ấn': { nhom: 'hung', y: 'Tư duy riêng, chuyên môn đặc biệt, huyền học.', hy: ['Chính Quan', 'Thất Sát', 'Chính Tài', 'Thiên Tài'], ky: ['Thực Thần'], ghi: 'Kiêu (Thiên Ấn) kỵ gặp Thực Thần (Kiêu đoạt Thực); dùng Tài chế Kiêu hoặc Quan Sát dẫn Kiêu.' },
  'Thực Thần': { nhom: 'cát', y: 'Hiền hoà, tài năng tự nhiên, biết hưởng thụ.', hy: ['Chính Tài', 'Thiên Tài'], ky: ['Thiên Ấn'], ghi: 'Hỷ Thực Thần sinh Tài; kỵ Kiêu Ấn đoạt Thực.' },
  'Thương Quan': { nhom: 'hung', y: 'Tài hoa, sắc sảo, phá cách; cần dẫn dắt đúng chỗ.', hy: ['Chính Ấn', 'Thiên Ấn', 'Chính Tài', 'Thiên Tài'], ky: ['Chính Quan'], ghi: 'Hỷ Thương Quan bội Ấn hoặc Thương Quan sinh Tài; kỵ gặp Chính Quan (Thương Quan kiến Quan).' },
  'Kiến Lộc': { nhom: 'trung', y: 'Lệnh tháng là Lộc của Nhật chủ: thân có gốc, tự lực cánh sinh.', hy: ['Chính Quan', 'Thất Sát', 'Chính Tài', 'Thiên Tài', 'Thực Thần', 'Thương Quan'], ky: [], ghi: 'Lộc không lấy làm cách; xét Tài, Quan, Sát, Thực Thương lộ ra để dùng. Không có thì thân vượng mà không chỗ phát huy.' },
  'Dương Nhận': { nhom: 'hung', y: 'Lệnh tháng là Dương nhận: cương mãnh, quyết liệt.', hy: ['Chính Quan', 'Thất Sát'], ky: [], ghi: 'Dương nhận cần Quan Sát chế (Nhận Sát tương tế là quý cách); không có chế thì dễ quá cương.' },
  'Nguyệt Kiếp': { nhom: 'trung', y: 'Lệnh tháng là Kiếp Tài của can âm: tự lập, dễ hao tài.', hy: ['Chính Quan', 'Thất Sát', 'Chính Tài', 'Thiên Tài', 'Thực Thần', 'Thương Quan'], ky: [], ghi: 'Như Kiến Lộc: tìm Tài, Quan, Sát, Thực Thương lộ ra để dùng.' },
}

export function cachCuc(r) {
  const n = r.nhat, thang = r.tru[1]
  const lo = [r.tru[0], r.tru[1], r.tru[3]] // can lộ (trừ Nhật chủ)
  const loThan = lo.map((p) => ({ tru: p.ten, can: p.can, than: thapThan(n, p.c) }))
  const tang = TANG_CAN[thang.z]
  let ten, ly
  if (thang.z === LOC[n]) { ten = 'Kiến Lộc'; ly = `Lệnh tháng ${thang.chi} là Lộc (Lâm quan) của ${CAN[n]}.` }
  else if (n % 2 === 0 && thang.z === DUONG_NHAN[n]) { ten = 'Dương Nhận'; ly = `Lệnh tháng ${thang.chi} là Dương nhận (Đế vượng) của ${CAN[n]}.` }
  else {
    const thau = tang.filter((t) => lo.some((p) => p.c === t && p.ten !== 'Ngày'))
    const chon = tang.find((t) => thau.includes(t) && !['Tỷ Kiên', 'Kiếp Tài'].includes(thapThan(n, t)))
    const t = chon ?? tang[0]
    ten = thapThan(n, t)
    if (ten === 'Kiếp Tài' || ten === 'Tỷ Kiên') { ten = 'Nguyệt Kiếp'; ly = `Chủ khí ${CAN[t]} của lệnh tháng ${thang.chi} là Tỷ Kiếp của Nhật chủ, không có can khác của tháng thấu ra.` }
    else if (chon != null && chon !== tang[0]) ly = `Chủ khí ${CAN[tang[0]]} của lệnh tháng ${thang.chi} không thấu (hoặc là Tỷ Kiếp); ${CAN[t]} tàng trong ${thang.chi} thấu lên can → lấy ${ten} làm cách.`
    else if (chon != null) ly = `Chủ khí ${CAN[t]} của lệnh tháng ${thang.chi} thấu lên can → ${ten} cách, cách rõ ràng.`
    else if (thau.length) ly = `Trong ${thang.chi} chỉ có ${thau.map((x) => CAN[x]).join(', ')} (Tỷ Kiếp) thấu lên can, không dùng làm cách; lấy chủ khí ${CAN[t]} (${ten}) làm cách.`
    else ly = `Các can tàng trong ${thang.chi} không thấu; lấy chủ khí ${CAN[t]} (${ten}) làm cách.`
  }
  const info = CACH_Y[ten]
  const hy = loThan.filter((x) => info.hy.includes(x.than))
  const ky = loThan.filter((x) => info.ky.includes(x.than))
  return { ten: `${ten} cách`, goc: ten, ly, ...info, loThan, coHy: hy, coKy: ky }
}
