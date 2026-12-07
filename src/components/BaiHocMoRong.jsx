import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BAI_HOC_MO_RONG } from '../data/baiHocMoRong'

// Phần "Đào sâu" của một bài học: nguyên văn kinh điển, giảng sâu, hiểu lầm hay gặp, câu hỏi tự ngẫm, học tiếp.
export default function BaiHocMoRong({ day }) {
  const d = BAI_HOC_MO_RONG[day]
  const [phienAm, setPhienAm] = useState(true)
  if (!d) return null
  const h2 = 'text-xs font-bold uppercase tracking-wider mb-3'

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 pt-2">
        <div className="h-px flex-1 bg-gray-200 dark:bg-dark-border" />
        <span className="text-sm font-display font-bold text-gray-700 dark:text-gray-200">📚 Đào sâu</span>
        <div className="h-px flex-1 bg-gray-200 dark:bg-dark-border" />
      </div>

      {d.nguyenVan?.length > 0 && (
        <section className="card p-5 border-l-4 border-amber-400">
          <div className="flex items-center justify-between mb-3">
            <h2 className={`${h2} text-amber-600 dark:text-amber-400 mb-0`}>📜 Nguyên văn</h2>
            <button onClick={() => setPhienAm((v) => !v)} className="text-xs text-gray-400 hover:text-primary">
              {phienAm ? 'Ẩn phiên âm' : 'Hiện phiên âm'}
            </button>
          </div>
          <div className="space-y-5">
            {d.nguyenVan.map((q, i) => (
              <figure key={i} className="space-y-1.5">
                <blockquote className="text-lg leading-relaxed text-gray-900 dark:text-gray-100 font-medium" lang="zh-Hant">{q.hanzi}</blockquote>
                {phienAm && <p className="text-sm italic text-gray-500 dark:text-gray-400">{q.hanviet}</p>}
                <p className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">{q.dich}</p>
                <figcaption className="text-xs text-gray-400">
                  — {q.link ? <Link to={q.link} className="text-primary hover:underline">{q.nguon}</Link> : q.nguon}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {d.phan?.map((p, i) => (
        <section key={i} className="card p-5">
          <h2 className="font-display font-bold text-gray-900 dark:text-gray-100 mb-2">{p.tieuDe}</h2>
          <div className="space-y-2.5">
            {p.noiDung.map((t, j) => <p key={j} className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">{t}</p>)}
          </div>
        </section>
      ))}

      {d.hieuLam?.length > 0 && (
        <section className="card p-5 bg-rose-50/60 dark:bg-rose-900/10">
          <h2 className={`${h2} text-rose-600 dark:text-rose-400`}>⚠️ Hiểu lầm hay gặp</h2>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300 list-disc pl-5">
            {d.hieuLam.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </section>
      )}

      {d.tuNgam?.length > 0 && (
        <section className="card p-5 bg-sky-50/60 dark:bg-sky-900/10">
          <h2 className={`${h2} text-sky-600 dark:text-sky-400`}>🤔 Câu hỏi tự ngẫm</h2>
          <ol className="space-y-2 text-sm text-gray-700 dark:text-gray-300 list-decimal pl-5">
            {d.tuNgam.map((t, i) => <li key={i}>{t}</li>)}
          </ol>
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
