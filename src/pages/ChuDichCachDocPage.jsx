import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FullHexagramSVG from '../components/FullHexagramSVG'
import { CHU_DICH_REGISTRY } from '../data/chu-dich/registry'
import { bitsToId, idToBits, hoQuai, thacQuai, tongQuai, phanTichHao } from '../data/quanHe'

const POS = ['Sơ (1)', 'Nhị (2)', 'Tam (3)', 'Tứ (4)', 'Ngũ (5)', 'Thượng (6)']
const nameOf = (id) => CHU_DICH_REGISTRY.find((h) => h.id === id)?.name

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-3">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

function Quote({ hanzi, hanviet, vi, src }) {
  return (
    <div className="pl-3 border-l-2 border-amber-300 dark:border-amber-700 space-y-0.5">
      <div className="font-display text-gray-900 dark:text-gray-100">{hanzi}</div>
      <div className="text-xs font-semibold text-primary">{hanviet}</div>
      <div className="text-xs text-gray-600 dark:text-gray-400">{vi}</div>
      {src && <div className="text-[10px] italic text-gray-400">— {src}</div>}
    </div>
  )
}

function Mini({ label, id }) {
  return (
    <Link to={`/chu-dich/que/${id}`} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-primary/10">
      <div className="text-[10px] font-bold uppercase text-gray-400">{label}</div>
      <FullHexagramSVG lines={idToLines(id)} size={0.5} />
      <div className="text-[11px] font-semibold text-primary text-center leading-tight">{id}. {nameOf(id)}</div>
    </Link>
  )
}

const idToLines = (id) => idToBits(id).map((b) => (b ? 7 : 8))

