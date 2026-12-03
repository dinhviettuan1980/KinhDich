import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FullHexagramSVG from '../components/FullHexagramSVG'
import { CHU_DICH_REGISTRY, getHexagramDetail } from '../data/chu-dich/registry'
import { idToBits } from '../data/quanHe'
import { TT_ORDER, TRI_VI, TRI_TUONG, HANH, CHI, theoThoiGian, theoHaiSo, gioChi } from '../data/maiHoa'
import { canChiYear } from '../data/amlich'

const nameOf = (id) => CHU_DICH_REGISTRY.find((h) => h.id === id)?.name
const linesOf = (id, dong) => idToBits(id).map((b, i) => (i === dong - 1 ? (b ? 9 : 6) : b ? 7 : 8))
const pad = (n) => String(n).padStart(2, '0')
const toLocal = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
const tri = (k) => `${TRI_VI[k]} (${TRI_TUONG[k]}, ${HANH[k]})`

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-3">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

function Hex({ label, id, dong, color = 'text-gray-400' }) {
  return (
    <Link to={`/chu-dich/que/${id}`} className="flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-primary/10">
      <div className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>{label}</div>
      <FullHexagramSVG lines={linesOf(id, dong)} movingLines={dong ? [dong] : []} size={0.7} />
      <div className="text-xs font-semibold text-primary text-center leading-tight">{id}. {nameOf(id)}</div>
    </Link>
  )
}

function Tot({ qh }) {
  const c = qh.tot > 0 ? 'text-emerald-600 dark:text-emerald-400' : qh.tot < 0 ? 'text-rose-600 dark:text-rose-400' : ''
  return <span className={`font-semibold ${c}`}>{qh.label}</span>
}

function KetQua({ r, steps }) {
  const d = getHexagramDetail(r.chu)
  const hao = d?.yao.find((y) => y.id === r.dong)
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-gray-50 dark:bg-dark-card/50 p-3 text-xs font-mono space-y-0.5 text-gray-600 dark:text-gray-300">
        {steps.map((s, i) => <div key={i}>{s}</div>)}
      </div>
      <div className="grid grid-cols-3 gap-1">
        <Hex label="Chủ quái" id={r.chu} dong={r.dong} color="text-primary" />
        <Hex label="Hỗ quái" id={r.ho} />
        <Hex label="Biến quái" id={r.bien} color="text-amber-500" />
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400 text-center">Chủ: hiện tại · Hỗ: diễn biến giữa chừng · Biến: kết cục</div>

      <div className="space-y-1.5 text-sm">
        <div>🧍 <strong>Thể</strong> (mình, việc mình hỏi): {tri(r.the)}, quái {r.dungLaTren ? 'dưới' : 'trên'}, không có hào động</div>
        <div>🌐 <strong>Dụng</strong> (đối tượng, hoàn cảnh): {tri(r.dung)}, quái {r.dungLaTren ? 'trên' : 'dưới'}, chứa hào {r.dong} động</div>
      </div>
      <ul className="text-sm space-y-1.5">
        <li>• <span className="text-gray-500">Hiện tại (Thể – Dụng):</span> <Tot qh={r.qhChu} />. <span className="text-gray-500">{r.qhChu.y}</span></li>
        <li>• <span className="text-gray-500">Giữa chừng (Thể – Hỗ {TRI_VI[r.hoDuoi]}, {TRI_VI[r.hoTren]}):</span>{' '}
          <Tot qh={r.qhHo[0]} />; <Tot qh={r.qhHo[1]} /></li>
        <li>• <span className="text-gray-500">Kết cục (Thể – Dụng biến thành {TRI_VI[r.bienDung]}):</span> <Tot qh={r.qhBien} />. <span className="text-gray-500">{r.qhBien.y}</span></li>
      </ul>
      {hao && (
        <div className="rounded-lg bg-primary/5 p-3 space-y-1">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500">Lời hào động — {hao.name}, quẻ {d.hanviet}</div>
          <div className="font-display text-gray-900 dark:text-gray-100">{hao.hanzi}</div>
          <div className="text-xs font-semibold text-primary">{hao.hanviet}</div>
          <div className="text-sm text-gray-700 dark:text-gray-300">{hao.translation}</div>
        </div>
      )}
      <p className="text-[11px] text-gray-400">
        Kết quả là gợi ý để suy ngẫm theo lối người xưa, không phải lời tiên tri. Mai Hoa nhấn mạnh: cùng một quẻ, phải kết hợp với hoàn cảnh thực tế và
        những gì mắt thấy tai nghe lúc lập quẻ (ngoại ứng) mới luận được.
      </p>
    </div>
  )
}

