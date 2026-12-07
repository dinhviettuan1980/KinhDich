// Cỡ chữ toàn trang: đổi font-size gốc của <html>, mọi kích thước Tailwind (rem) co giãn theo.
export const MUC_CO_CHU = [87.5, 100, 112.5, 125, 137.5, 150]
const KEY = 'kd_font_size'

export function layCoChu() {
  const v = Number(localStorage.getItem(KEY))
  return MUC_CO_CHU.includes(v) ? v : 100
}

export function datCoChu(v) {
  document.documentElement.style.fontSize = v === 100 ? '' : `${v}%`
  if (v === 100) localStorage.removeItem(KEY)
  else localStorage.setItem(KEY, String(v))
}