function Playground() {
  const [bits, setBits] = useState([1, 0, 0, 0, 1, 0]) // Truân
  const id = bitsToId(bits)
  const toggle = (i) => setBits((b) => b.map((x, j) => (j === i ? 1 - x : x)))
  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-500 dark:text-gray-400">Bấm vào từng hào để đổi âm ↔ dương:</p>
      <div className="flex gap-4 items-start">
        <div className="flex flex-col-reverse gap-1.5">
          {bits.map((b, i) => {
            const a = phanTichHao(id, i + 1)
            return (
              <button
                key={i}
                onClick={() => toggle(i)}
                className="flex items-center gap-2 group"
                aria-label={`Đổi hào ${i + 1}`}
              >
                <span className="w-16 text-[10px] text-right text-gray-400">{POS[i]}</span>
                <span className="flex w-20 h-3 gap-2">
                  {b ? (
                    <span className="flex-1 rounded bg-amber-500 group-hover:bg-amber-400" />
                  ) : (
                    <>
                      <span className="flex-1 rounded bg-amber-500 group-hover:bg-amber-400" />
                      <span className="flex-1 rounded bg-amber-500 group-hover:bg-amber-400" />
                    </>
                  )}
                </span>
                <span className={`text-[10px] ${a.dangVi ? 'text-emerald-600' : 'text-gray-400'}`}>
                  {a.dangVi ? 'chính' : 'bất chính'}
                  {a.trung ? ' · trung' : ''}
                  {a.coUng ? ' · ứng' : ''}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="text-center font-semibold text-gray-900 dark:text-gray-100">
        Quẻ số {id}: <Link className="text-primary hover:underline" to={`/chu-dich/que/${id}`}>{nameOf(id)}</Link>
      </div>
      <div className="grid grid-cols-3 gap-1">
        <Mini label="Hỗ 互" id={hoQuai(id)} />
        <Mini label="Thác 錯" id={thacQuai(id)} />
        <Mini label="Tống 綜" id={tongQuai(id)} />
      </div>
    </div>
  )
}

const RULES = [
  ['0', 'Đọc Thoán từ (lời quẻ) của quẻ chính.'],
  ['1', 'Đọc lời hào động đó của quẻ chính.'],
  ['2', 'Đọc lời 2 hào động của quẻ chính, hào trên làm chủ.'],
  ['3', 'Đọc Thoán từ của quẻ chính (gốc) và quẻ biến (hướng tới); lấy quẻ chính làm chủ.'],
  ['4', 'Đọc lời 2 hào KHÔNG động của quẻ biến, hào dưới làm chủ.'],
  ['5', 'Đọc lời hào KHÔNG động duy nhất của quẻ biến.'],
  ['6', 'Càn đọc Dụng Cửu, Khôn đọc Dụng Lục; các quẻ khác đọc Thoán từ của quẻ biến.'],
]

export default function ChuDichCachDocPage() {
  const navigate = useNavigate()
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🧭</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Cách đọc một quẻ</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Vị trí 6 hào, các quẻ liên quan (Hỗ, Thác, Tống) và quy tắc đọc khi gieo theo Chu Hy.
        </p>
      </div>

      <Card title="1. Sáu hào — đọc từ dưới lên">
        <p>
          Hào 1 ở dưới cùng gọi là <strong>Sơ</strong>, hào 6 trên cùng là <strong>Thượng</strong>, giữa là Nhị, Tam, Tứ, Ngũ.
          Hào dương gọi bằng số <strong>Cửu</strong> (9), hào âm gọi bằng số <strong>Lục</strong> (6): “Sơ Cửu” là hào 1 dương,
          “Lục Nhị” là hào 2 âm.
        </p>
        <p>
          Theo <em>Tam tài</em>: hào 1-2 là <strong>Địa</strong>, 3-4 là <strong>Nhân</strong>, 5-6 là <strong>Thiên</strong>.
          Hào 5 là ngôi vua (“cửu ngũ chí tôn”), hào 2 là bề tôi ở xa, hào 4 là đại thần gần vua, hào 6 là người đã lui về
          hoặc đã quá đà, hào 1 là lúc mới bắt đầu.
        </p>
        <Quote
          hanzi="二多譽，四多懼……三多凶，五多功。"
          hanviet="Nhị đa dự, tứ đa cụ… tam đa hung, ngũ đa công."
          vi="Hào 2 thường được khen, hào 4 thường lo sợ (vì gần vua); hào 3 thường gặp hung, hào 5 thường có công."
          src="Hệ Từ hạ truyện"
        />
      </Card>

      <Card title="2. Chính · Trung · Ứng · Tỷ — bốn câu hỏi về một hào">
        <ul className="space-y-2">
          <li>
            <strong>Chính (正 – đắc vị / đáng vị):</strong> vị lẻ (1, 3, 5) là vị dương, vị chẵn (2, 4, 6) là vị âm. Hào
            dương ở vị lẻ, hào âm ở vị chẵn là <em>đắc chính</em>: đúng chỗ, đúng vai. Ngược lại là <em>bất chính</em>.
            Tiểu Tượng hay nói “vị bất đáng dã” (vị trí không xứng) chính là ý này.
          </li>
          <li>
            <strong>Trung (中):</strong> hào 2 và 5 ở giữa quái dưới và quái trên, nên “đắc trung”: không thái quá, không bất
            cập. Nhà Nho coi trung còn quý hơn chính; Trình Di nói “chính chưa chắc đã trung, trung thì không trái với chính”.
            Hào vừa trung vừa chính (Lục Nhị, Cửu Ngũ) là tốt nhất, gọi là <em>trung chính</em>.
          </li>
          <li>
            <strong>Ứng (應):</strong> các cặp 1↔4, 2↔5, 3↔6 là cặp ứng nhau (cùng vị trong quái dưới và quái trên). Một âm
            một dương thì <em>có ứng</em>: có người hô ứng, giúp đỡ từ xa. Cùng âm hoặc cùng dương là <em>vô ứng</em> (địch
            ứng). Cặp quan trọng nhất là Nhị ↔ Ngũ: bề tôi và vua có hợp nhau hay không.
          </li>
          <li>
            <strong>Tỷ (比), thừa (承), thừa (乘):</strong> hai hào kề nhau khác tính thì “tương tỷ”: gần gũi, dựa vào nhau.
            Âm ở dưới dương gọi là <em>thừa</em> 承 (nâng đỡ, thuận); âm cưỡi trên dương gọi là <em>thừa</em> 乘 (lấn lướt,
            nghịch). Chữ Hán khác nhau dù âm Hán Việt giống nhau.
          </li>
        </ul>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Trên trang mỗi quẻ, mỗi hào đều có nhãn chính/trung/ứng/tỷ để bạn đối chiếu với lời Tiểu Tượng.
        </p>
      </Card>

      <Card title="3. Hỗ · Thác · Tống — ba cách nhìn lại một quẻ">
        <ul className="space-y-2">
          <li>
            <strong>Hỗ quái (互卦):</strong> lấy hào 2-3-4 làm quái dưới, hào 3-4-5 làm quái trên: phần “ruột” bên trong, diễn
            biến ngầm của sự việc. Cả 64 quẻ chỉ cho ra <strong>16</strong> hỗ quái khác nhau, và lấy hỗ liên tiếp thì cuối cùng
            luôn rơi về Càn, Khôn, Ký Tế hoặc Vị Tế.
          </li>
          <li>
            <strong>Thác quái (錯卦, còn gọi bàng thông):</strong> đổi cả 6 hào âm ↔ dương: mặt đối lập hoàn toàn. Càn ↔ Khôn,
            Khảm ↔ Ly, Ký Tế ↔ Vị Tế.
          </li>
          <li>
            <strong>Tống quái (綜卦, còn gọi phản quái / phúc quái):</strong> lật ngược quẻ 180°: cùng một việc nhưng đứng ở
            phía người kia mà nhìn. Truân ↔ Mông, Thái ↔ Bĩ, Hàm ↔ Hằng.
          </li>
        </ul>
        <p>
          Thứ tự 64 quẻ trong Kinh xếp theo từng <strong>cặp</strong>: Khổng Dĩnh Đạt đời Đường tóm lại là “nhị nhị tương ngẫu, phi
          phúc tức biến” (二二相耦，非覆即變): hai quẻ thành một cặp, không lật ngược thì đổi âm dương. Có 8 quẻ lật lên vẫn là
          chính nó (Càn, Khôn, Di, Đại Quá, Khảm, Ly, Trung Phu, Tiểu Quá); 4 cặp của chúng ghép theo Thác, 28 cặp còn lại
          ghép theo Tống.
        </p>
      </Card>

      <Card title="🧪 Thử nghiệm">
        <Playground />
      </Card>

      <Card title="4. Khi gieo quẻ: hào động và quẻ biến">
        <p>
          Gieo 3 đồng xu 6 lần, mỗi lần được một hào (từ dưới lên): mặt ngửa tính 3, mặt sấp tính 2, cộng lại ra 6, 7, 8 hoặc 9.
        </p>
        <ul className="list-disc ml-5 space-y-0.5">
          <li><strong>7</strong> (thiếu dương) và <strong>8</strong> (thiếu âm): hào tĩnh, giữ nguyên.</li>
          <li><strong>9</strong> (lão dương) và <strong>6</strong> (lão âm): hào <em>động</em>, “già quá thì biến” thành tính ngược lại.</li>
        </ul>
        <p>
          Quẻ gieo được gọi là <strong>quẻ chính</strong> (bản quái); đổi các hào động thì ra <strong>quẻ biến</strong> (chi quái).
          Đây là lý do Chu Dịch đánh số hào bằng 9 và 6: lời hào chính là lời dành cho hào khi nó <em>động</em>.
        </p>
      </Card>

      <Card title="5. Quy tắc đọc theo số hào động (Chu Hy)">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Theo Chu Hy, <em>Dịch học khải mông</em> (易學啟蒙), thiên “Khảo biến chiêm”. Đây là quy tắc phổ biến nhất trong lối đọc
          Chu Dịch theo lời văn; các phái khác (Lục hào nạp giáp, Mai Hoa) có cách luận riêng.
        </p>
        <div className="overflow-hidden rounded-lg border border-gray-100 dark:border-gray-800">
          {RULES.map(([n, r]) => (
            <div key={n} className="flex gap-3 px-3 py-2 text-sm odd:bg-gray-50 dark:odd:bg-dark-card/50">
              <span className="w-16 shrink-0 font-bold text-amber-600">{n} hào</span>
              <span>{r}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Ý chung: càng ít hào động thì càng xem quẻ chính, càng nhiều hào động thì càng xem quẻ biến. Trang kết quả{' '}
          <Link to="/casting" className="text-primary hover:underline">Gieo quẻ</Link> sẽ tự áp dụng quy tắc này và trích đúng lời cần đọc.
        </p>
      </Card>
    </div>
  )
}
