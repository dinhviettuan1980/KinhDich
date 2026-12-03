import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// Bát quái: Tiên Thiên (Phục Hy) và Hậu Thiên (Văn Vương), thuộc tính theo Thuyết Quái truyện.
// lines: hào dưới → trên, 1 = dương
const TRI = {
  qian: { vi: 'Càn', hz: '乾', sym: '☰', lines: [1, 1, 1], tuong: 'Trời', tinh: 'kiện — mạnh', vat: 'ngựa', than: 'đầu', nha: 'cha', hanh: 'Kim', tt: 1, ht: 6 },
  dui: { vi: 'Đoài', hz: '兌', sym: '☱', lines: [1, 1, 0], tuong: 'Đầm', tinh: 'duyệt — vui', vat: 'dê', than: 'miệng', nha: 'con gái út', hanh: 'Kim', tt: 2, ht: 7 },
  li: { vi: 'Ly', hz: '離', sym: '☲', lines: [1, 0, 1], tuong: 'Lửa', tinh: 'lệ — bám, sáng', vat: 'chim trĩ', than: 'mắt', nha: 'con gái giữa', hanh: 'Hoả', tt: 3, ht: 9 },
  zhen: { vi: 'Chấn', hz: '震', sym: '☳', lines: [1, 0, 0], tuong: 'Sấm', tinh: 'động', vat: 'rồng', than: 'chân', nha: 'con trai trưởng', hanh: 'Mộc', tt: 4, ht: 3 },
  xun: { vi: 'Tốn', hz: '巽', sym: '☴', lines: [0, 1, 1], tuong: 'Gió', tinh: 'nhập — thấm vào', vat: 'gà', than: 'đùi', nha: 'con gái trưởng', hanh: 'Mộc', tt: 5, ht: 4 },
  kan: { vi: 'Khảm', hz: '坎', sym: '☵', lines: [0, 1, 0], tuong: 'Nước', tinh: 'hãm — hiểm', vat: 'lợn', than: 'tai', nha: 'con trai giữa', hanh: 'Thuỷ', tt: 6, ht: 1 },
  gen: { vi: 'Cấn', hz: '艮', sym: '☶', lines: [0, 0, 1], tuong: 'Núi', tinh: 'chỉ — dừng', vat: 'chó', than: 'tay', nha: 'con trai út', hanh: 'Thổ', tt: 7, ht: 8 },
  kun: { vi: 'Khôn', hz: '坤', sym: '☷', lines: [0, 0, 0], tuong: 'Đất', tinh: 'thuận', vat: 'trâu', than: 'bụng', nha: 'mẹ', hanh: 'Thổ', tt: 8, ht: 2 },
}

// Phương vị theo lối Trung Hoa: Nam ở trên, Đông bên trái
const DIRS = ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE']
const DIR_VI = { S: 'Nam', SW: 'Tây Nam', W: 'Tây', NW: 'Tây Bắc', N: 'Bắc', NE: 'Đông Bắc', E: 'Đông', SE: 'Đông Nam' }
const LAYOUT = {
  tien: { S: 'qian', SE: 'dui', E: 'li', NE: 'zhen', SW: 'xun', W: 'kan', NW: 'gen', N: 'kun' },
  hau: { S: 'li', SW: 'kun', W: 'dui', NW: 'qian', N: 'kan', NE: 'gen', E: 'zhen', SE: 'xun' },
}
const ANGLE = { S: -90, SW: -45, W: 0, NW: 45, N: 90, NE: 135, E: 180, SE: -135 }

function Trigram({ lines, x, y, w = 34 }) {
  const h = 5, gap = 5
  return (
    <g>
      {[...lines].reverse().map((yang, i) => {
        const yy = y + i * (h + gap) - (3 * h + 2 * gap) / 2
        return yang ? (
          <rect key={i} x={x - w / 2} y={yy} width={w} height={h} rx={1.5} className="fill-amber-500" />
        ) : (
          <g key={i}>
            <rect x={x - w / 2} y={yy} width={w * 0.42} height={h} rx={1.5} className="fill-amber-500" />
            <rect x={x + w * 0.08} y={yy} width={w * 0.42} height={h} rx={1.5} className="fill-amber-500" />
          </g>
        )
      })}
    </g>
  )
}

