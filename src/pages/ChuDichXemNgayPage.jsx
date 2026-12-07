import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { CHI, TRUC, VIEC, xemNgay, hopViec, LY_THUAN_PHONG } from '../data/xemNgay'

const THU = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
const MAU = {
  tot: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800',
  binh: 'bg-white dark:bg-dark-card border-gray-100 dark:border-gray-800',
  xau: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800',
}
const NHAN = { tot: 'Ngày tốt', binh: 'Ngày bình thường', xau: 'Ngày xấu' }
const GIO = (z) => `${CHI[z]} (${String((z * 2 + 23) % 24).padStart(2, '0')}–${String((z * 2 + 1) % 24).padStart(2, '0')}h)`

function ChiTiet({ n }) {
  return (
    <section className="card p-5 space-y-3">
      <div>
        <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {n.d}/{n.m}/{n.y} · ngày {n.canChi}
        </div>
        <div className="text-sm text-gray-500">Âm lịch: ngày {n.am.day} tháng {n.am.month}{n.am.leap ? ' (nhuận)' : ''} · {NHAN[n.danhGia]}</div>
      </div>
      <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
        <li>
          <strong className={n.than[1] ? 'text-emerald-600' : 'text-rose-600'}>{n.than[1] ? 'Hoàng đạo' : 'Hắc đạo'}</strong> — thần {n.than[0]}.{' '}
          <span className="text-xs text-gray-500">{n.than[1] ? 'Ngày có thần tốt trực, làm việc thuận lợi hơn.' : 'Ngày có thần xấu trực, việc lớn nên cân nhắc.'}</span>
        </li>
        <li>
          Trực <strong className={n.truc.tot ? 'text-emerald-600' : 'text-rose-600'}>{n.truc.ten}</strong>:
          <span className="text-xs"> nên {n.truc.nen}; tránh {n.truc.tranh}.</span>
        </li>
        <li>
          Sao <strong className={n.tu.tot ? 'text-emerald-600' : 'text-rose-600'}>{n.tu.ten}</strong> ({n.tu.ten} {n.tu.dieu} {n.tu.vat}) — nhị thập bát tú,
          chòm phương {n.tu.phuong}.{' '}
          <span className="text-xs text-gray-500">{n.tu.tot ? 'Sao tốt: thuận cho phần lớn việc.' : 'Sao xấu: việc lớn nên cân nhắc.'}</span>
        </li>
        {n.sao.length > 0 && (
          <li>
            Sao trong ngày:
            <ul className="mt-1 ml-4 space-y-0.5">
              {n.sao.map((x) => (
                <li key={x.ten} className="text-xs">
                  <strong className={x.tot ? 'text-emerald-600' : 'text-rose-600'}>{x.tot ? '★' : '✕'} {x.ten}</strong>: {x.y}
                </li>
              ))}
            </ul>
          </li>
        )}
        {n.ky.map(([t, y]) => <li key={t}><strong className="text-rose-600">{t}</strong>: <span className="text-xs">{y}</span></li>)}
        {n.xung && <li><strong className="text-rose-600">Xung tuổi</strong>: <span className="text-xs">ngày {CHI[n.chi]} xung với tuổi của bạn, tránh việc quan trọng.</span></li>}
        <li>
          Giờ hoàng đạo: <span className="text-xs">{n.gioHoangDao.filter((z) => z !== n.gioSatChu && z !== n.gioThoTu).map(GIO).join(', ')}</span>
          {n.gioHoangDao.some((z) => z === n.gioSatChu || z === n.gioThoTu) && (
            <span className="text-xs text-rose-500"> (bỏ giờ {n.gioHoangDao.filter((z) => z === n.gioSatChu || z === n.gioThoTu).map((z) => CHI[z]).join(', ')} vì trùng giờ xấu)</span>
          )}
        </li>
        <li>
          Giờ xấu: <strong className="text-rose-600">Sát chủ</strong> <span className="text-xs">{GIO(n.gioSatChu)}</span> ·{' '}
          <strong className="text-rose-600">Thọ tử</strong> <span className="text-xs">{GIO(n.gioThoTu)}</span>
          <span className="text-xs text-gray-500"> — dân gian kiêng khởi sự, xuất hành, động thổ vào giờ này.</span>
          <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 mt-2">
            {n.gio.map((g) => (
              <div key={g.z} title={`${GIO(g.z)} · ${g.than}`}
                className={`rounded-md p-1 text-center text-[10px] leading-tight border ${g.satChu || g.thoTu ? 'bg-rose-50 border-rose-300 dark:bg-rose-900/30 dark:border-rose-700' : g.hoangDao ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/20 dark:border-emerald-800' : 'border-gray-100 dark:border-gray-800'}`}>
                <div className="font-bold text-gray-800 dark:text-gray-100">{CHI[g.z]}</div>
                <div className="text-gray-400">{String((g.z * 2 + 23) % 24).padStart(2, '0')}h</div>
                <div className={g.hoangDao ? 'text-emerald-600' : 'text-gray-400'}>{g.hoangDao ? 'HĐ' : '·'}</div>
                {g.satChu && <div className="text-rose-600 font-semibold">S.chủ</div>}
                {g.thoTu && <div className="text-rose-600 font-semibold">T.tử</div>}
                <div className={`mt-0.5 ${g.ltp.tot ? 'text-sky-600 dark:text-sky-400' : 'text-gray-400'}`}>{g.ltp.viet}</div>
              </div>
            ))}
          </div>
        </li>
        <li>
          Giờ xuất hành <strong>Lý Thuần Phong</strong> <span className="text-xs text-gray-500">(hàng chữ xanh trong dải giờ trên)</span>:
          <ul className="mt-1 ml-4 space-y-0.5">
            {LY_THUAN_PHONG.map((t) => (
              <li key={t.ten} className="text-xs">
                <strong className={t.tot ? 'text-sky-600 dark:text-sky-400' : 'text-rose-600'}>{t.ten}</strong>{' '}
                <span className="text-gray-500">({n.gio.filter((g) => g.ltp.ten === t.ten).map((g) => GIO(g.z)).join(', ')})</span>: {t.y}
              </li>
            ))}
          </ul>
        </li>
        <li>
          Khổng Minh Lục Diệu: ngày <strong className={n.lucDieu[1] ? 'text-emerald-600' : 'text-rose-600'}>{n.lucDieu[0]}</strong>{' '}
          <span className="text-xs">— {n.lucDieu[2]}</span>
        </li>
        <li>Xuất hành: Hỷ thần hướng <strong>{n.hyThan}</strong>, Tài thần hướng <strong>{n.taiThan}</strong>.</li>
        <li className="text-xs text-gray-500">
          Hợp với việc: {Object.keys(VIEC).filter((v) => hopViec(n, v)).join(', ') || 'không có việc lớn nào đủ điều kiện'}.
        </li>
      </ul>
    </section>
  )
}

