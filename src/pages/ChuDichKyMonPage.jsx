import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { anDiaBan, lapBan } from '../data/kyMon'

// Kỳ Môn Độn Giáp — trang kiến thức + Địa bàn (an Lục nghi, Tam kỳ theo cục).
// Cửu cung Lạc Thư, vẽ Nam ở trên: hàng trên 4-9-2, giữa 3-5-7, dưới 8-1-6
const GRID = [4, 9, 2, 3, 5, 7, 8, 1, 6]
const CUNG = {
  1: { quai: 'Khảm', huong: 'Bắc', mon: 'Hưu', tinh: 'Thiên Bồng' },
  2: { quai: 'Khôn', huong: 'Tây Nam', mon: 'Tử', tinh: 'Thiên Nhuế' },
  3: { quai: 'Chấn', huong: 'Đông', mon: 'Thương', tinh: 'Thiên Xung' },
  4: { quai: 'Tốn', huong: 'Đông Nam', mon: 'Đỗ', tinh: 'Thiên Phụ' },
  5: { quai: 'Trung cung', huong: 'Giữa', mon: '—', tinh: 'Thiên Cầm' },
  6: { quai: 'Càn', huong: 'Tây Bắc', mon: 'Khai', tinh: 'Thiên Tâm' },
  7: { quai: 'Đoài', huong: 'Tây', mon: 'Kinh', tinh: 'Thiên Trụ' },
  8: { quai: 'Cấn', huong: 'Đông Bắc', mon: 'Sinh', tinh: 'Thiên Nhậm' },
  9: { quai: 'Ly', huong: 'Nam', mon: 'Cảnh', tinh: 'Thiên Anh' },
}
const KY = ['Ất', 'Bính', 'Đinh']
const GIAP = { Mậu: 'Giáp Tý', Kỷ: 'Giáp Tuất', Canh: 'Giáp Thân', Tân: 'Giáp Ngọ', Nhâm: 'Giáp Thìn', Quý: 'Giáp Dần' }
const MON_TOT = { Khai: 1, Hưu: 1, Sinh: 1, Tử: -1, Kinh: -1, Thương: -1, Đỗ: 0, Cảnh: 0 }
const THAN_TOT = { 'Trực Phù': 1, 'Thái Âm': 1, 'Lục Hợp': 1, 'Cửu Địa': 1, 'Cửu Thiên': 1, 'Đằng Xà': -1, 'Bạch Hổ': -1, 'Huyền Vũ': -1 }
const donHienTai = () => (lapBan(new Date()).duong ? 'duong' : 'am')

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-3">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

