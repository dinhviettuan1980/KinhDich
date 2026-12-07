// Sinh src/data/tinhHuongTrich.js từ dữ liệu chu-dich, theo các khoá trich trong tinhHuongMoRong.js
import fs from 'fs'; import path from 'path'
const root = process.argv[2] || '.'  // chạy: node scripts/sinh-trich-tinh-huong.mjs
const D = path.join(root, 'src/data/chu-dich')
const J = (f) => JSON.parse(fs.readFileSync(path.join(D, f), 'utf8'))
const src = fs.readFileSync(path.join(root, 'src/data/tinhHuongMoRong.js'), 'utf8')
const keys = [...new Set([...src.matchAll(/trich: \[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1])))]
const out = {}
for (const k of keys) {
  const [kind, a, b] = k.split(':')
  let u, nguon, link
  if (kind === 'que') {
    const h = J(`hexagram-${a.padStart(2, '0')}.json`)
    const ten = `Quẻ ${h.hanviet} (${h.id})`
    link = `/chu-dich/que/${h.id}`
    if (b === 'thoan') { u = h.thoanTruyen; nguon = `${ten}, Thoán truyện` }
    else if (b === 'judg') { u = h.judgment; nguon = `${ten}, lời quẻ (Thoán từ)` }
    else if (b === 'daTuong') { u = h.daTuong; nguon = `${ten}, Đại Tượng truyện` }
    else if (b.startsWith('yao')) { const y = h.yao[+b.slice(3) - 1]; u = y; nguon = `${ten}, hào ${y.name}` }
  } else if (kind === 'hetu') {
    const [pk, n] = a.split('-')
    const t = J('he-tu.json'); const part = t.parts.find((p) => p.key === pk); const c = part.chapters.find((c) => c.n === +n)
    u = c.units.find((x) => x.hanzi.includes(b))
    nguon = `Hệ Từ ${pk === 'thuong' ? 'thượng' : 'hạ'} truyện, chương ${n}`; link = `/chu-dich/he-tu#${a}`
  } else if (kind === 'vanngon') {
    const v = J('van-ngon.json')
    for (const q of ['1', '2']) for (const s of v[q].sections) for (const x of s.units) if (x.hanzi.includes(a)) { u = x; nguon = `Văn Ngôn truyện, quẻ ${q === '1' ? 'Càn' : 'Khôn'}`; link = `/chu-dich/que/${q}` }
  }
  if (!u) throw new Error('Không tìm thấy ' + k)
  out[k] = { hanzi: u.hanzi, hanviet: u.hanviet, dich: u.translation || u.dich, nguon, link }
}
const body = `// TỰ SINH từ src/data/chu-dich (he-tu.json, van-ngon.json, hexagram-XX.json) theo các khoá trich
// trong tinhHuongMoRong.js. Đừng sửa tay: sửa dữ liệu gốc rồi sinh lại.
export const TINH_HUONG_TRICH = ${JSON.stringify(out, null, 2)}\n`
fs.writeFileSync(path.join(root, 'src/data/tinhHuongTrich.js'), body)
console.log(Object.keys(out).length, 'trích dẫn'); for (const [k, v] of Object.entries(out)) console.log(k, '→', v.nguon)