function CongCu() {
  const [mode, setMode] = useState('time')
  const [when, setWhen] = useState(() => toLocal(new Date()))
  const [a, setA] = useState(15)
  const [b, setB] = useState(27)

  const res = useMemo(() => {
    const dt = new Date(when)
    if (isNaN(dt)) return null
    if (mode === 'time') {
      const r = theoThoiGian(dt)
      return {
        r,
        steps: [
          `Âm lịch: năm ${canChiYear(r.lunar.year)} (${CHI[r.nam - 1]} = ${r.nam}), tháng ${r.thang}${r.lunar.leap ? ' nhuận' : ''}, ngày ${r.ngay}, giờ ${CHI[r.gio - 1]} (= ${r.gio})`,
          `Thượng quái: ${r.nam} + ${r.thang} + ${r.ngay} = ${r.s3} → chia 8 dư ${r.tren} → ${TRI_VI[TT_ORDER[r.tren - 1]]}`,
          `Hạ quái: ${r.s3} + ${r.gio} = ${r.s4} → chia 8 dư ${r.duoi} → ${TRI_VI[TT_ORDER[r.duoi - 1]]}`,
          `Hào động: ${r.s4} → chia 6 dư ${r.dong} → hào ${r.dong}`,
        ],
      }
    }
    const A = Math.max(1, Number(a) || 1), B = Math.max(1, Number(b) || 1)
    const g = gioChi(dt.getHours())
    const r = theoHaiSo(A, B, g)
    return {
      r,
      steps: [
        `Thượng quái: ${A} → chia 8 dư ${r.tren} → ${TRI_VI[TT_ORDER[r.tren - 1]]}`,
        `Hạ quái: ${B} → chia 8 dư ${r.duoi} → ${TRI_VI[TT_ORDER[r.duoi - 1]]}`,
        `Hào động: ${A} + ${B} + giờ ${CHI[g - 1]} (${g}) = ${r.s} → chia 6 dư ${r.dong} → hào ${r.dong}`,
      ],
    }
  }, [mode, when, a, b])

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[['time', 'Theo thời gian'], ['num', 'Theo hai con số']].map(([k, v]) => (
          <button key={k} onClick={() => setMode(k)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold ${mode === k ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`}>
            {v}
          </button>
        ))}
      </div>
      <div className="grid gap-2">
        <label className="text-xs text-gray-500 dark:text-gray-400">
          Thời điểm (giờ đồng hồ)
          <input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-sm" />
        </label>
        {mode === 'num' && (
          <div className="grid grid-cols-2 gap-2">
            {[['Số thứ nhất (thượng quái)', a, setA], ['Số thứ hai (hạ quái)', b, setB]].map(([l, v, s]) => (
              <label key={l} className="text-xs text-gray-500 dark:text-gray-400">
                {l}
                <input type="number" min="1" value={v} onChange={(e) => s(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-sm" />
              </label>
            ))}
          </div>
        )}
        <button onClick={() => setWhen(toLocal(new Date()))} className="text-xs text-primary hover:underline justify-self-start">↺ Lấy giờ hiện tại</button>
      </div>
      {res && <KetQua {...res} />}
    </div>
  )
}

export default function ChuDichMaiHoaPage() {
  const navigate = useNavigate()
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🌸</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Mai Hoa Dịch Số</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Phép lập quẻ không cần gieo xu: lấy con số của thời điểm hay sự vật bắt gặp, quy về bát quái theo số Tiên Thiên, rồi luận Thể – Dụng bằng ngũ hành.
        </p>
      </div>

      <Card title="1. Nguồn gốc">
        <p>
          Tương truyền <strong>Thiệu Ung</strong> (邵雍, 1011–1077) một hôm ngắm hoa mai, thấy hai con chim sẻ tranh cành rồi rơi xuống đất; ông lấy
          thời điểm ấy lập quẻ, đoán chiều hôm sau sẽ có cô gái đến bẻ hoa, ngã bị thương ở đùi, và quả nhiên đúng. Phép này vì thế mang tên
          “Mai Hoa” (hoa mai).
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 font-semibold">truyền thuyết</span>{' '}
          Sách “Mai Hoa Dịch Số” hiện còn được giới nghiên cứu cho là biên soạn muộn (khoảng đời Minh) rồi gán cho Thiệu Ung. Dù vậy, nó dựa trên
          số Tiên Thiên mà Thiệu Ung thực sự đề xướng (xem <Link to="/chu-dich/bat-quai" className="text-primary hover:underline">Bát quái</Link>).
        </p>
      </Card>

      <Card title="2. Số Tiên Thiên của tám quái">
        <div className="grid grid-cols-4 gap-2 text-center">
          {TT_ORDER.map((k, i) => (
            <div key={k} className="rounded-lg bg-gray-50 dark:bg-dark-card/50 py-2">
              <div className="text-lg font-bold text-primary">{i + 1}</div>
              <div className="text-xs font-semibold">{TRI_VI[k]}</div>
              <div className="text-[10px] text-gray-400">{TRI_TUONG[k]} · {HANH[k]}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Câu nhớ: “Càn nhất, Đoài nhị, Ly tam, Chấn tứ, Tốn ngũ, Khảm lục, Cấn thất, Khôn bát”. Số nào chia 8 thì lấy số dư; chia hết (dư 0) thì tính là 8 (Khôn).
        </p>
      </Card>

      <Card title="3. Các cách lập quẻ">
        <ul className="space-y-2">
          <li>
            <strong>Theo thời gian</strong> (phổ biến nhất): lấy năm (số địa chi: Tý 1, Sửu 2 … Hợi 12), tháng và ngày âm lịch, giờ (địa chi).
            <br />• Thượng quái = (năm + tháng + ngày) chia 8 lấy dư.
            <br />• Hạ quái = (năm + tháng + ngày + giờ) chia 8 lấy dư.
            <br />• Hào động = (năm + tháng + ngày + giờ) chia 6 lấy dư (dư 0 là hào 6).
          </li>
          <li>
            <strong>Theo con số</strong>: hai con số bắt gặp (số nhà, biển xe, số người hỏi tự nói…). Số đầu làm thượng quái, số sau làm hạ quái,
            tổng hai số cộng số giờ chia 6 lấy hào động.
          </li>
          <li>
            <strong>Theo chữ, theo vật, theo âm thanh</strong>: đếm nét chữ, đếm tiếng kêu, hoặc lấy hình tượng sự vật (vật tròn là Càn, vật vuông là
            Khôn…) để ra số và quái. Cách này đòi hỏi kinh nghiệm, không có công thức cố định.
          </li>
        </ul>
      </Card>

      <Card title="4. Chủ, Hỗ, Biến và Thể – Dụng">
        <p>
          Từ quẻ lập được (<strong>chủ quái</strong>), lấy <Link to="/chu-dich/cach-doc" className="text-primary hover:underline">hỗ quái</Link> làm diễn biến
          giữa chừng, và đổi hào động ra <strong>biến quái</strong> làm kết cục.
        </p>
        <p>
          Mai Hoa chỉ có <strong>một hào động</strong>, nên luôn có một quái động và một quái tĩnh. Quái <strong>tĩnh</strong> là <strong>Thể</strong>:
          chính mình, chủ thể của việc. Quái <strong>động</strong> là <strong>Dụng</strong>: sự việc, đối tượng, hoàn cảnh tác động vào mình.
        </p>
        <div className="overflow-hidden rounded-lg border border-gray-100 dark:border-gray-800 text-sm">
          {[
            ['Dụng sinh Thể', 'tốt nhất: được lợi, được giúp', 'text-emerald-600'],
            ['Thể Dụng tỷ hoà', 'tốt: thuận lợi, hoà hợp', 'text-emerald-600'],
            ['Thể khắc Dụng', 'tốt: việc thành nhưng phải bỏ sức', 'text-emerald-600'],
            ['Thể sinh Dụng', 'xấu nhẹ: hao tổn, phải cho đi', 'text-rose-500'],
            ['Dụng khắc Thể', 'xấu: bị áp chế, nên thận trọng', 'text-rose-600'],
          ].map(([a, b, c]) => (
            <div key={a} className="flex gap-3 px-3 py-2 odd:bg-gray-50 dark:odd:bg-dark-card/50">
              <span className={`w-32 shrink-0 font-semibold ${c}`}>{a}</span><span>{b}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Ngũ hành tương sinh: Mộc → Hoả → Thổ → Kim → Thuỷ → Mộc. Tương khắc: Mộc khắc Thổ, Thổ khắc Thuỷ, Thuỷ khắc Hoả, Hoả khắc Kim, Kim khắc Mộc.
          Ngũ hành của quái theo Hậu Thiên.
        </p>
      </Card>

      <Card title="🧪 Tự lập quẻ">
        <CongCu />
      </Card>

      <Card title="So với gieo đồng xu">
        <ul className="list-disc ml-5 space-y-1">
          <li>Gieo xu (Chu Dịch): có thể 0–6 hào động; đọc <em>lời</em> quẻ, lời hào theo <Link to="/chu-dich/cach-doc" className="text-primary hover:underline">quy tắc Chu Hy</Link>.</li>
          <li>Mai Hoa: luôn đúng 1 hào động; trọng <em>tượng</em> và <em>số</em>, luận bằng ngũ hành sinh khắc giữa Thể và Dụng, lời hào chỉ để tham khảo.</li>
          <li>Có thể <Link to="/casting" className="text-primary hover:underline">thử gieo xu</Link> rồi so sánh hai cách nhìn.</li>
        </ul>
      </Card>
    </div>
  )
}
