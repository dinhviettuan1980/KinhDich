import { useEffect, useState } from 'react'

// Văn Ngôn truyện (文言傳) — chỉ có ở quẻ Càn (1) và Khôn (2). Tải JSON riêng khi cần.
const YAO = {
  1: ['', 'Sơ Cửu', 'Cửu Nhị', 'Cửu Tam', 'Cửu Tứ', 'Cửu Ngũ', 'Thượng Cửu', 'Dụng Cửu'],
  2: ['', 'Sơ Lục', 'Lục Nhị', 'Lục Tam', 'Lục Tứ', 'Lục Ngũ', 'Thượng Lục'],
}

export default function VanNgon({ hexId }) {
  const [data, setData] = useState(null)
  const [open, setOpen] = useState(0)
  const [showHv, setShowHv] = useState(true)

  useEffect(() => {
    if (hexId !== 1 && hexId !== 2) return
    let alive = true
    import('../../data/chu-dich/van-ngon.json').then((m) => alive && setData(m.default))
    return () => { alive = false }
  }, [hexId])

  useEffect(() => {
    if (data && window.location.hash === '#van-ngon') {
      document.getElementById('van-ngon')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [data])

  if (hexId !== 1 && hexId !== 2) return null

  return (
    <div id="van-ngon" className="card p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          🐉 Văn Ngôn truyện (文言傳)
        </h2>
        <button onClick={() => setShowHv((v) => !v)} className="text-[11px] text-primary hover:underline">
          {showHv ? 'Ẩn phiên âm' : 'Hiện phiên âm'}
        </button>
      </div>
      {!data ? (
        <p className="text-sm text-gray-400">Đang tải…</p>
      ) : (
        <>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{data.intro}</p>
          <div className="space-y-2">
            {data[hexId].sections.map((s, i) => (
              <div key={s.title} className="rounded-lg border border-gray-100 dark:border-dark-border">
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="w-full text-left px-3 py-2 text-sm font-semibold text-gray-800 dark:text-gray-100 flex justify-between gap-2"
                >
                  <span>{s.title}</span>
                  <span className="text-gray-400">{open === i ? '▾' : '▸'}</span>
                </button>
                {open === i && (
                  <div className="px-3 pb-3 space-y-3">
                    {s.note && <p className="text-xs text-gray-500 dark:text-gray-400 italic">{s.note}</p>}
                    {s.units.map((u, j) => (
                      <div key={j} className="space-y-1 pl-3 border-l-2 border-primary/30">
                        {u.yao && (
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                            {YAO[hexId][u.yao]}
                          </div>
                        )}
                        <div className="font-display text-gray-900 dark:text-gray-100 leading-relaxed">{u.hanzi}</div>
                        {showHv && <div className="text-xs font-semibold text-primary">{u.hanviet}</div>}
                        <div className="text-sm text-gray-700 dark:text-gray-300">{u.translation}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-gray-400 dark:text-gray-500 italic">{data.source}</p>
        </>
      )}
    </div>
  )
}
