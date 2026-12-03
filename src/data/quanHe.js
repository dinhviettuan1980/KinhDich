// Quan hệ giữa các quẻ (Hỗ / Thác / Tống), vị trí hào (chính, trung, ứng, tỷ)
// và quy tắc đọc quẻ khi gieo theo Chu Hy (易學啟蒙 · 考變占).
// Quy ước: mảng 6 bit, index 0 = hào 1 (dưới cùng), 1 = dương, 0 = âm.
import { identifyTrigram, lookupHexagram } from './hexagrams.js'

const toVals = (bits) => bits.map((b) => (b ? 7 : 8))

export function bitsToId(bits) {
  return lookupHexagram(identifyTrigram(toVals(bits.slice(3, 6))), identifyTrigram(toVals(bits.slice(0, 3))))
}

const BITS_BY_ID = (() => {
  const m = {}
  for (let n = 0; n < 64; n++) {
    const bits = [0, 1, 2, 3, 4, 5].map((i) => (n >> i) & 1)
    m[bitsToId(bits)] = bits
  }
  return m
})()

export function idToBits(id) {
  return BITS_BY_ID[Number(id)]
}

// Hỗ quái (互卦): hào 2-3-4 làm hạ quái, hào 3-4-5 làm thượng quái — "quẻ ẩn bên trong".
export function hoQuai(id) {
  const b = idToBits(id)
  return bitsToId([b[1], b[2], b[3], b[2], b[3], b[4]])
}

// Thác quái (錯卦, còn gọi Bàng thông / quẻ đối): đổi âm↔dương cả 6 hào — "mặt trái".
export function thacQuai(id) {
  return bitsToId(idToBits(id).map((x) => 1 - x))
}

// Tống quái (綜卦, còn gọi Phản quái / quẻ ngược): lật ngược 180° — "nhìn từ phía bên kia".
export function tongQuai(id) {
  return bitsToId([...idToBits(id)].reverse())
}

// Phân tích vị trí 1 hào (pos 1..6) trong quẻ.
export function phanTichHao(id, pos) {
  const b = idToBits(id)
  const yang = b[pos - 1] === 1
  const dangVi = yang === (pos % 2 === 1) // dương ở vị lẻ, âm ở vị chẵn
  const trung = pos === 2 || pos === 5
  const ungPos = pos <= 3 ? pos + 3 : pos - 3
  const coUng = b[ungPos - 1] !== b[pos - 1] // một âm một dương mới "ứng"
  // Tỷ: hào kề trên/dưới khác tính chất thì "tương tỷ" (gần gũi, nâng đỡ nhau)
  const ty = [pos - 1, pos + 1].filter((p) => p >= 1 && p <= 6 && b[p - 1] !== b[pos - 1])
  return { yang, dangVi, trung, ungPos, coUng, ty }
}

// Quy tắc đọc quẻ theo số hào động — Chu Hy, Dịch học khải mông, thiên Khảo biến chiêm.
// Trả về { rule, steps: [{hex, kind: 'judgment'|'yao', yao?, main?}] }
export function cachDocQue(origId, changedId, movingLines) {
  const n = movingLines.length
  const all = [1, 2, 3, 4, 5, 6]
  const still = all.filter((p) => !movingLines.includes(p))
  if (n === 0)
    return {
      rule: 'Không có hào động → đọc Thoán từ (lời quẻ) của quẻ chính.',
      steps: [{ hex: origId, kind: 'judgment', main: true }],
    }
  if (n === 1)
    return {
      rule: '1 hào động → đọc lời của chính hào động đó trong quẻ chính.',
      steps: [{ hex: origId, kind: 'yao', yao: movingLines[0], main: true }],
    }
  if (n === 2) {
    const [lo, hi] = [...movingLines].sort((a, b) => a - b)
    return {
      rule: '2 hào động → đọc lời 2 hào động của quẻ chính, lấy hào ở trên làm chủ.',
      steps: [
        { hex: origId, kind: 'yao', yao: hi, main: true },
        { hex: origId, kind: 'yao', yao: lo },
      ],
    }
  }
  if (n === 3)
    return {
      rule: '3 hào động → đọc Thoán từ của cả quẻ chính và quẻ biến; quẻ chính là "trinh" (gốc, hiện tại), quẻ biến là "hối" (chiều hướng sắp tới).',
      steps: [
        { hex: origId, kind: 'judgment', main: true },
        { hex: changedId, kind: 'judgment' },
      ],
    }
  if (n === 4 || n === 5) {
    const sorted = [...still].sort((a, b) => a - b)
    return {
      rule:
        n === 4
          ? '4 hào động → đọc lời 2 hào KHÔNG động của quẻ biến, lấy hào ở dưới làm chủ.'
          : '5 hào động → đọc lời hào KHÔNG động duy nhất của quẻ biến.',
      steps: sorted.map((p, i) => ({ hex: changedId, kind: 'yao', yao: p, main: i === 0 })),
    }
  }
  // n === 6
  if (origId === 1 || origId === 2)
    return {
      rule: `Cả 6 hào động ở quẻ ${origId === 1 ? 'Càn' : 'Khôn'} → đọc lời ${origId === 1 ? 'Dụng Cửu' : 'Dụng Lục'} (hào thứ 7 đặc biệt chỉ 2 quẻ này có).`,
      steps: [{ hex: origId, kind: 'yao', yao: 7, main: true }],
    }
  return {
    rule: 'Cả 6 hào động → đọc Thoán từ của quẻ biến.',
    steps: [{ hex: changedId, kind: 'judgment', main: true }],
  }
}