function Diagram({ kind }) {
  const R = 115, c = 160
  return (
    <svg viewBox="0 0 320 320" className="w-full max-w-sm mx-auto">
      <circle cx={c} cy={c} r={R + 38} className="fill-none stroke-gray-200 dark:stroke-gray-700" />
      <circle cx={c} cy={c} r={40} className="fill-none stroke-gray-200 dark:stroke-gray-700" />
      <text x={c} y={c + 6} textAnchor="middle" className="fill-gray-400 text-[13px]">{kind === 'tien' ? '☯' : '5'}</text>
      {DIRS.map((d) => {
        const key = LAYOUT[kind][d], t = TRI[key]
        const a = (ANGLE[d] * Math.PI) / 180
        const x = c + R * Math.cos(a), y = c + R * Math.sin(a)
        const lx = c + (R - 52) * Math.cos(a), ly = c + (R - 52) * Math.sin(a)
        const dx = c + (R + 30) * Math.cos(a), dy = c + (R + 30) * Math.sin(a)
        return (
          <g key={d}>
            <Trigram lines={t.lines} x={x} y={y} />
            <text x={lx} y={ly + 4} textAnchor="middle" className="fill-gray-800 dark:fill-gray-100 text-[12px] font-semibold">
              {t.vi} {kind === 'tien' ? t.tt : t.ht}
            </text>
            <text x={dx} y={dy + 3} textAnchor="middle" className="fill-gray-400 text-[9px]">{DIR_VI[d]}</text>
          </g>
        )
      })}
    </svg>
  )
}

function Quote({ hz, hv, vi, src }) {
  return (
    <div className="pl-3 border-l-2 border-amber-300 dark:border-amber-700 space-y-0.5">
      <div className="font-display text-gray-900 dark:text-gray-100">{hz}</div>
      <div className="text-xs font-semibold text-primary">{hv}</div>
      <div className="text-xs text-gray-600 dark:text-gray-400">{vi}</div>
      <div className="text-[10px] italic text-gray-400">— {src}</div>
    </div>
  )
}

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-3">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

