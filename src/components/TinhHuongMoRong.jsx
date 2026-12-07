import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TINH_HUONG_MO_RONG } from '../data/tinhHuongMoRong'
import { TINH_HUONG_TRICH } from '../data/tinhHuongTrich'

// Phần "Đào sâu" của một tình huống, hiện sau khi người học đã chọn đáp án.
export default function TinhHuongMoRong({ id, options = [], correct }) {
  const d = TINH_HUONG_MO_RONG[id]
  const [phienAm, setPhienAm] = useState(false)
  if (!d) return null
  const h2 = 'text-xs font-bold uppercase tracking-wider mb-3'
  const trich = (d.trich || []).map((k) => TINH_HUONG_TRICH[k]).filter(Boolean)
  const sai = Object.entries(d.saiVi || {}).filter(([i]) => +i !== correct && options[+i])

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center gap-3 pt-2">
        <div className="h-px flex-1 bg-gray-200 dark:bg-dark-border" />
        <span className="text-sm font-display font-bold text-gray-700 dark:text-gray-200">📚 Đào sâu</span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-dark-border" />
      </div>

      {trich.length > 0 && (
        <section className="card p-5 border-l-4 border-amber-400">
          <div className="flex items-center justify-between mb-3">
            <h2 className={`${h2} text-amber-600 dark:text-amber-400 mb-0`}>📜 Kinh văn soi chiếu</h2>
            <button onClick={() => setPhienAm((v) => !v)} className="text-xs text-gray-400 hover:text-primary">
              {phienAm ? 'Ẩn phiên âm' : 'Hiện phiên âm'}
            </button>
          </div>
          <div className="space-y-5">
            {trich.map((q, i) => (
              <figure key={i} className="space-y-1.5">
                <blockquote className="text-lg leading-relaxed text-gray-900 dark:text-gray-100 font-medium" lang="zh-Hant">{q.hanzi}</blockquote>
                {phienAm && <p className="text-sm italic text-gray-500 dark:text-gray-400">{q.hanviet}</p>}
                <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">{q.dich}</p>
                <figcaption className="text-xs text-gray-400">
                  — <Link to={q.link} className="text-primary hover:underline">{q.nguon}</Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="card p-5">
        <h2 className="font-display font-bold text-gray-900 dark:text-gray-100 mb-2">Phân tích</h2>
        <div className="space-y-2.5">
          {d.phanTich.map((t, i) => <p key={i} className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">{t}</p>)}
        </div>
      </section>

      {sai.length > 0 && (
        <section className="card p-5 bg-rose-50/60 dark:bg-rose-900/10">
          <h2 className={`${h2} text-rose-600 dark:text-rose-400`}>✗ Vì sao các phương án khác chưa đúng</h2>
          <ul className="space-y-3">
            {sai.map(([i, t]) => (
              <li key={i} className="text-sm">
                <div className="font-medium text-gray-800 dark:text-gray-100">
                  <span className="font-mono text-gray-400 mr-1.5">{String.fromCharCode(65 + +i)}.</span>{options[+i]}
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-0.5 pl-5">{t}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {d.lamGi?.length > 0 && (
        <section className="card p-5 bg-emerald-50/60 dark:bg-emerald-900/10">
          <h2 className={`${h2} text-emerald-600 dark:text-emerald-400`}>🛠 Nên làm gì cụ thể</h2>
          <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300 list-decimal pl-5">
            {d.lamGi.map((t, i) => <li key={i}>{t}</li>)}
          </ol>
        </section>
      )}

      {d.tuNgam && (
        <section className="card p-5 bg-sky-50/60 dark:bg-sky-900/10">
          <h2 className={`${h2} text-sky-600 dark:text-sky-400`}>🤔 Tự ngẫm</h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">{d.tuNgam}</p>
        </section>
      )}

      {d.hocTiep?.length > 0 && (
        <section className="card p-5">
          <h2 className={`${h2} text-gray-400 dark:text-gray-500`}>🔗 Học tiếp</h2>
          <div className="flex flex-col gap-1.5">
            {d.hocTiep.map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-primary hover:underline">→ {l.label}</Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
