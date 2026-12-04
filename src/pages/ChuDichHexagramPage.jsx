import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { CHU_DICH_REGISTRY, getHexagramDetail } from '../data/chu-dich/registry'
import HexagramCharacterCard from '../components/chuDich/HexagramCharacterCard'
import FullHexagramSVG from '../components/FullHexagramSVG'
import { idToBits, hoQuai, thacQuai, tongQuai, phanTichHao } from '../data/quanHe'
import TQ from '../data/chu-dich/tu-quai.json'
import VanNgon from '../components/chuDich/VanNgon'

function Section({ title, children }) {
  return (
    <div className="card p-5">
      <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">{title}</h2>
      {children}
    </div>
  )
}

function TextBlock({ hanzi, hanviet, translation, english }) {
  return (
    <div className="space-y-1.5">
      <div className="text-lg font-display text-gray-900 dark:text-gray-100 leading-relaxed">{hanzi}</div>
      <div className="text-sm font-semibold text-primary">{hanviet}</div>
      <div className="text-sm text-gray-700 dark:text-gray-300">{translation}</div>
      {english && <div className="text-xs text-gray-400 dark:text-gray-500 italic">{english}</div>}
    </div>
  )
}

const POS_NAME = ['', 'Sơ', 'Nhị', 'Tam', 'Tứ', 'Ngũ', 'Thượng']
const bitsToLines = (id) => idToBits(id).map((b) => (b ? 7 : 8))

function RelatedHex({ label, hanzi, id, self, desc }) {
  const meta = CHU_DICH_REGISTRY.find((h) => h.id === id)
  return (
    <Link
      to={`/chu-dich/que/${id}`}
      className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-gray-50 dark:bg-dark-card/50 hover:bg-primary/10 transition-colors text-center"
    >
      <div className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
        {label} <span className="font-display normal-case">{hanzi}</span>
      </div>
      <FullHexagramSVG lines={bitsToLines(id)} size={0.55} />
      <div className="text-xs font-semibold text-primary leading-tight">
        {id}. {meta?.name}{self && <span className="block text-[10px] font-normal text-gray-400">(chính nó)</span>}
      </div>
      <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-snug">{desc}</div>
    </Link>
  )
}

