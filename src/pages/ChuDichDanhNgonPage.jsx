import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import DATA from '../data/chu-dich/danh-ngon.json'

const fold = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()

export function QuoteCard({ q, compact = false }) {
  return (
    <div className="card p-4 space-y-1.5">
      <div className="text-lg font-display text-gray-900 dark:text-gray-100 leading-relaxed">{q.hanzi}</div>
      <div className="text-sm font-semibold text-primary">{q.hanviet}</div>
      <div className="text-sm text-gray-700 dark:text-gray-300">{q.translation}</div>
      {!compact && <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed pt-1">💡 {q.explain}</p>}
      <Link to={q.link} className="inline-block text-[11px] text-primary hover:underline">
        — {q.source} →
      </Link>
    </div>
  )
}

// Câu danh ngôn của ngày: cố định theo ngày để ai mở cũng thấy cùng một câu
export function quoteOfDay(date = new Date()) {
  const n = Math.floor(date.getTime() / 86400000)
  return DATA.quotes[n % DATA.quotes.length]
}

export default function ChuDichDanhNgonPage() {
  const navigate = useNavigate()
  const [theme, setTheme] = useState('')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const k = fold(q.trim())
    return DATA.quotes.filter(
      (x) =>
        (!theme || x.theme === theme) &&
        (!k || fold([x.hanzi, x.hanviet, x.translation, x.explain, x.source].join(' ')).includes(k)),
    )
  }, [theme, q])

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🪶</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Danh ngôn Kinh Dịch</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          {DATA.quotes.length} câu nổi tiếng, trích nguyên văn từ Kinh và Thập Dực, kèm nguồn chính xác để đọc trong ngữ cảnh.
          Nhiều thành ngữ quen thuộc (cách mạng, nhân văn, đồng tâm, đột ngột…) bắt nguồn từ đây.
        </p>
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Tìm: tự cường, khiêm, 君子, biến…"
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-sm"
      />
      <div className="flex flex-wrap gap-1.5">
        {[['', 'Tất cả'], ...Object.entries(DATA.themes)].map(([k, v]) => (
          <button
            key={k}
            onClick={() => setTheme(k)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              theme === k ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'
            }`}
          >
            {v}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {list.map((x) => <QuoteCard key={x.id} q={x} />)}
        {list.length === 0 && <p className="text-center text-sm text-gray-400 py-8">Không tìm thấy câu nào.</p>}
      </div>
    </div>
  )
}
