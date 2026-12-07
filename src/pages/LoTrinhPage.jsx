import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchProgress } from '../api'
import { useStore } from '../store'
import { LO_TRINH } from '../data/loTrinh'

const KEY = 'kd_lo_trinh'
const docTick = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } }

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

export default function LoTrinhPage() {
  const { progress, setProgress } = useStore()
  const [tick, setTick] = useState(docTick)
  const [mo, setMo] = useState({})

  useEffect(() => {
    if (!progress) fetchProgress().then(setProgress).catch(() => {})
  }, []) // eslint-disable-line

  const daXong = useMemo(() => new Set(progress?.completedDays || []), [progress])

  // Trạng thái một bước: bài học tự tính theo tiến độ, bước khác theo dấu tích
  const trangThai = (b) => {
    if (b.ngay) {
      const ds = range(b.ngay[0], b.ngay[1])
      const xong = ds.filter((d) => daXong.has(d)).length
      const tiep = ds.find((d) => !daXong.has(d))
      return { xong: xong === ds.length, dem: `${xong}/${ds.length}`, to: `/learn/${tiep || b.ngay[0]}` }
    }
    return { xong: !!tick[b.id], to: b.to }
  }

  const doiTick = (id) => {
    const t = { ...tick, [id]: !tick[id] }
    if (!t[id]) delete t[id]
    setTick(t)
    localStorage.setItem(KEY, JSON.stringify(t))
  }

  const chang = LO_TRINH.map((c) => {
    const bat = c.buoc.filter((b) => !b.tuyChon)
    const xong = bat.filter((b) => trangThai(b).xong).length
    return { ...c, xong, tong: bat.length }
  })
  const hienTai = chang.find((c) => !c.tuyChon && c.xong < c.tong) || chang[chang.length - 1]
  const buocTiep = hienTai.buoc.find((b) => !b.tuyChon && !trangThai(b).xong)
  const tongBat = chang.filter((c) => !c.tuyChon).reduce((s, c) => s + c.tong, 0)
  const tongXong = chang.filter((c) => !c.tuyChon).reduce((s, c) => s + c.xong, 0)
  const pct = Math.round((tongXong / tongBat) * 100)
  const dangMo = (c) => (c.id in mo ? mo[c.id] : c.id === hienTai.id)

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">🧭 Lộ trình học từ A đến Z</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Đi lần lượt từng chặng. Mỗi chặng xây trên chặng trước; bài học tự đánh dấu theo tiến độ, các bước khác bạn tự tích khi xong.
        </p>
      </div>

      <div className="card p-5 bg-gradient-to-br from-primary/5 to-purple-100/50 dark:from-primary/10 dark:to-purple-900/20">
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
          <span>{tongXong}/{tongBat} bước chính</span>
          <span className="font-bold text-primary">{pct}%</span>
        </div>
        <div className="h-2.5 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden mb-4">
          <div className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
        {buocTiep ? (
          <>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Bước tiếp theo · Chặng {hienTai.chu}</p>
            <p className="font-semibold text-gray-900 dark:text-gray-100 mb-3">{buocTiep.label}</p>
            <Link to={trangThai(buocTiep).to} className="btn-primary inline-block">Bắt đầu →</Link>
          </>
        ) : (
          <p className="font-semibold text-gray-900 dark:text-gray-100">🎉 Bạn đã đi hết các chặng chính. Giữ thói quen ở chặng Z nhé.</p>
        )}
      </div>

      <ol className="relative space-y-3">
        {chang.map((c, i) => {
          const xongChang = c.tong > 0 && c.xong === c.tong
          const open = dangMo(c)
          return (
            <li key={c.id} className="relative pl-12">
              {i < chang.length - 1 && <span className="absolute left-[19px] top-10 bottom-[-12px] w-0.5 bg-gray-200 dark:bg-dark-border" />}
              <span className={`absolute left-0 top-2 w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-lg border-2 ${
                xongChang ? 'bg-emerald-500 border-emerald-500 text-white'
                  : c.id === hienTai.id ? 'bg-primary border-primary text-white'
                  : 'bg-white dark:bg-dark-card border-gray-300 dark:border-dark-border text-gray-500'}`}>
                {xongChang ? '✓' : c.chu}
              </span>
              <div className={`card ${c.id === hienTai.id ? 'ring-2 ring-primary/40' : ''}`}>
                <button onClick={() => setMo({ ...mo, [c.id]: !open })} className="w-full text-left p-4 flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 dark:text-gray-100">
                      {c.tieuDe}
                      {c.tuyChon && <span className="ml-2 whitespace-nowrap text-[10px] font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-dark-border text-gray-500">TUỲ CHỌN</span>}
                    </div>
                    <div className="text-xs text-gray-400 mt-0.5">⏱ {c.thoiGian} · {c.xong}/{c.tong} bước</div>
                  </div>
                  <span className="text-gray-400 text-sm mt-1">{open ? '▴' : '▾'}</span>
                </button>
                {open && (
                  <div className="px-4 pb-4 space-y-3">
                    <p className="text-sm text-gray-600 dark:text-gray-300">🎯 {c.mucTieu}</p>
                    <ul className="space-y-1.5">
                      {c.buoc.map((b) => {
                        const st = trangThai(b)
                        return (
                          <li key={b.id} className="flex items-start gap-2.5">
                            {b.ngay ? (
                              <span className={`mt-0.5 w-5 h-5 shrink-0 rounded border flex items-center justify-center text-xs ${st.xong ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-dark-border'}`} title="Tự đánh dấu theo tiến độ bài học">
                                {st.xong ? '✓' : ''}
                              </span>
                            ) : (
                              <button onClick={() => doiTick(b.id)} aria-label={st.xong ? 'Bỏ đánh dấu' : 'Đánh dấu đã xong'}
                                className={`mt-0.5 w-5 h-5 shrink-0 rounded border flex items-center justify-center text-xs ${st.xong ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-dark-border hover:border-primary'}`}>
                                {st.xong ? '✓' : ''}
                              </button>
                            )}
                            <div className="flex-1 min-w-0 text-sm">
                              <Link to={st.to} className={`hover:text-primary ${st.xong ? 'text-gray-400 line-through' : 'text-gray-800 dark:text-gray-100'}`}>
                                {b.label}
                              </Link>
                              {b.ngay && <span className="ml-1.5 text-xs text-primary font-medium">{st.dem}</span>}
                              {b.tuyChon && <span className="ml-1.5 text-[10px] text-gray-400">(tuỳ chọn)</span>}
                              {b.ghi && <div className="text-xs text-gray-400 mt-0.5">{b.ghi}</div>}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-900/10 p-3">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 mb-1">Xong chặng khi bạn</div>
                      <ul className="text-xs text-gray-600 dark:text-gray-300 list-disc pl-4 space-y-0.5">
                        {c.xongKhi.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
