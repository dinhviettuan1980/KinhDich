import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HAN_TU_MO_RONG } from '../data/hanTuMoRong'
import { HAN_TU_TRICH } from '../data/hanTuTrich'
import { getHexagramById } from '../data/hexagrams'

const tenQue = (so) => getHexagramById(so)?.name

// Phần bổ sung cho trang chi tiết một Hán tự: cấu tạo, từ Hán Việt, chữ trong Kinh Dịch, kinh văn có chữ.
// coSan: backend đã có kinhDichContext / lifeExample thì không lặp lại.
export default function HanTuMoRong({ id, coSan = {} }) {
  const d = HAN_TU_MO_RONG[id] || {}
  const t = HAN_TU_TRICH[id] || {}
  const [phienAm, setPhienAm] = useState(false)
  const h2 = 'text-[10px] font-bold uppercase tracking-widest mb-3'

  return (
    <>
      {(d.ct || d.bo) && (
        <div className="card p-5">
          <div className={`${h2} text-violet-600/70`}>✍️ Cấu tạo chữ</div>
          {d.bo && <p className="text-sm text-gray-500 dark:text-gray-400 mb-1.5">Bộ thủ: <span className="font-medium text-gray-800 dark:text-gray-100">{d.bo}</span></p>}
          {d.ct && <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{d.ct}</p>}
          {d.tu?.length > 0 && (
            <div className="mt-3">
              <div className="text-xs text-gray-400 mb-1.5">Gặp trong từ Hán Việt</div>
              <div className="flex flex-wrap gap-1.5">
                {d.tu.map((w) => <span key={w} className="text-xs px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-300">{w}</span>)}
              </div>
            </div>
          )}
        </div>
      )}

      {d.y && !coSan.kinhDichContext && (
        <div className="card p-5">
          <div className={`${h2} text-amber-600/70`}>☯ Trong Kinh Dịch</div>
          <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{d.y}</p>
        </div>
      )}
      {d.doi && !coSan.lifeExample && (
        <div className="card p-4">
          <div className={`${h2} text-emerald-600/70 mb-2`}>🌱 Cuộc sống</div>
          <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{d.doi}</p>
        </div>
      )}
      {d.luuY && (
        <div className="card p-4 bg-rose-50/60 dark:bg-rose-900/10">
          <div className={`${h2} text-rose-600/70 mb-2`}>⚠️ Lưu ý</div>
          <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">{d.luuY}</p>
        </div>
      )}

      {(t.que?.length > 0 || t.trich?.length > 0) && (
        <div className="card p-5 border-l-4 border-amber-400">
          <div className="flex items-center justify-between mb-3">
            <div className={`${h2} text-amber-600/80 mb-0`}>📜 Trong kinh văn</div>
            {t.trich?.length > 0 && (
              <button onClick={() => setPhienAm((v) => !v)} className="text-xs text-gray-400 hover:text-primary">
                {phienAm ? 'Ẩn phiên âm' : 'Hiện phiên âm'}
              </button>
            )}
          </div>
          {t.que?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              <span className="text-xs text-gray-400 mr-1">Quẻ mang chữ này:</span>
              {t.que.map((so) => (
                <Link key={so} to={`/chu-dich/que/${so}`} className="text-xs px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:underline">
                  {so}. {tenQue(so) || 'Quẻ'}
                </Link>
              ))}
            </div>
          )}
          <div className="space-y-4">
            {t.trich?.map((q, i) => (
              <figure key={i} className="space-y-1">
                <blockquote className="text-base leading-relaxed text-gray-900 dark:text-gray-100" lang="zh-Hant" style={{ fontFamily: 'serif' }}>{q.hanzi}</blockquote>
                {phienAm && <p className="text-xs italic text-gray-500 dark:text-gray-400">{q.hanviet}</p>}
                <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{q.dich}</p>
                <figcaption className="text-xs text-gray-400">— <Link to={q.link} className="text-primary hover:underline">{q.nguon}</Link></figcaption>
              </figure>
            ))}
          </div>
          {t.soLan > 0 && (
            <p className="text-xs text-gray-400 mt-3">Chữ này có mặt trong {t.soLan} câu của 64 quẻ, Hệ Từ và Văn Ngôn (tính theo dữ liệu trong app).</p>
          )}
        </div>
      )}
    </>
  )
}