export default function ChuDichXemNgayPage() {
  const navigate = useNavigate()
  const [sp] = useSearchParams()
  const nay = new Date()
  const [thang, setThang] = useState({ y: nay.getFullYear(), m: nay.getMonth() + 1 })
  const [chon, setChon] = useState({ y: nay.getFullYear(), m: nay.getMonth() + 1, d: nay.getDate() })
  const [tuoi, setTuoi] = useState(sp.get('tuoi') || '')
  const [viec, setViec] = useState('')
  const namTuoi = Number(tuoi)
  const chiTuoi = namTuoi > 1800 && namTuoi < 2200 ? (namTuoi + 8) % 12 : null

  const soNgay = new Date(thang.y, thang.m, 0).getDate()
  const dau = (new Date(thang.y, thang.m - 1, 1).getDay() + 6) % 7
  const ngay = Array.from({ length: soNgay }, (_, i) => xemNgay(thang.y, thang.m, i + 1, chiTuoi))
  const doiThang = (k) => setThang(({ y, m }) => { const t = new Date(y, m - 1 + k, 1); return { y: t.getFullYear(), m: t.getMonth() + 1 } })
  const nChon = xemNgay(chon.y, chon.m, chon.d, chiTuoi)
  const hop = viec ? ngay.filter((n) => hopViec(n, viec)) : []

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">← Chu Dịch Nguyên Tác</button>
      <div className="text-center space-y-2">
        <div className="text-4xl">📅</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Xem ngày tốt xấu</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Hoàng đạo, hắc đạo, 12 trực, nhị thập bát tú, sao tốt xấu (Thiên Đức, Nguyệt Đức…), ngày kỵ dân gian, giờ hoàng đạo và hướng xuất hành theo lịch truyền thống.
        </p>
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap gap-3 items-center text-sm">
          <label className="flex items-center gap-2 text-xs text-gray-500">Năm sinh (âm lịch) của bạn
            <input type="number" value={tuoi} onChange={(e) => setTuoi(e.target.value)} placeholder="vd 1990"
              className="w-24 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm text-center" />
          </label>
          {chiTuoi != null && <span className="text-xs text-gray-500">tuổi {CHI[chiTuoi]}: ngày {CHI[(chiTuoi + 6) % 12]} là ngày xung</span>}
        </div>
        <div className="flex flex-wrap gap-1.5 items-center">
          <span className="text-xs text-gray-500 mr-1">Tìm ngày để:</span>
          {Object.keys(VIEC).map((v) => (
            <button key={v} onClick={() => setViec(viec === v ? '' : v)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${viec === v ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`}>{v}</button>
          ))}
        </div>
        {viec && (
          <p className="text-xs text-gray-600 dark:text-gray-300">
            {hop.length ? <>Tháng này có <strong>{hop.length}</strong> ngày hợp {viec.toLowerCase()} (viền xanh đậm): {hop.map((n) => `${n.d}/${n.m}`).join(', ')}.</> : <>Tháng này không có ngày nào đủ điều kiện cho {viec.toLowerCase()}; thử tháng khác.</>}
            {' '}Điều kiện: hoàng đạo, trực {VIEC[viec].join('/')}, không phạm ngày kỵ, không có sao xấu{chiTuoi != null ? ', không xung tuổi' : ''}.
          </p>
        )}
      </div>

      <div className="card p-3 space-y-2">
        <div className="flex justify-between items-center">
          <button onClick={() => doiThang(-1)} className="btn-secondary px-3 py-1 text-sm">←</button>
          <div className="font-bold text-gray-900 dark:text-gray-100">Tháng {thang.m}/{thang.y}</div>
          <button onClick={() => doiThang(1)} className="btn-secondary px-3 py-1 text-sm">→</button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {THU.map((t) => <div key={t} className="text-[11px] font-semibold text-gray-400">{t}</div>)}
          {Array.from({ length: dau }, (_, i) => <div key={`e${i}`} />)}
          {ngay.map((n) => {
            const laChon = chon.y === n.y && chon.m === n.m && chon.d === n.d
            const homNay = n.y === nay.getFullYear() && n.m === nay.getMonth() + 1 && n.d === nay.getDate()
            const hv = hopViec(n, viec)
            return (
              <button key={n.d} onClick={() => setChon({ y: n.y, m: n.m, d: n.d })}
                className={`rounded-lg border p-1 min-h-[64px] flex flex-col items-center text-[10px] leading-tight ${MAU[n.danhGia]} ${laChon ? 'ring-2 ring-primary' : ''} ${hv ? 'outline outline-2 outline-emerald-500' : ''} ${viec && !hv ? 'opacity-40' : ''}`}>
                <span className={`text-sm font-bold ${homNay ? 'text-primary' : 'text-gray-900 dark:text-gray-100'}`}>{n.d}</span>
                <span className="text-gray-400">{n.am.day === 1 ? `${n.am.day}/${n.am.month}` : n.am.day}</span>
                <span className={n.than[1] ? 'text-emerald-600' : 'text-gray-400'}>{n.than[1] ? '● HĐ' : '○'}</span>
                <span className="text-gray-500">{n.truc.ten} · <span className={n.tu.tot ? 'text-emerald-600' : ''}>{n.tu.ten}</span></span>
                {(n.xung || n.ky.length > 0) && <span className="text-rose-500 font-semibold">{n.xung ? 'xung' : 'kỵ'}</span>}
                {n.sao.length > 0 && (
                  <span className="text-[9px]">
                    {n.sao.filter((x) => x.tot).length > 0 && <span className="text-amber-500">{'★'.repeat(Math.min(3, n.sao.filter((x) => x.tot).length))}</span>}
                    {n.sao.some((x) => !x.tot) && <span className="text-rose-500">✕</span>}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        <p className="text-[11px] text-gray-400">
          Ô xanh: ngày tốt · ô đỏ: ngày xấu · ● HĐ: hoàng đạo · số nhỏ: ngày âm · chữ dưới cùng: trực · sao nhị thập bát tú (xanh là sao tốt) · ★ sao tốt như Thiên Đức, Nguyệt Đức · ✕ sao xấu như Vãng vong, Tứ ly. Bấm một ngày để xem chi tiết.
        </p>
      </div>

      <ChiTiet n={nChon} />

      <section className="card p-5 space-y-3 text-sm text-gray-700 dark:text-gray-300">
        <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">Cách tính</h2>
        <ul className="list-disc ml-5 space-y-1 text-xs">
          <li>
            <strong>Hoàng đạo, hắc đạo</strong>: 12 thần Thanh Long, Minh Đường, Thiên Hình, Chu Tước, Kim Quỹ, Kim Đường, Bạch Hổ, Ngọc Đường, Thiên Lao,
            Huyền Vũ, Tư Mệnh, Câu Trận lần lượt trực các ngày; sáu thần tốt là hoàng đạo. Thanh Long khởi theo tháng âm: “Dần Thân gia Tý, Mão Dậu gia Dần,
            Thìn Tuất gia Thìn, Tỵ Hợi gia Ngọ, Tý Ngọ gia Thân, Sửu Mùi gia Tuất”. Giờ hoàng đạo tính cùng phép ấy theo chi của ngày.
          </li>
          <li>
            <strong>12 trực</strong> theo tháng tiết khí (tháng Dần bắt đầu từ Lập xuân): ngày có chi trùng chi tháng là trực Kiến, rồi Trừ, Mãn, Bình…
            “Trừ, Nguy, Định, Chấp, Thành, Khai” là các trực tốt. Ngày giao tiết thì trực lặp lại.
          </li>
          <li>
            <strong>Giờ Sát chủ</strong> theo tháng âm: tháng 1 và 7 giờ Dần, 2 và 8 giờ Tỵ, 3 và 9 giờ Thân, 4 và 10 giờ Thìn, 5 và 11 giờ Dậu, 6 và 12 giờ Mão.{' '}
            <strong>Giờ Thọ tử</strong> theo chi ngày: Tý–Sửu, Sửu–Ngọ, Dần–Ngọ, Mão–Tỵ, Thìn–Tỵ, Tỵ–Ngọ, Ngọ–Mùi, Mùi–Ngọ, Thân–Mão, Dậu–Tỵ, Tuất–Mùi, Hợi–Ngọ.
            Cả hai là bảng dân gian chép trên các trang lịch Việt; chính nguồn ghi giờ Thọ tử là “không mang tính qui luật”, và có nơi dùng bảng Thọ tử theo
            tháng khác hẳn.
          </li>
          <li>
            <strong>Giờ xuất hành Lý Thuần Phong</strong> (Tiểu Lục Nhâm): sáu trạng thái Đại An, Tốc Hỷ, Lưu Niên, Xích Khẩu, Tiểu Cát, Tuyệt Lộ xoay vòng.
            Giờ Tý ứng với số (tháng âm − 1 + ngày âm − 1) chia 6 lấy dư, mỗi giờ sau tiến một bậc, nên hai giờ cách nhau 6 (Tý–Ngọ, Sửu–Mùi…) luôn cùng loại.
            Thứ tự trên là thứ tự lịch Việt đang dùng; bản gốc Trung Hoa xếp Lưu Liên đứng trước Tốc Hỷ. Đã đối chiếu khớp với một số ngày trên{' '}
            <a href="https://www.xemlicham.com/am-lich/nam/2026/thang/12/ngay/7" target="_blank" rel="noreferrer" className="text-primary hover:underline">xemlicham.com</a>.{' '}
            <strong>Khổng Minh Lục Diệu</strong> của ngày dùng cùng số đó với thứ tự gốc Đại An, Lưu Liên, Tốc Hỷ, Xích Khẩu, Tiểu Cát, Không Vong.
          </li>
          <li><strong>Ngày kỵ dân gian</strong>: Tam nương (3, 7, 13, 18, 22, 27), Nguyệt kỵ (5, 14, 23) và 13 ngày Dương công kỵ nhật, đều tính theo ngày âm.</li>
          <li>
            <strong>Nhị thập bát tú</strong>: 28 chòm sao (Giác, Cang, Đê, Phòng… Chẩn) luân phiên trực mỗi ngày, chu kỳ 28 ngày. Mỗi sao gắn một trong
            thất diệu (Mộc, Kim, Thổ, Nhật, Nguyệt, Hoả, Thuỷ) trùng với thứ trong tuần: sao thuộc Nhật luôn vào Chủ nhật, Nguyệt vào thứ Hai… 14 sao tốt:
            Giác, Phòng, Vĩ, Cơ, Đẩu, Thất, Bích, Lâu, Vị, Tất, Sâm, Tỉnh, Trương, Chẩn; vài sách xếp một số sao khác đi.
          </li>
          <li>
            <strong>Sao theo ngày</strong> (thần sát), tính theo tháng tiết khí như <em>Hiệp Kỷ Biện Phương Thư</em>: Thiên Đức (tháng Giêng ngày Đinh, tháng Hai
            Thân, tháng Ba Nhâm, tháng Tư Tân, tháng Năm Hợi, tháng Sáu Giáp, tháng Bảy Quý, tháng Tám Dần, tháng Chín Bính, tháng Mười Ất, tháng Một Tỵ,
            tháng Chạp Canh) và Thiên Đức hợp; Nguyệt Đức theo tam hợp của tháng (Dần Ngọ Tuất: Bính; Thân Tý Thìn: Nhâm; Hợi Mão Mùi: Giáp; Tỵ Dậu Sửu:
            Canh) và Nguyệt Đức hợp; Thiên Xá (xuân Mậu Dần, hạ Giáp Ngọ, thu Mậu Thân, đông Giáp Tý); Thiên Hỷ; Vãng vong; Tứ ly, Tứ tuyệt (ngày trước
            hai phân, hai chí và bốn tiết lập, tính theo thiên văn). Nhiều trang lịch Việt dùng bảng Thiên Đức khác (theo chi ngày), và Sát chủ, Thọ tử mỗi
            nguồn một bảng nên chưa đưa vào.
          </li>
          <li><strong>Đánh giá</strong> ghép từ hoàng đạo/hắc đạo, trực tốt/xấu, sao nhị thập bát tú (nhẹ hơn), sao tốt xấu theo ngày, ngày kỵ và xung tuổi; đây là cách tóm tắt của công cụ, không phải một bảng cổ.</li>
          <li>
            Lịch vạn niên còn dùng nhiều yếu tố khác (hàng chục thần sát khác như Thiên Ân, Mẫu Thương, Sát chủ, Thọ tử…) chưa có ở đây,
            và các sách có chỗ khác nhau. Chọn ngày chỉ là tham khảo theo phong tục; sự chuẩn bị chu đáo mới quyết định việc thành.
          </li>
        </ul>
      </section>

      <p className="text-[11px] text-gray-400 text-center">
        Liên quan: <Link to="/chu-dich/tu-vi" className="text-primary hover:underline">Tử Vi Đẩu Số</Link> ·{' '}
        <Link to="/chu-dich/ky-mon" className="text-primary hover:underline">Kỳ Môn Độn Giáp</Link> ·{' '}
        <Link to={`/chu-dich/sao-han${tuoi ? `?tuoi=${tuoi}` : ''}`} className="text-primary hover:underline">Sao hạn, Tam tai, Kim lâu</Link>
      </p>
    </div>
  )
}
