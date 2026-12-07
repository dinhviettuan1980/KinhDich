// Sao hạn (Cửu diệu), Tam tai, Kim lâu, Hoang ốc theo tuổi âm — tục lệ phổ biến ở Việt Nam.
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi']
const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý']
export const canChi = (y) => `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`

// Chu kỳ 9 năm, bắt đầu từ tuổi 10 (cũng là 1, 19, 28…)
const SAO_NAM = ['La Hầu', 'Thổ Tú', 'Thuỷ Diệu', 'Thái Bạch', 'Thái Dương', 'Vân Hớn', 'Kế Đô', 'Thái Âm', 'Mộc Đức']
const SAO_NU = ['Kế Đô', 'Vân Hớn', 'Mộc Đức', 'Thái Âm', 'Thổ Tú', 'La Hầu', 'Thái Dương', 'Thái Bạch', 'Thuỷ Diệu']
export const SAO_Y = {
  'Thái Dương': { loai: 'tot', y: 'Sao tốt (mặt trời): công danh, tài lộc hanh thông, nhất là với nam; tháng 6, 10 tốt nhất.', ngay: 27 },
  'Thái Âm': { loai: 'tot', y: 'Sao tốt (mặt trăng): danh lợi, hỷ sự, hợp với nữ; tháng 9 tốt, nữ nên cẩn thận sức khoẻ khi sinh nở.', ngay: 26 },
  'Mộc Đức': { loai: 'tot', y: 'Sao tốt: an khang, hỷ sự, tình cảm thuận; lưu ý mắt và máu huyết vào tháng 10, Chạp.', ngay: 25 },
  'Thổ Tú': { loai: 'trung', y: 'Sao trung bình hơi xấu: dễ vướng tiểu nhân, thị phi, chuyện nhà cửa; tháng 4, 8 nên thận trọng.', ngay: 19 },
  'Thuỷ Diệu': { loai: 'trung', y: 'Sao phúc lộc nhưng kỵ sông nước, đi xa; nữ cẩn thận lời ăn tiếng nói; tháng 4, 8 kém.', ngay: 21 },
  'Vân Hớn': { loai: 'trung', y: 'Sao trung bình: dễ có chuyện kiện tụng, khẩu thiệt, sức khoẻ (tim, máu); tháng 2, 8 kém.', ngay: 29 },
  'La Hầu': { loai: 'xau', y: 'Sao xấu, nặng với nam: khẩu thiệt, quan sự, tai nạn, bệnh tật; tháng Giêng, tháng 7 kỵ nhất.', ngay: 8 },
  'Kế Đô': { loai: 'xau', y: 'Sao xấu, nặng với nữ: buồn phiền, ám muội, hao tài; tháng 3, 9 kỵ nhất.', ngay: 18 },
  'Thái Bạch': { loai: 'xau', y: 'Sao xấu về tiền bạc: hao tài, tiểu nhân, kiện tụng; tháng 5 kỵ nhất. “Thái Bạch quét sạch cửa nhà”.', ngay: 15 },
}
export function saoChieu(tuoi, laNam) {
  const i = (((tuoi - 10) % 9) + 9) % 9
  const ten = (laNam ? SAO_NAM : SAO_NU)[i]
  return { ten, ...SAO_Y[ten] }
}

// Tam tai: tuổi thuộc nhóm tam hợp nào thì gặp ba năm liền nhau
const TAM_TAI = [[8, 0, 4, [2, 3, 4]], [2, 6, 10, [8, 9, 10]], [11, 3, 7, [5, 6, 7]], [5, 9, 1, [11, 0, 1]]]
export function tamTai(namSinh, namXem) {
  const z = (namSinh + 8) % 12
  const nhom = TAM_TAI.find((g) => g.slice(0, 3).includes(z))
  const chiXem = (namXem + 8) % 12
  const idx = nhom[3].indexOf(chiXem)
  return { nhom: nhom.slice(0, 3).map((x) => CHI[x]), cacNam: nhom[3].map((x) => CHI[x]), pham: idx >= 0, thu: idx + 1 }
}

// Kim lâu: tuổi âm chia 9 dư 1, 3, 6, 8
const KIM_LAU = { 1: ['Kim lâu thân', 'hại bản thân'], 3: ['Kim lâu thê', 'hại vợ (hoặc chồng)'], 6: ['Kim lâu tử', 'hại con cái'], 8: ['Kim lâu lục súc', 'hại vật nuôi, tài sản'] }
export function kimLau(tuoi) {
  const r = tuoi % 9 || 9
  return KIM_LAU[r] ? { pham: true, ten: KIM_LAU[r][0], y: KIM_LAU[r][1], du: r } : { pham: false, du: r }
}

// Hoang ốc: tuổi âm chia 6
const HOANG_OC = [
  ['Nhất Cát', true, 'tốt, làm nhà yên ổn'], ['Nhì Nghi', true, 'tốt, nhà cửa hưng vượng'], ['Tam Địa Sát', false, 'xấu, dễ bệnh tật'],
  ['Tứ Tấn Tài', true, 'tốt, tiền tài vào'], ['Ngũ Thọ Tử', false, 'xấu, kỵ sinh tử biệt ly'], ['Lục Hoang Ốc', false, 'xấu, nhà khó thành, hoang vắng'],
]
export function hoangOc(tuoi) {
  const [ten, tot, y] = HOANG_OC[(tuoi - 1) % 6]
  return { ten, tot, y }
}

export function xemNam(namSinh, laNam, namXem) {
  const tuoi = namXem - namSinh + 1
  return { namXem, canChiXem: canChi(namXem), tuoi, sao: saoChieu(tuoi, laNam), tamTai: tamTai(namSinh, namXem), kimLau: kimLau(tuoi), hoangOc: hoangOc(tuoi) }
}