function DiaBan() {
  const [don, setDon] = useState(donHienTai())
  const [cuc, setCuc] = useState(1)
  const ban = anDiaBan(don === 'duong', cuc)
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        {[['duong', 'Dương độn'], ['am', 'Âm độn']].map(([k, v]) => (
          <button key={k} onClick={() => setDon(k)}
            className={`flex-1 py-2 rounded-xl text-sm font-semibold ${don === k ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`}>
            {v}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 items-center">
        <span className="text-xs text-gray-500 mr-1">Cục:</span>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button key={n} onClick={() => setCuc(n)}
            className={`w-8 h-8 rounded-lg text-sm font-bold ${cuc === n ? 'bg-amber-500 text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`}>
            {n}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {GRID.map((n) => {
          const c = CUNG[n], can = ban[n], ky = KY.includes(can)
          return (
            <div key={n} className={`rounded-lg p-2 text-center border ${n === cuc ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-dark-card/50'}`}>
              <div className="text-[10px] text-gray-400">{n} · {c.quai}</div>
              <div className={`text-xl font-bold ${ky ? 'text-rose-600 dark:text-rose-400' : 'text-gray-900 dark:text-gray-100'}`}>{can}</div>
              <div className="text-[10px] text-gray-500">{GIAP[can] ? `ẩn ${GIAP[can]}` : 'tam kỳ'}</div>
              {n !== 5 && (
                <div className={`text-[10px] mt-1 font-semibold ${MON_TOT[c.mon] > 0 ? 'text-emerald-600' : MON_TOT[c.mon] < 0 ? 'text-rose-500' : 'text-gray-500'}`}>
                  {c.mon} môn
                </div>
              )}
              <div className="text-[10px] text-gray-400">{c.tinh}</div>
            </div>
          )
        })}
      </div>
      <p className="text-[11px] text-gray-400">
        {don === 'duong' ? 'Dương' : 'Âm'} độn {cuc} cục: Mậu khởi ở cung {cuc}, rồi Kỷ, Canh, Tân, Nhâm, Quý, Đinh, Bính, Ất lần lượt{' '}
        {don === 'duong' ? 'thuận (1→2→…→9)' : 'nghịch (9→8→…→1)'}. Bát môn và cửu tinh ở đây là vị trí gốc (định bàn); khi lập bàn theo giờ (mục bên dưới),
        chúng xoay theo Trực phù, Trực sử. Hôm nay đang trong kỳ <strong>{donHienTai() === 'duong' ? 'Dương' : 'Âm'} độn</strong> (tính theo hoàng kinh Mặt Trời).
      </p>
    </div>
  )
}

const pad = (n) => String(n).padStart(2, '0')
const toInput = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

function BanGio() {
  const [t, setT] = useState(toInput(new Date()))
  const date = new Date(t)
  if (Number.isNaN(date.getTime())) return null
  const b = lapBan(date)
  const mon = (m) => (MON_TOT[m] > 0 ? 'text-emerald-600 dark:text-emerald-400' : MON_TOT[m] < 0 ? 'text-rose-500' : 'text-gray-500')
  return (
    <div className="space-y-3">
      <div className="flex gap-2 items-center">
        <input type="datetime-local" value={t} onChange={(e) => setT(e.target.value)}
          className="flex-1 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm" />
        <button onClick={() => setT(toInput(new Date()))} className="btn-secondary text-xs px-3 py-2">Bây giờ</button>
      </div>
      <div className="rounded-xl bg-gray-50 dark:bg-dark-card/50 p-3 text-xs space-y-1">
        <div className="text-base font-bold text-gray-900 dark:text-gray-100">
          {b.duong ? 'Dương' : 'Âm'} độn {b.cuc} cục
          {b.phucNgam && <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">Phục ngâm</span>}
          {b.phanNgam && <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">Phản ngâm</span>}
        </div>
        <div>Ngày <strong>{b.ngay}</strong>, giờ <strong>{b.gio}</strong> · tiết <strong>{b.tiet}</strong> ({b.hoangKinh.toFixed(1)}°) · {b.nguyen} (phù đầu {b.phuDau})</div>
        <div>Tuần thủ {b.tuanThu} · Trực phù <strong>{b.trucPhu}</strong> · Trực sử <strong>{b.trucSu} môn</strong> · Tuần không {b.khongChi.join(', ')}</div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {GRID.map((n) => {
          const c = b.cung[n]
          if (n === 5) {
            return (
              <div key={n} className="rounded-lg p-2 text-center border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-dark-card/50 flex flex-col justify-center">
                <div className="text-[10px] text-gray-400">5 · Trung cung</div>
                <div className="text-lg font-bold text-gray-500">{c.dia}</div>
                <div className="text-[10px] text-gray-400">Cầm ký cung Khôn</div>
              </div>
            )
          }
          return (
            <div key={n} className={`rounded-lg p-1.5 text-center border text-[11px] leading-tight space-y-0.5 ${n === b.dich ? 'border-amber-400 bg-amber-50 dark:bg-amber-900/20' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-dark-card/50'}`}>
              <div className="text-[10px] text-gray-400">{n} · {CUNG[n].quai}{c.khong && <span className="ml-1 text-rose-400" title="Tuần không">○</span>}</div>
              <div className={`font-semibold ${THAN_TOT[c.than] > 0 ? 'text-indigo-600 dark:text-indigo-300' : 'text-gray-500'}`}>{c.than}</div>
              <div className="text-gray-700 dark:text-gray-300">{c.tinh}{c.cam ? ' + Cầm' : ''}</div>
              <div className={`font-bold ${c.thien.length > 1 ? 'text-sm' : 'text-base'}`}>
                <span className={c.thien.some((x) => KY.includes(x)) ? 'text-rose-600 dark:text-rose-400' : 'text-gray-900 dark:text-gray-100'}>{c.thien.join('·')}</span>
                <span className="text-gray-300 dark:text-gray-600 mx-0.5">/</span>
                <span className={KY.includes(c.dia) ? 'text-rose-500' : 'text-gray-500'}>{c.dia}</span>
              </div>
              <div className={`font-semibold ${mon(c.mon)}`}>{c.mon} môn</div>
            </div>
          )
        })}
      </div>
      <p className="text-[11px] text-gray-400">
        Mỗi cung, từ trên xuống: bát thần · cửu tinh · <em>can thiên bàn / can địa bàn</em> · bát môn. Ô viền vàng là cung có can giờ, nơi sao Trực phù tới;
        ○ là cung tuần không.
      </p>
      <details className="text-xs text-gray-600 dark:text-gray-400">
        <summary className="cursor-pointer text-primary">Các bước tính bàn này</summary>
        <ol className="list-decimal ml-5 mt-2 space-y-1">
          <li>Hoàng kinh Mặt Trời {b.hoangKinh.toFixed(2)}° → tiết <strong>{b.tiet}</strong> → {b.duong ? 'Dương' : 'Âm'} độn.</li>
          <li>Ngày {b.ngay}; ngày Giáp/Kỷ gần nhất (phù đầu) là {b.phuDau} → <strong>{b.nguyen}</strong> → tra bảng ra <strong>{b.cuc} cục</strong>.</li>
          <li>An địa bàn: Mậu khởi ở cung {b.cuc}, các can còn lại đi {b.duong ? 'thuận' : 'nghịch'}.</li>
          <li>Giờ {b.gio} thuộc tuần {b.tuanThu}. Can {b.nghi} nằm ở cung {b.phuCung} → sao gốc ở đó là Trực phù ({b.trucPhu}), cửa gốc là Trực sử ({b.trucSu}){b.phuCung === 5 ? '; cung 5 không có cửa nên ký sang cung 2' : ''}.</li>
          <li>Can giờ {b.canGio}{b.canGio === 'Giáp' ? ` (Giáp ẩn dưới ${b.nghi})` : ''} nằm ở cung {b.dich} → đưa sao Trực phù tới cung {b.dich}, cả vòng cửu tinh xoay theo, mang can địa bàn gốc của mình lên làm can thiên bàn.</li>
          <li>Từ cung {b.phuCung}, Trực sử đi {b.buoc} bước {b.duong ? 'thuận' : 'nghịch'} (mỗi giờ kể từ đầu tuần một cung) → tới cung {b.suTho}; bát môn xoay theo.</li>
          <li>Bát thần: Trực Phù đứng cùng sao Trực phù, các thần còn lại xếp {b.duong ? 'thuận' : 'nghịch'} chiều kim đồng hồ.</li>
        </ol>
      </details>
      <p className="text-[11px] text-gray-400 italic">
        Bàn tính theo phép <strong>chuyển bàn</strong>, định cục bằng <strong>sách bổ</strong> (lấy đúng tiết khí đang ở, không xét siêu thần tiếp khí),
        giờ Tý từ 23h tính sang ngày mới, bát thần dùng Bạch Hổ, Huyền Vũ. Phái khác (phi bàn, trí nhuận) có thể ra bàn khác. Giờ theo đồng hồ máy;
        sát ranh giới tiết khí (vài phút) có thể lệch cục. Bàn chỉ để học cách lập, không phải lời đoán.
      </p>
    </div>
  )
}

export default function ChuDichKyMonPage() {
  const navigate = useNavigate()
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🧭</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Kỳ Môn Độn Giáp</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Môn thuật số chọn thời điểm và phương hướng, xây trên cửu cung Lạc Thư, bát quái Hậu Thiên, can chi và 24 tiết khí. Đứng đầu “tam thức”
          cùng Thái Ất và Lục Nhâm.
        </p>
      </div>

      <div className="card p-4 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
        <strong>Quan hệ với Kinh Dịch:</strong> Kỳ Môn mượn bát quái Hậu Thiên và Lạc Thư, nhưng <em>không</em> dùng 64 quẻ hay lời quẻ, lời hào của Chu Dịch.
        Nó thuộc dòng thuật số phát triển song song, nên ở đây được giới thiệu như kiến thức liên quan để hiểu bối cảnh, không phải một phần của kinh văn.
      </div>

      <Card title="1. Tên gọi nói lên cấu trúc">
        <ul className="space-y-2">
          <li><strong>Kỳ (奇)</strong>: <em>Tam kỳ</em>, ba can Ất, Bính, Đinh, được coi là “quý nhân”, tượng mặt trời, mặt trăng, sao.</li>
          <li><strong>Môn (門)</strong>: <em>Bát môn</em>, tám cửa: Hưu, Sinh, Thương, Đỗ, Cảnh, Tử, Kinh, Khai. Khai, Hưu, Sinh là ba cửa tốt; Tử, Kinh, Thương là cửa xấu; Đỗ, Cảnh tuỳ việc.</li>
          <li>
            <strong>Độn Giáp (遁甲)</strong>: can Giáp, đứng đầu mười can, tượng vị chủ tướng, không hiện ra mà “ẩn” dưới sáu can <em>Lục nghi</em>:
            Giáp Tý ẩn ở Mậu, Giáp Tuất ở Kỷ, Giáp Thân ở Canh, Giáp Ngọ ở Tân, Giáp Thìn ở Nhâm, Giáp Dần ở Quý.
          </li>
        </ul>
      </Card>

      <Card title="2. Bốn tầng của một bàn Kỳ Môn">
        <ol className="list-decimal ml-5 space-y-1">
          <li><strong>Địa bàn</strong>: Lục nghi, Tam kỳ an cố định theo cục (xem bên dưới).</li>
          <li><strong>Thiên bàn</strong>: <em>Cửu tinh</em> (Thiên Bồng, Nhuế, Xung, Phụ, Cầm, Tâm, Trụ, Nhậm, Anh) xoay theo giờ, dẫn đầu là sao <em>Trực phù</em>.</li>
          <li><strong>Nhân bàn</strong>: <em>Bát môn</em> xoay theo giờ, dẫn đầu là cửa <em>Trực sử</em>.</li>
          <li><strong>Thần bàn</strong>: <em>Bát thần</em> (Trực Phù, Đằng Xà, Thái Âm, Lục Hợp, Bạch Hổ, Huyền Vũ, Cửu Địa, Cửu Thiên) đi theo Trực phù.</li>
        </ol>
        <p>Người xem tìm cung có “kỳ, môn, thần” tốt hội tụ để chọn hướng đi, giờ làm việc; đây là lý do Kỳ Môn gắn với binh pháp.</p>
      </Card>

      <Card title="3. Âm độn, Dương độn và 1080 cục">
        <ul className="list-disc ml-5 space-y-1">
          <li><strong>Dương độn</strong>: từ Đông chí đến trước Hạ chí (dương khí tăng), an các can thuận chiều 1 → 9.</li>
          <li><strong>Âm độn</strong>: từ Hạ chí đến trước Đông chí (âm khí tăng), an nghịch chiều 9 → 1.</li>
          <li>Mỗi tiết khí chia 3 nguyên (thượng, trung, hạ), mỗi nguyên 5 ngày = 60 giờ dùng chung một <strong>cục</strong> (số 1–9).</li>
          <li>2 độn × 9 cục = 18 cục; mỗi cục ứng 60 giờ can chi → 18 × 60 = <strong>1080 cục</strong>, con số nổi tiếng của Kỳ Môn.</li>
        </ul>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Xác định một giờ thuộc cục nào phải dựa vào tiết khí và ngày “phù đầu” (ngày Giáp hoặc Kỷ đứng đầu mỗi nguyên); các phái xử lý chỗ lệch
          giữa phù đầu và tiết khí khác nhau (sách bổ, trí nhuận), nên cùng một giờ có thể ra cục khác nhau.
        </p>
      </Card>

      <Card title="🧪 Địa bàn theo cục">
        <DiaBan />
      </Card>

      <Card title="🧮 Lập bàn theo giờ">
        <BanGio />
      </Card>

      <Card title="4. Lịch sử">
        <p>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 font-semibold">truyền thuyết</span>{' '}
          Hoàng Đế đánh Xi Vưu được thần nữ truyền phép, Phong Hậu soạn ra 4320 cục; Khương Tử Nha rút còn 72 cục, Trương Lương đời Hán gọn lại
          thành 18 cục. Dân gian còn gắn Kỳ Môn với Gia Cát Lượng.
        </p>
        <p>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 font-semibold">tư liệu</span>{' '}
          Kỳ Môn hình thành dần trong truyền thống binh âm dương gia, được biên soạn thành hệ thống từ khoảng đời Đường, Tống; các bản sách phổ biến
          ngày nay phần lớn có từ đời Minh, Thanh. Ở Việt Nam, Kỳ Môn cùng Thái Ất, Lục Nhâm thuộc nhóm thuật số được giới nho sĩ nghiên cứu.
        </p>
      </Card>

      <p className="text-[11px] text-gray-400 text-center">
        Liên quan: <Link to="/chu-dich/bat-quai" className="text-primary hover:underline">Bát quái & Lạc Thư</Link> ·{' '}
        <Link to="/chu-dich/mai-hoa" className="text-primary hover:underline">Mai Hoa Dịch Số</Link> ·{' '}
        <Link to="/chu-dich/tu-vi" className="text-primary hover:underline">Tử Vi Đẩu Số</Link>
      </p>
    </div>
  )
}
