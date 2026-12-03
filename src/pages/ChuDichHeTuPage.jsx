import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

// Hệ Từ truyện (繫辭傳) — 24 chương theo Chu Hy. Dữ liệu ~90KB nên tải tách riêng.
export default function ChuDichHeTuPage() {
  const navigate = useNavigate()
  const { hash } = useLocation()
  const [data, setData] = useState(null)
  const [part, setPart] = useState('thuong')
  const [open, setOpen] = useState({})
  const [showHv, setShowHv] = useState(true)

  useEffect(() => {
    import('../data/chu-dich/he-tu.json').then((m) => setData(m.default))
  }, [])

  // #thuong-8 → mở chương 8 phần thượng và cuộn tới
  useEffect(() => {
    const m = hash.match(/^#(thuong|ha)-(\d+)$/)
    if (!m || !data) return
    setPart(m[1])
    setOpen((o) => ({ ...o, [`${m[1]}-${m[2]}`]: true }))
    setTimeout(() => document.getElementById(`${m[1]}-${m[2]}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }, [hash, data])

  const cur = data?.parts.find((p) => p.key === part)
  const toggle = (k) => setOpen((o) => ({ ...o, [k]: !o[k] }))

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl font-display">繫辭</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Hệ Từ truyện</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          “Lời buộc vào quẻ”: hai thiên trong Thập Dực bàn về Dịch nói chung, không riêng quẻ nào. Đây là nơi có
          “nhất âm nhất dương chi vị đạo”, “Dịch hữu Thái Cực”, “cùng tắc biến, biến tắc thông” và phép bói cỏ thi.
        </p>
      </div>

      <div className="card p-4 text-xs text-gray-600 dark:text-gray-400 leading-relaxed space-y-1">
        <p>
          <strong>Nên đọc thế nào?</strong> Nếu mới bắt đầu, đọc trước <em>thượng 1, 5, 11, 12</em> (triết lý chung) và{' '}
          <em>hạ 2, 5</em> (thánh nhân chế đồ vật; Khổng Tử giảng 11 lời hào). <em>Thượng 9</em> là chương kỹ thuật về phép bói cỏ thi.
        </p>
        <p>Tương truyền của Khổng Tử; giới nghiên cứu hiện nay cho là do học trò các đời sau soạn, khoảng cuối Chiến Quốc.</p>
      </div>

      <div className="flex gap-2">
        {data?.parts.map((p) => (
          <button
            key={p.key}
            onClick={() => setPart(p.key)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-colors ${
              part === p.key ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'
            }`}
          >
            {p.key === 'thuong' ? 'Thượng truyện' : 'Hạ truyện'}
          </button>
        ))}
      </div>
      <label className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
        <input type="checkbox" checked={showHv} onChange={(e) => setShowHv(e.target.checked)} />
        Hiện phiên âm Hán Việt
      </label>

      {!data && <div className="text-center text-sm text-gray-400 py-10">Đang tải…</div>}

      <div className="space-y-3">
        {cur?.chapters.map((c) => {
          const k = `${part}-${c.n}`
          return (
            <div key={k} id={k} className="card overflow-hidden scroll-mt-20">
              <button onClick={() => toggle(k)} className="w-full text-left p-4 flex gap-3 items-start">
                <span className="shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">
                  {c.n}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">{c.title}</span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">{c.summary}</span>
                </span>
                <span className="text-gray-400 text-xs">{open[k] ? '▾' : '▸'}</span>
              </button>
              {open[k] && (
                <div className="px-4 pb-4 space-y-4 border-t border-gray-100 dark:border-gray-800 pt-4">
                  {c.units.map((u, i) => (
                    <div key={i} className="space-y-1">
                      <div className="font-display text-gray-900 dark:text-gray-100 leading-relaxed">{u.hanzi}</div>
                      {showHv && <div className="text-xs font-semibold text-primary leading-relaxed">{u.hanviet}</div>}
                      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{u.translation}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {data && <p className="text-[11px] italic text-gray-400 dark:text-gray-500">{data.source}</p>}
    </div>
  )
}
