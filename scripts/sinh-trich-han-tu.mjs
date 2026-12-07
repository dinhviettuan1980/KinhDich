// Sinh src/data/hanTuTrich.js: với mỗi chữ trong 200 Hán tự, tìm quẻ mang chữ ấy và tối đa 2 câu kinh văn có chữ ấy.
// Chạy: node scripts/sinh-trich-han-tu.mjs . ../kinhdichapi/src/data/hantu-seed.json
import fs from 'fs'; import path from 'path'
const [root = '.', seedPath = '../kinhdichapi/src/data/hantu-seed.json'] = process.argv.slice(2)
const D = path.join(root, 'src/data/chu-dich')
const J = (f) => JSON.parse(fs.readFileSync(path.join(D, f), 'utf8'))
const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'))
const H = Array.from({ length: 64 }, (_, i) => J(`hexagram-${String(i + 1).padStart(2, '0')}.json`))
const heTu = J('he-tu.json'), vanNgon = J('van-ngon.json')
const body = (s) => s.includes('：') ? s.slice(s.indexOf('：') + 1) : s
// nguồn ngắn, theo thứ tự ưu tiên
function* nguon(prefixOk) {
  for (const h of H) { const t = `Quẻ ${h.hanviet} (${h.id})`; yield { u: h.judgment, txt: body(h.judgment.hanzi), nguon: `${t}, lời quẻ`, link: `/chu-dich/que/${h.id}`, hex: h.id } }
  for (const h of H) { const t = `Quẻ ${h.hanviet} (${h.id})`; if (h.daTuong) yield { u: h.daTuong, txt: h.daTuong.hanzi, nguon: `${t}, Đại Tượng`, link: `/chu-dich/que/${h.id}`, hex: h.id } }
  for (const h of H) { const t = `Quẻ ${h.hanviet} (${h.id})`; for (const y of h.yao) yield { u: y, txt: prefixOk ? y.hanzi : body(y.hanzi), nguon: `${t}, hào ${y.name}`, link: `/chu-dich/que/${h.id}`, hex: h.id } }
  for (const p of heTu.parts) for (const c of p.chapters) for (const u of c.units) yield { u, txt: u.hanzi, nguon: `Hệ Từ ${p.key === 'thuong' ? 'thượng' : 'hạ'}, chương ${c.n}`, link: `/chu-dich/he-tu#${p.key}-${c.n}`, long: true }
  for (const h of H) { const t = `Quẻ ${h.hanviet} (${h.id})`; if (h.thoanTruyen) yield { u: h.thoanTruyen, txt: h.thoanTruyen.hanzi, nguon: `${t}, Thoán truyện`, link: `/chu-dich/que/${h.id}`, hex: h.id, long: true } }
  for (const q of ['1', '2']) for (const s of vanNgon[q].sections) for (const u of s.units) yield { u, txt: u.hanzi, nguon: `Văn Ngôn, quẻ ${q === '1' ? 'Càn' : 'Khôn'}`, link: `/chu-dich/que/${q}`, long: true }
}
// Trích dẫn chọn tay (thay cho kết quả tự tìm) khi câu tự tìm không tiêu biểu.
// Khoá: que:<số>:judg|daTuong|thoan|yao<n>  hoặc  hetu:<thuong|ha>-<chương>:<đoạn chữ Hán>
const CHON_TAY = {
  1: ['hetu:ha-2:易窮則變'],
  13: ['que:1:judg', 'que:1:daTuong'],
  187: ['hetu:ha-10:有天道焉'],
  190: ['hetu:thuong-11:河出圖'],
  191: ['hetu:thuong-11:河出圖'],
  192: ['hetu:ha-11:易之興也'],
}
function giai(k) {
  const [kind, a, b] = k.split(':')
  if (kind === 'que') {
    const h = H[+a - 1]; const t = `Quẻ ${h.hanviet} (${h.id})`; const link = `/chu-dich/que/${h.id}`
    if (b === 'judg') return { u: h.judgment, nguon: `${t}, lời quẻ`, link }
    if (b === 'daTuong') return { u: h.daTuong, nguon: `${t}, Đại Tượng`, link }
    if (b === 'thoan') return { u: h.thoanTruyen, nguon: `${t}, Thoán truyện`, link }
    const y = h.yao[+b.slice(3) - 1]; return { u: y, nguon: `${t}, hào ${y.name}`, link }
  }
  const [pk, n] = a.split('-'); const c = heTu.parts.find((p) => p.key === pk).chapters.find((c) => c.n === +n)
  return { u: c.units.find((x) => x.hanzi.includes(b)), nguon: `Hệ Từ ${pk === 'thuong' ? 'thượng' : 'hạ'}, chương ${n}`, link: `/chu-dich/he-tu#${a}` }
}
const out = {}
for (const c of seed) {
  const ch = c.char
  const que = H.filter((h) => h.hanzi.includes(ch)).map((h) => h.id).slice(0, 6)
  const prefixOk = ['九', '六', '初', '上'].includes(ch)
  const all = [...nguon(prefixOk)].filter((x) => x.txt.includes(ch) && (!x.long || x.u.hanzi.length <= 140))
  // ưu tiên lời quẻ của chính quẻ mang tên chữ ấy
  all.sort((a, b) => (que.includes(b.hex) && !b.long ? 1 : 0) - (que.includes(a.hex) && !a.long ? 1 : 0))
  let picked = []; const seen = new Set()
  for (const x of all) { if (picked.length >= 2) break; if (seen.has(x.link)) continue; seen.add(x.link); picked.push(x) }
  if (CHON_TAY[c.id]) picked = CHON_TAY[c.id].map(giai).map((x) => { if (!x.u) throw new Error('Không tìm thấy trích dẫn cho ' + c.id); return x })
  out[c.id] = {
    que,
    trich: picked.map((x) => ({ hanzi: x.u.hanzi, hanviet: x.u.hanviet, dich: x.u.translation || x.u.dich, nguon: x.nguon, link: x.link })),
    soLan: all.length,
  }
}
fs.writeFileSync(path.join(root, 'src/data/hanTuTrich.js'),
  `// TỰ SINH từ src/data/chu-dich (64 quẻ, Hệ Từ, Văn Ngôn) cho 200 Hán tự: que = các quẻ có chữ trong tên,\n// trich = tối đa 2 câu kinh văn chứa chữ, soLan = số câu chứa chữ. Đừng sửa tay.\nexport const HAN_TU_TRICH = ${JSON.stringify(out)}\n`)
for (const c of seed) { const o = out[c.id]; console.log(c.id, c.char, 'que', o.que.join(','), 'n', o.soLan, '|', o.trich.map((t) => t.nguon).join(' ; ')) }
