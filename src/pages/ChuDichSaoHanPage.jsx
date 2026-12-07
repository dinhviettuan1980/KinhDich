import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { canChi, xemNam, SAO_Y } from '../data/saoHan'
import { solar2lunar } from '../data/amlich'

const MAU = { tot: 'text-emerald-600 dark:text-emerald-400', trung: 'text-amber-600 dark:text-amber-400', xau: 'text-rose-600 dark:text-rose-400' }
const NEN = { tot: 'bg-emerald-50 dark:bg-emerald-900/20', trung: 'bg-amber-50 dark:bg-amber-900/20', xau: 'bg-rose-50 dark:bg-rose-900/20' }

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-2">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

export default function ChuDichSaoHanPage() {
  const navigate = useNavigate()
  const [sp] = useSearchParams()
  const nay = new Date()
  const namAmNay = solar2lunar(nay.getDate(), nay.getMonth() + 1, nay.getFullYear()).year
  const [namSinh, setNamSinh] = useState(sp.get('tuoi') || '1990')
  const [laNam, setLaNam] = useState(sp.get('gt') !== 'nu')
  const [namXem, setNamXem] = useState(namAmNay)
  const ns = Number(namSinh), nx = Number(namXem)
  const hopLe = ns > 1900 && ns < 2100 && nx >= ns && nx < ns + 120
  const r = hopLe ? xemNam(ns, laNam, nx) : null
  const nut = (on) => `px-4 py-2 rounded-xl text-sm font-semibold ${on ? 'bg-amber-500 text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`
  const input = 'px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm w-28 text-center'

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">← Chu Dịch Nguyên Tác</button>
      <div className="text-center space-y-2">
        <div className="text-4xl">⭐</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Sao hạn · Tam tai · Kim lâu</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Xem sao chiếu mệnh trong năm, năm phạm Tam tai, tuổi Kim lâu và Hoang ốc theo tục lệ Việt Nam.
        </p>
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap gap-3 items-end">
          <label className="text-xs text-gray-500 space-y-1"><div>Năm sinh (âm lịch)</div>
            <input type="number" value={namSinh} onChange={(e) => setNamSinh(e.target.value)} className={input} /></label>
          <div className="flex gap-2">
            <button onClick={() => setLaNam(true)} className={nut(laNam)}>Nam</button>
            <button onClick={() => setLaNam(false)} className={nut(!laNam)}>Nữ</button>
          </div>
          <label className="text-xs text-gray-500 space-y-1"><div>Xem năm (âm lịch)</div>
            <div className="flex gap-1 items-center">
              <button onClick={() => setNamXem(nx - 1)} className="btn-secondary px-2 py-1 text-xs">−</button>
              <input type="number" value={namXem} onChange={(e) => setNamXem(e.target.value)} className={input} />
              <button onClick={() => setNamXem(nx + 1)} className="btn-secondary px-2 py-1 text-xs">+</button>
            </div></label>
        </div>
        <p className="text-[11px] text-gray-400">Người sinh trước Tết âm lịch thì lấy năm âm trước đó. Tuổi tính theo tuổi âm (tuổi mụ): năm sinh là 1 tuổi.</p>
      </div>

      {r && (
        <>
          <div className="card p-4 text-sm text-gray-700 dark:text-gray-300">
            {laNam ? 'Nam' : 'Nữ'} tuổi <strong>{canChi(ns)}</strong> ({ns}), năm <strong>{r.canChiXem}</strong> ({nx}): <strong>{r.tuoi} tuổi</strong> âm.
          </div>

          <Card title="🌟 Sao chiếu mệnh (Cửu diệu)">
            <div className={`rounded-xl p-3 ${NEN[r.sao.loai]}`}>
              <div className={`text-lg font-bold ${MAU[r.sao.loai]}`}>{r.sao.ten}</div>
              <p className="text-sm">{r.sao.y}</p>
              <p className="text-xs text-gray-500 mt-1">Theo tục dâng sao giải hạn, sao {r.sao.ten} cúng vào ngày {r.sao.ngay} âm lịch hằng tháng.</p>
            </div>
          </Card>

          <Card title="🔥 Tam tai">
            <p>
              Tuổi {r.tamTai.nhom.join(', ')} (cùng nhóm tam hợp) gặp Tam tai vào các năm <strong>{r.tamTai.cacNam.join(', ')}</strong>.
            </p>
            {r.tamTai.pham
              ? <p className="text-rose-600 dark:text-rose-400 font-semibold">Năm {r.canChiXem} là năm Tam tai thứ {r.tamTai.thu} (năm {['đầu', 'giữa', 'cuối'][r.tamTai.thu - 1]}).</p>
              : <p className="text-emerald-600 dark:text-emerald-400">Năm {r.canChiXem} không phạm Tam tai.</p>}
            <p className="text-xs text-gray-500">Dân gian kiêng khởi sự việc lớn (làm nhà, cưới hỏi, mở hàng) trong ba năm Tam tai, hay cúng giải hạn vào đầu năm.</p>
          </Card>

          <Card title="🏠 Kim lâu và Hoang ốc (cưới hỏi, làm nhà)">
            <p>
              Kim lâu: {r.tuoi} chia 9 dư {r.kimLau.du}.{' '}
              {r.kimLau.pham
                ? <strong className="text-rose-600 dark:text-rose-400">Phạm {r.kimLau.ten} ({r.kimLau.y}).</strong>
                : <strong className="text-emerald-600 dark:text-emerald-400">Không phạm Kim lâu.</strong>}
            </p>
            <p>
              Hoang ốc: tuổi {r.tuoi} rơi vào cung <strong className={r.hoangOc.tot ? 'text-emerald-600' : 'text-rose-600'}>{r.hoangOc.ten}</strong> ({r.hoangOc.y}).
            </p>
            <p className="text-xs text-gray-500">
              Khi cưới hỏi, dân gian xét Kim lâu theo tuổi cô dâu; khi làm nhà xét Kim lâu, Hoang ốc và Tam tai theo tuổi gia chủ (người đàn ông trụ cột).
              Gặp tuổi phạm, người ta thường “mượn tuổi” người khác đứng ra làm.
            </p>
          </Card>

          <Card title="📆 12 năm tới">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead><tr className="text-gray-400 text-left">
                  <th className="py-1">Năm</th><th>Tuổi</th><th>Sao</th><th>Tam tai</th><th>Kim lâu</th><th>Hoang ốc</th>
                </tr></thead>
                <tbody>
                  {Array.from({ length: 12 }, (_, i) => xemNam(ns, laNam, nx + i)).map((x) => (
                    <tr key={x.namXem} className="border-t border-gray-100 dark:border-gray-800">
                      <td className="py-1">{x.namXem} <span className="text-gray-400">{x.canChiXem}</span></td>
                      <td>{x.tuoi}</td>
                      <td className={MAU[x.sao.loai]}>{x.sao.ten}</td>
                      <td className={x.tamTai.pham ? 'text-rose-600 font-semibold' : 'text-gray-300'}>{x.tamTai.pham ? `năm ${x.tamTai.thu}` : '—'}</td>
                      <td className={x.kimLau.pham ? 'text-rose-600' : 'text-gray-300'}>{x.kimLau.pham ? x.kimLau.ten.replace('Kim lâu ', '') : '—'}</td>
                      <td className={x.hoangOc.tot ? 'text-emerald-600' : 'text-rose-500'}>{x.hoangOc.ten}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      <Card title="Cách tính">
        <ul className="list-disc ml-5 space-y-1 text-xs">
          <li>
            <strong>Cửu diệu</strong>: chín sao luân phiên chiếu mệnh, mỗi năm một sao, chu kỳ 9 năm theo tuổi âm. Nam ở tuổi 10, 19, 28, 37… gặp La Hầu rồi
            lần lượt Thổ Tú, Thuỷ Diệu, Thái Bạch, Thái Dương, Vân Hớn, Kế Đô, Thái Âm, Mộc Đức; nữ cùng tuổi ấy gặp Kế Đô rồi Vân Hớn, Mộc Đức, Thái Âm,
            Thổ Tú, La Hầu, Thái Dương, Thái Bạch, Thuỷ Diệu. Ba sao tốt: Thái Dương, Thái Âm, Mộc Đức; ba sao xấu: La Hầu, Kế Đô, Thái Bạch.
            Ngày cúng: {Object.entries(SAO_Y).map(([k, v]) => `${k} ${v.ngay}`).join(', ')}.
          </li>
          <li><strong>Tam tai</strong>: Thân Tý Thìn gặp Dần Mão Thìn; Dần Ngọ Tuất gặp Thân Dậu Tuất; Hợi Mão Mùi gặp Tỵ Ngọ Mùi; Tỵ Dậu Sửu gặp Hợi Tý Sửu.</li>
          <li><strong>Kim lâu</strong>: tuổi âm chia 9 dư 1 (thân), 3 (thê), 6 (tử), 8 (lục súc) là phạm.</li>
          <li><strong>Hoang ốc</strong>: đếm tuổi âm theo vòng 6 cung Nhất Cát, Nhì Nghi, Tam Địa Sát, Tứ Tấn Tài, Ngũ Thọ Tử, Lục Hoang Ốc; ba cung 1, 2, 4 tốt.</li>
          <li>
            Chưa có tám <strong>hạn</strong> (Huỳnh Tuyền, Tam Kheo, Ngũ Mộ…) vì bảng ở các nguồn chưa thống nhất. Đây là tín ngưỡng dân gian, nên hiểu như
            một nét văn hoá; sức khoẻ và công việc phụ thuộc vào cách mình sống và làm.
          </li>
        </ul>
      </Card>

      <p className="text-[11px] text-gray-400 text-center">
        Liên quan: <Link to="/chu-dich/tu-vi" className="text-primary hover:underline">Tử Vi Đẩu Số</Link> ·{' '}
        <Link to={`/chu-dich/xem-ngay?tuoi=${namSinh}`} className="text-primary hover:underline">Xem ngày tốt xấu</Link>
      </p>
    </div>
  )
}