export default function ChuDichBatQuaiPage() {
  const navigate = useNavigate()
  const [kind, setKind] = useState('tien')
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl">☯</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Bát quái: Tiên Thiên & Hậu Thiên</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Cùng tám quái, nhưng hai cách xếp: một cách diễn tả trật tự của trời đất, một cách diễn tả vòng vận hành của bốn mùa.
        </p>
      </div>

      <section className="card p-5 space-y-4">
        <div className="flex gap-2">
          {[['tien', 'Tiên Thiên (Phục Hy)'], ['hau', 'Hậu Thiên (Văn Vương)']].map(([k, v]) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold ${
                kind === k ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
        <Diagram kind={kind} />
        <p className="text-[11px] text-gray-400 text-center">
          Theo lối vẽ cổ: phương Nam ở trên, Đông bên trái. Số cạnh tên quái là {kind === 'tien' ? 'số Tiên Thiên' : 'số Lạc Thư (ô giữa là 5)'}.
        </p>
        {kind === 'tien' ? (
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            <Quote
              hz="天地定位，山澤通氣，雷風相薄，水火不相射。八卦相錯。"
              hv="Thiên địa định vị, sơn trạch thông khí, lôi phong tương bạc, thủy hỏa bất tương xạ. Bát quái tương thác."
              vi="Trời đất định ngôi, núi đầm thông khí, sấm gió xô nhau, nước lửa không bắn nhau. Tám quái đan xen nhau."
              src="Thuyết Quái truyện, chương 3"
            />
            <p>
              Các quái <strong>đối diện nhau luôn là cặp âm dương ngược hẳn</strong> (thác quái): Càn ↔ Khôn, Ly ↔ Khảm, Đoài ↔ Cấn, Chấn ↔ Tốn.
              Đây là bức tranh <em>tĩnh</em>, cân bằng của vũ trụ “trước khi có trời đất” (tiên thiên).
            </p>
            <p>
              Thiệu Ung (邵雍, 1011–1077, đời Tống) vẽ sơ đồ này và gán cho Phục Hy. Đánh số Càn 1 → Khôn 8, rồi đọc hào dưới cùng là bit cao nhất,
              dương = 1, âm = 0, ta được đúng dãy <strong>7, 6, 5, 4, 3, 2, 1, 0</strong> ở hệ nhị phân (111, 110, 101 … 000).
              Năm 1703, Leibniz nhận được thư của giáo sĩ Joachim Bouvet (gửi từ Bắc Kinh cuối năm 1701) kèm sơ đồ 64 quẻ của Thiệu Ung, nhận ra nó
              trùng với hệ nhị phân ông đang nghiên cứu, và nhắc tới Phục Hy trong bài “Explication de l'Arithmétique Binaire” công bố cùng năm.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            <Quote
              hz="帝出乎震，齊乎巽，相見乎離，致役乎坤，說言乎兌，戰乎乾，勞乎坎，成言乎艮。"
              hv="Đế xuất hồ Chấn, tề hồ Tốn, tương kiến hồ Ly, trí dịch hồ Khôn, duyệt ngôn hồ Đoài, chiến hồ Càn, lao hồ Khảm, thành ngôn hồ Cấn."
              vi="Chúa tể (sinh khí) xuất ra ở Chấn, chỉnh tề ở Tốn, gặp nhau ở Ly, làm việc ở Khôn, vui ở Đoài, giao tranh ở Càn, mỏi mệt (về nghỉ) ở Khảm, hoàn thành ở Cấn."
              src="Thuyết Quái truyện, chương 5"
            />
            <p>
              Đây là bức tranh <em>động</em>: đi theo chiều kim đồng hồ từ Chấn (Đông, mùa xuân) qua Ly (Nam, mùa hạ), Đoài (Tây, mùa thu),
              Khảm (Bắc, mùa đông), rồi Cấn (Đông Bắc), nơi “kết thúc cũ và bắt đầu mới”. Sinh khí đi một vòng như một năm.
            </p>
            <p>
              Các số 1–9 trên sơ đồ là <strong>Lạc Thư</strong> (洛書): ô vuông 3×3 mà mỗi hàng ngang, dọc, chéo cộng lại đều bằng 15.
              Hậu Thiên là nền của phong thuỷ, la bàn, cửu cung phi tinh; ngũ hành của bát quái trong bảng dưới cũng theo Hậu Thiên.
            </p>
          </div>
        )}
      </section>

      <Card title="Tám quái theo Thuyết Quái truyện">
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-gray-400">
                <th className="px-2 py-1">Quái</th><th className="px-2">Tượng</th><th className="px-2">Tính</th>
                <th className="px-2">Gia đình</th><th className="px-2">Con vật</th><th className="px-2">Thân thể</th><th className="px-2">Hành</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(TRI).map((t) => (
                <tr key={t.vi} className="border-t border-gray-100 dark:border-gray-800">
                  <td className="px-2 py-1.5 font-semibold whitespace-nowrap">
                    <span className="text-base mr-1">{t.sym}</span>{t.vi} <span className="font-display text-gray-400">{t.hz}</span>
                  </td>
                  <td className="px-2">{t.tuong}</td><td className="px-2">{t.tinh}</td><td className="px-2">{t.nha}</td>
                  <td className="px-2">{t.vat}</td><td className="px-2">{t.than}</td><td className="px-2">{t.hanh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Quote
          hz="乾，健也。坤，順也。震，動也。巽，入也。坎，陷也。離，麗也。艮，止也。兌，說也。"
          hv="Càn, kiện dã. Khôn, thuận dã. Chấn, động dã. Tốn, nhập dã. Khảm, hãm dã. Ly, lệ dã. Cấn, chỉ dã. Đoài, duyệt dã."
          vi="Càn là mạnh. Khôn là thuận. Chấn là động. Tốn là thâm nhập. Khảm là hiểm hãm. Ly là bám (sáng). Cấn là dừng. Đoài là vui."
          src="Thuyết Quái truyện, chương 7 (con vật: chương 8, thân thể: chương 9, gia đình: chương 10)"
        />
      </Card>

      <Card title="Vì sao gọi là “gia đình” của bát quái?">
        <p>
          Càn (3 dương) là cha, Khôn (3 âm) là mẹ. Sáu quái còn lại là con: quái nào có <strong>một hào khác loại</strong> thì hào đó quyết định giới tính,
          và vị trí của nó cho biết thứ bậc. Ví dụ Chấn ☳ có một hào dương ở dưới cùng → con trai trưởng; Khảm ☵ dương ở giữa → con trai giữa;
          Cấn ☶ dương ở trên → con trai út. Tương tự Tốn, Ly, Đoài là ba con gái.
        </p>
        <Quote
          hz="震一索而得男，故謂之長男；巽一索而得女，故謂之長女。"
          hv="Chấn nhất sách nhi đắc nam, cố vị chi trưởng nam; Tốn nhất sách nhi đắc nữ, cố vị chi trưởng nữ."
          vi="Chấn là lần cầu thứ nhất mà được con trai, nên gọi là trưởng nam; Tốn là lần cầu thứ nhất mà được con gái, nên gọi là trưởng nữ."
          src="Thuyết Quái truyện, chương 10"
        />
      </Card>
    </div>
  )
}