function Badge({ ok, children, title }) {
  return (
    <span
      title={title}
      className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
        ok
          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
          : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
      }`}
    >
      {children}
    </span>
  )
}

function YaoPosition({ hexId, pos }) {
  if (pos > 6) return null
  const a = phanTichHao(hexId, pos)
  return (
    <div className="flex flex-wrap gap-1">
      <Badge ok={a.dangVi} title="Dương ở vị lẻ (1,3,5), âm ở vị chẵn (2,4,6) là đắc chính">
        {a.dangVi ? 'Đắc chính' : 'Bất chính'}
      </Badge>
      {a.trung && <Badge ok title="Hào 2 và hào 5 ở giữa quái dưới/trên">Đắc trung</Badge>}
      <Badge ok={a.coUng} title={`Hào ${POS_NAME[pos]} ứng với hào ${POS_NAME[a.ungPos]}; một âm một dương mới là có ứng`}>
        {a.coUng ? `Có ứng (với hào ${POS_NAME[a.ungPos]})` : `Vô ứng (hào ${POS_NAME[a.ungPos]} cùng tính)`}
      </Badge>
      {a.ty.length > 0 && (
        <Badge ok title="Hào kề bên khác tính (âm cạnh dương) thì tương tỷ — gần gũi, nâng đỡ nhau">
          Tỷ với hào {a.ty.map((p) => POS_NAME[p]).join(', ')}
        </Badge>
      )}
    </div>
  )
}

export default function ChuDichHexagramPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [showRefs, setShowRefs] = useState(false)
  const meta = CHU_DICH_REGISTRY.find((h) => h.id === Number(id))
  const hex = getHexagramDetail(id)

  if (!meta) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 dark:text-gray-400">Không tìm thấy quẻ này.</p>
        <button onClick={() => navigate('/chu-dich')} className="btn-primary mt-4">← Về Chu Dịch Nguyên Tác</button>
      </div>
    )
  }

  const prevId = meta.id > 1 ? meta.id - 1 : null
  const nextId = meta.id < 64 ? meta.id + 1 : null

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors text-sm">
          ← Chu Dịch Nguyên Tác
        </button>
        <span className="text-xs text-gray-400 dark:text-gray-500 ml-auto">Quẻ {meta.id}/64</span>
      </div>

      {!hex ? (
        <div className="card p-10 text-center space-y-3">
          <div className="text-4xl">🚧</div>
          <h2 className="font-semibold text-gray-700 dark:text-gray-200">"{meta.name}" đang được tra cứu và biên soạn</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
            Nguyên tác chỉ được đưa vào sau khi đã đối chiếu nguồn học thuật công khai — xem tiến độ
            trong <code className="font-mono text-xs">TODO.md</code>.
          </p>
        </div>
      ) : (
        <>
          <div className="text-center space-y-1">
            <div className="text-6xl font-display">{hex.hanzi}</div>
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{hex.hanviet}</div>
            <div className="text-sm text-gray-400 dark:text-gray-500">{hex.pinyin} · {hex.english}</div>
          </div>

          <Section title="📖 Thoán Từ (卦辭)">
            <TextBlock {...hex.judgment} />
          </Section>

          {hex.thoanTruyen && (
            <Section title="📜 Thoán Truyện (彖傳) — Thập Dực">
              <TextBlock {...hex.thoanTruyen} />
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                💡 {hex.thoanTruyen.explain}
              </p>
              <p className="text-[11px] text-gray-400 dark:text-gray-500 italic mt-2">{hex.thoanTruyen.note}</p>
            </Section>
          )}

          <Section title="🌤️ Đại Tượng (大象傳) — Thập Dực">
            <TextBlock {...hex.daTuong} />
            <p className="text-[11px] text-gray-400 dark:text-gray-500 italic mt-2">{hex.daTuong.note}</p>
          </Section>

          <Section title="🔄 Quẻ liên quan — Hỗ · Thác · Tống">
            <div className="grid grid-cols-3 gap-2">
              <RelatedHex label="Hỗ" hanzi="互" id={hoQuai(meta.id)} self={hoQuai(meta.id) === meta.id} desc="Bên trong: hào 2-3-4 và 3-4-5" />
              <RelatedHex label="Thác" hanzi="錯" id={thacQuai(meta.id)} desc="Mặt trái: đổi âm↔dương cả 6 hào" />
              <RelatedHex label="Tống" hanzi="綜" id={tongQuai(meta.id)} self={tongQuai(meta.id) === meta.id} desc="Nhìn ngược: lật quẻ 180°" />
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              Một quẻ không đứng riêng lẻ: Hỗ cho thấy diễn biến ngầm bên trong, Thác là tình thế đối lập hoàn toàn,
              Tống là cùng sự việc khi đứng ở vị trí người kia.{' '}
              <Link to="/chu-dich/cach-doc" className="text-primary hover:underline">Tìm hiểu thêm →</Link>
            </p>
          </Section>

          <Section title="🧭 Vị trí trong 64 quẻ — Tự Quái · Tạp Quái">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Tự Quái (序卦) — vì sao quẻ này đứng ở đây{prevId ? ` (sau quẻ ${prevId})` : ''}
                </div>
                <div className="font-display text-gray-900 dark:text-gray-100">{TQ.tuQuai[meta.id].hanzi}</div>
                <div className="text-xs font-semibold text-primary">{TQ.tuQuai[meta.id].hanviet}</div>
                <div className="text-sm text-gray-700 dark:text-gray-300">{TQ.tuQuai[meta.id].translation}</div>
              </div>
              <div className="space-y-1 pt-3 border-t border-gray-100 dark:border-gray-800">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Tạp Quái (雜卦) — một chữ cho mỗi quẻ, xét theo cặp
                </div>
                <div className="font-display text-gray-900 dark:text-gray-100">{TQ.tapQuai[meta.id].hanzi}</div>
                <div className="text-xs font-semibold text-primary">{TQ.tapQuai[meta.id].hanviet}</div>
                <div className="text-sm text-gray-700 dark:text-gray-300">{TQ.tapQuai[meta.id].translation}</div>
              </div>
            </div>
            <p className="text-[11px] text-gray-400 dark:text-gray-500 italic mt-3">{TQ.source}</p>
          </Section>

          <Section title="🧠 Giải thích dễ hiểu">
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{hex.meaning}</p>
          </Section>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-1">
              🈶 Giải mã từng chữ
            </h2>
            <div className="grid gap-3">
              {hex.characters.map((c) => <HexagramCharacterCard key={c.hanzi} char={c} />)}
            </div>
          </div>

          <Section title="💻 Dưới góc nhìn lập trình">
            <p className="text-sm font-mono text-primary dark:text-primary-light">{hex.computer_science}</p>
          </Section>

          <div className="grid sm:grid-cols-2 gap-3">
            <Section title="🌿 Ứng dụng đời sống">
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{hex.life}</p>
            </Section>
            <Section title="⚙️ Ứng dụng lập trình">
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{hex.programming}</p>
            </Section>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-1">
              📜 Từng hào (爻辭)
            </h2>
            <div className="space-y-3">
              {hex.yao.map((y) => (
                <div key={y.id} className="card p-4 space-y-2">
                  <div className="text-sm font-bold text-primary">{y.name}</div>
                  <YaoPosition hexId={meta.id} pos={y.id} />
                  <TextBlock hanzi={y.hanzi} hanviet={y.hanviet} translation={y.translation} english={y.english} />
                  {y.tieuTuong && (
                    <div className="pl-3 border-l-2 border-amber-300 dark:border-amber-700 space-y-0.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        Tiểu Tượng (小象) — lời giải hào
                      </div>
                      <div className="text-sm font-display text-gray-800 dark:text-gray-200">{y.tieuTuong.hanzi}</div>
                      <div className="text-xs font-semibold text-primary">{y.tieuTuong.hanviet}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-300">{y.tieuTuong.translation}</div>
                    </div>
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-400">{y.explain}</p>
                  <div className="grid sm:grid-cols-2 gap-2 pt-1">
                    <div className="text-xs p-2 rounded-lg bg-gray-50 dark:bg-dark-card/50">
                      <span className="font-semibold text-gray-600 dark:text-gray-300">💻 IT: </span>
                      <span className="text-gray-500 dark:text-gray-400">{y.itExample}</span>
                    </div>
                    <div className="text-xs p-2 rounded-lg bg-gray-50 dark:bg-dark-card/50">
                      <span className="font-semibold text-gray-600 dark:text-gray-300">🌿 Đời sống: </span>
                      <span className="text-gray-500 dark:text-gray-400">{y.lifeExample}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <VanNgon hexId={meta.id} />

          <Section title="🔗 Liên kết">
            <div className="flex flex-col gap-1.5">
              {hex.relatedLessons.map((l) => (
                <Link key={l.path} to={l.path} className="text-sm text-primary hover:underline">→ {l.label}</Link>
              ))}
            </div>
          </Section>

          <div>
            <button
              onClick={() => setShowRefs((v) => !v)}
              className="text-xs text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
            >
              {showRefs ? '▾' : '▸'} Nguồn tham khảo
            </button>
            {showRefs && (
              <div className="mt-2 space-y-1 text-[11px] text-gray-400 dark:text-gray-500">
                {hex.references.map((r) => (
                  <div key={r.url}>
                    <a href={r.url} target="_blank" rel="noreferrer" className="text-primary hover:underline">{r.source}</a> — {r.note}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <div className="flex gap-3 pt-2">
        {prevId && (
          <button onClick={() => navigate(`/chu-dich/que/${prevId}`)} className="btn-secondary flex-1 text-sm">
            ← Quẻ {prevId}
          </button>
        )}
        {nextId && (
          <button onClick={() => navigate(`/chu-dich/que/${nextId}`)} className="btn-primary flex-1 text-sm">
            Quẻ {nextId} →
          </button>
        )}
      </div>
    </div>
  )
}
