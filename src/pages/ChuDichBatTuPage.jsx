import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { lapTuTru, truNam, HANH, hanhCan, HANH_CHI, NHAT_CHU_Y, THAP_THAN_Y, CHI, thanSat, THAN_SAT_Y, quanHe, QUAN_HE_Y, truongSinh, TRUONG_SINH_Y, cachCuc } from '../data/batTu'

const MAU_HANH = [
  'text-emerald-600 dark:text-emerald-400',
  'text-rose-600 dark:text-rose-400',
  'text-amber-700 dark:text-amber-400',
  'text-slate-500 dark:text-slate-300',
  'text-sky-600 dark:text-sky-400',
]
const NEN_HANH = ['bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-slate-400', 'bg-sky-500']

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-2">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

const fmt = (d) => d.toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })

function BangTru({ r }) {
  // Thứ tự truyền thống đọc từ phải sang trái: Năm – Tháng – Ngày – Giờ; ở đây bày Giờ → Năm từ trái sang
  const cot = [r.tru[3], r.tru[2], r.tru[1], r.tru[0]]
  const o = 'px-1 py-2 text-center border-t border-gray-100 dark:border-dark-border'
  return (
    <div className="card p-3 overflow-x-auto">
      <table className="w-full text-sm min-w-[320px]">
        <thead>
          <tr className="text-[11px] uppercase tracking-wider text-gray-400">
            <th className="w-16"></th>
            {cot.map((p) => <th key={p.ten} className="py-1 font-bold">Trụ {p.ten}</th>)}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="text-[11px] text-gray-400">Thập thần</td>
            {cot.map((p) => <td key={p.ten} className={`${o} text-xs ${p.ten === 'Ngày' ? 'font-bold text-primary' : 'text-gray-500 dark:text-gray-400'}`}>{p.than}</td>)}
          </tr>
          <tr>
            <td className="text-[11px] text-gray-400">Thiên can</td>
            {cot.map((p) => (
              <td key={p.ten} className={`${o} text-xl font-display font-bold ${MAU_HANH[hanhCan(p.c)]}`}>
                {p.can}<div className="text-[10px] font-sans font-normal opacity-70">{p.c % 2 ? 'âm' : 'dương'} {HANH[hanhCan(p.c)]}</div>
              </td>
            ))}
          </tr>
          <tr>
            <td className="text-[11px] text-gray-400">Địa chi</td>
            {cot.map((p) => (
              <td key={p.ten} className={`${o} text-xl font-display font-bold ${MAU_HANH[HANH_CHI[p.z]]}`}>
                {p.chi}<div className="text-[10px] font-sans font-normal opacity-70">{HANH[HANH_CHI[p.z]]}{r.khongVong.includes(p.z) && p.ten !== 'Ngày' ? ' · Không vong' : ''}</div>
              </td>
            ))}
          </tr>
          <tr>
            <td className="text-[11px] text-gray-400">Tàng can</td>
            {cot.map((p) => (
              <td key={p.ten} className={`${o} text-xs space-y-0.5`}>
                {p.tang.map((t, i) => (
                  <div key={i} className={i ? 'opacity-70' : ''}>
                    <span className={`font-semibold ${MAU_HANH[hanhCan(t.c)]}`}>{t.can}</span>{' '}
                    <span className="text-gray-400">{t.than}</span>
                  </div>
                ))}
              </td>
            ))}
          </tr>
          <tr>
            <td className="text-[11px] text-gray-400">Nạp âm</td>
            {cot.map((p) => <td key={p.ten} className={`${o} text-[11px] text-gray-500 dark:text-gray-400`}>{p.napAm}</td>)}
          </tr>
          <tr>
            <td className="text-[11px] text-gray-400">Trường sinh</td>
            {cot.map((p) => <td key={p.ten} className={`${o} text-[11px] text-gray-600 dark:text-gray-300`} title="Nhật chủ ở chi này">{truongSinh(r.nhat, p.z)}</td>)}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

function NguHanh({ r }) {
  const max = Math.max(...r.demTang)
  const nh = hanhCan(r.nhat)
  const tiLe = r.phe / r.tong
  return (
    <Card title="⚖️ Ngũ hành trong tám chữ">
      <div className="space-y-1.5">
        {HANH.map((h, i) => (
          <div key={h} className="flex items-center gap-2 text-xs">
            <span className={`w-10 font-semibold ${MAU_HANH[i]}`}>{h}</span>
            <div className="flex-1 h-3 bg-gray-100 dark:bg-dark-border rounded-full overflow-hidden">
              <div className={`h-full ${NEN_HANH[i]}`} style={{ width: `${(r.demTang[i] / max) * 100}%` }} />
            </div>
            <span className="w-24 text-right text-gray-500 dark:text-gray-400">{r.dem[i]} chữ · {r.demTang[i].toFixed(1)} điểm</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        "Chữ" đếm 4 can + 4 chi (chi lấy hành chính). "Điểm" cộng thêm tàng can: can lộ 1, chủ khí 1, trung khí 0,5, dư khí 0,3.
        {r.dem.some((x) => x === 0) && <> Thiếu hẳn hành: <strong>{HANH.filter((_, i) => r.dem[i] === 0).join(', ')}</strong> (trong 8 chữ lộ).</>}
      </p>
      <div className="rounded-xl bg-gray-50 dark:bg-dark-card p-3 text-sm">
        Nhật chủ <strong className={MAU_HANH[nh]}>{r.tru[2].can} {HANH[nh]}</strong>. Lệnh tháng {CHI[r.tru[1].z]} thuộc {HANH[r.lenhThang]} →{' '}
        {r.dacLenh ? <strong className="text-emerald-600 dark:text-emerald-400">đắc lệnh</strong> : <strong className="text-rose-600 dark:text-rose-400">thất lệnh</strong>}.
        Phe trợ Nhật chủ (cùng hành + hành sinh ra mình, tức Tỷ–Kiếp và Ấn) chiếm <strong>{Math.round(tiLe * 100)}%</strong> tổng điểm
        → ước lượng thô: <strong>{tiLe >= 0.5 ? 'thân vượng (mạnh)' : 'thân nhược (yếu)'}</strong>.
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Đây chỉ là phép đếm giản lược để học. Thầy Tử Bình còn xét thông căn, thấu can, hợp hoá, xung hình… trước khi kết luận vượng nhược và chọn Dụng thần.
        </div>
      </div>
    </Card>
  )
}

const HOP = new Set(['Ngũ hợp', 'Lục hợp', 'Tam hợp cục', 'Bán hợp', 'Tam hội'])
function DongQuanHe({ q }) {
  const hop = HOP.has(q.loai)
  return (
    <li className="flex gap-2 items-start">
      <span className={`flex-shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${hop ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'}`}>{q.loai}</span>
      <span>
        <strong>{q.chu}</strong>{q.hoa ? <> → hoá {q.hoa}</> : null}{' '}
        <span className="text-gray-500 dark:text-gray-400">({[...new Set(q.tru)].map((t) => /^\d/.test(t) ? `năm ${t}` : t.startsWith('Vận') ? 'đại vận' : `trụ ${t}`).join(' · ')})</span>
      </span>
    </li>
  )
}

function CachCuc({ r }) {
  const k = cachCuc(r)
  const mau = { cát: 'text-emerald-600 dark:text-emerald-400', hung: 'text-rose-600 dark:text-rose-400', trung: 'text-amber-600 dark:text-amber-400' }[k.nhom]
  const ts = r.tru.map((p) => ({ ten: p.ten, chi: p.chi, g: truongSinh(r.nhat, p.z) }))
  return (
    <Card title="🏛️ Cách cục (theo Tử Bình chân thuyên)">
      <p className="text-base"><strong className={mau}>{k.ten}</strong> <span className="text-xs text-gray-500 dark:text-gray-400">({k.nhom === 'cát' ? 'cát thần, thuận dụng' : k.nhom === 'hung' ? 'hung thần, nghịch dụng: cần chế hoá' : 'không lấy làm cách, xét thần khác'})</span></p>
      <p className="text-xs text-gray-500 dark:text-gray-400">{k.ly}</p>
      <p>{k.y}</p>
      <p className="text-gray-600 dark:text-gray-400">{k.ghi}</p>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-xl bg-emerald-50 dark:bg-emerald-900/20 p-2">
          <div className="font-semibold text-emerald-700 dark:text-emerald-300 mb-0.5">Hỷ thần lộ trên can</div>
          {k.coHy.length ? k.coHy.map((x) => <div key={x.tru}>{x.can} ({x.than}) · trụ {x.tru}</div>) : <div className="text-gray-500">Chưa thấy</div>}
        </div>
        <div className="rounded-xl bg-rose-50 dark:bg-rose-900/20 p-2">
          <div className="font-semibold text-rose-700 dark:text-rose-300 mb-0.5">Kỵ thần lộ trên can</div>
          {k.coKy.length ? k.coKy.map((x) => <div key={x.tru}>{x.can} ({x.than}) · trụ {x.tru}</div>) : <div className="text-gray-500">Không có</div>}
        </div>
      </div>
      <div className="text-xs">
        <div className="font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Nhật chủ {r.tru[2].can} qua 12 cung trường sinh:</div>
        {ts.map((x) => <div key={x.ten}>Trụ {x.ten} ({x.chi}): <strong>{x.g}</strong> <span className="text-gray-500 dark:text-gray-400">· {TRUONG_SINH_Y[x.g]}</span></div>)}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Quy tắc: lấy cách ở lệnh tháng; can tàng trong chi tháng mà thấu lên can năm, tháng, giờ thì dùng (ưu tiên chủ khí); không thấu thì lấy chủ khí. Lộc và Kiếp ở tháng không thành cách. Đây là bước định cách sơ bộ; xét thành cách hay phá cách còn phải xem hợp, xung, độ vượng suy của từng thần.
      </p>
    </Card>
  )
}

function ThanSat({ r }) {
  const ds = thanSat(r)
  return (
    <Card title="✨ Thần sát">
      {ds.length === 0 ? <p>Không có thần sát nào trong bảng tra cơ bản rơi vào tứ trụ này.</p> : (
        <ul className="space-y-2">
          {ds.map((t) => (
            <li key={t.ten + t.chi}>
              <strong>{t.ten}</strong> tại <strong>{t.chi}</strong> <span className="text-gray-500 dark:text-gray-400">(trụ {t.tru.join(', ')} · tra theo {t.goc})</span>
              <div className="text-gray-600 dark:text-gray-400 text-xs">{THAN_SAT_Y[t.ten]}</div>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Tra theo can ngày: Thiên Ất quý nhân, Văn Xương, Lộc thần, Dương nhận (chỉ can dương). Tra theo chi năm và chi ngày (nhóm tam hợp): Dịch mã, Đào hoa, Hoa cái, Kiếp sát. Thần sát chỉ là phần phụ; Tử Bình chân thuyên coi trọng cách cục và ngũ hành hơn.
      </p>
    </Card>
  )
}

function QuanHe({ r }) {
  const ds = quanHe(r.tru)
  const loai = [...new Set(ds.map((q) => q.loai))]
  return (
    <Card title="🔗 Hợp – xung – hình – hại giữa bốn trụ">
      {ds.length === 0 ? <p>Bốn trụ không có hợp, xung, hình, hại, phá nào đáng kể với nhau: lá số khá "tĩnh".</p> : <ul className="space-y-1.5">{ds.map((q, i) => <DongQuanHe key={i} q={q} />)}</ul>}
      {loai.length > 0 && (
        <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1 pt-1">
          {loai.map((l) => <div key={l}><strong>{l}</strong>: {QUAN_HE_Y[l]}</div>)}
        </div>
      )}
    </Card>
  )
}

function DaiVan({ r, namNay }) {
  const hienTai = r.daiVan.findIndex((v, i) => namNay >= v.nam && (i === r.daiVan.length - 1 || namNay < r.daiVan[i + 1].nam))
  const ln = truNam(namNay, r.nhat)
  return (
    <Card title="🛤️ Đại vận (mỗi vận 10 năm)">
      <p>
        {r.thuan ? 'Dương nam / âm nữ → đi thuận' : 'Âm nam / dương nữ → đi nghịch'} từ trụ tháng. Từ lúc sinh tới tiết {r.thuan ? 'sau' : 'trước'} là{' '}
        <strong>{r.khoi.soNgay.toFixed(1)} ngày</strong> → khởi vận sau <strong>{r.khoi.nam} năm {r.khoi.thang} tháng</strong> (3 ngày = 1 năm).
      </p>
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {r.daiVan.map((v, i) => (
          <div key={i} className={`flex-shrink-0 w-[4.5rem] rounded-xl p-2 text-center ${i === hienTai ? 'bg-primary/10 ring-2 ring-primary' : 'bg-gray-50 dark:bg-dark-card'}`}>
            <div className="text-[10px] text-gray-400">{v.tuoi} tuổi</div>
            <div className={`font-display font-bold ${MAU_HANH[hanhCan(v.c)]}`}>{v.can}</div>
            <div className={`font-display font-bold ${MAU_HANH[HANH_CHI[v.z]]}`}>{v.chi}</div>
            <div className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight mt-0.5">{v.than}</div>
            <div className="text-[10px] text-gray-400 leading-tight">{truongSinh(r.nhat, v.z)}</div>
            <div className="text-[10px] text-gray-400">{v.nam}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Năm {namNay} (tính từ Lập xuân) là <strong className={MAU_HANH[hanhCan(ln.c)]}>{ln.can}</strong>{' '}
        <strong className={MAU_HANH[HANH_CHI[ln.z]]}>{ln.chi}</strong>, can năm là <strong>{ln.than}</strong> của Nhật chủ.
        {hienTai >= 0 && <> Đang ở vận {r.daiVan[hienTai].can} {r.daiVan[hienTai].chi} ({r.daiVan[hienTai].than}).</>}
      </p>
      {(() => {
        const them = [ln, ...(hienTai >= 0 ? [r.daiVan[hienTai]] : [])].map((x) => x.ten)
        const ds = quanHe([...r.tru, ln, ...(hienTai >= 0 ? [r.daiVan[hienTai]] : [])])
          .filter((q) => q.tru.some((t) => them.includes(t)))
        return ds.length > 0 && (
          <div>
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">Đại vận hiện tại và năm {namNay} tác động vào lá số:</div>
            <ul className="space-y-1.5 text-xs">{ds.map((q, i) => <DongQuanHe key={i} q={q} />)}</ul>
          </div>
        )
      })()}
    </Card>
  )
}

export default function ChuDichBatTuPage() {
  const navigate = useNavigate()
  const [sp] = useSearchParams()
  const [ngay, setNgay] = useState(sp.get('ngay') || '1990-05-15')
  const [gio, setGio] = useState(sp.get('gio') || '08:00')
  const [nam, setNam] = useState(sp.get('gt') !== 'nu')
  const [tyMuon, setTyMuon] = useState(false)

  const r = useMemo(() => {
    const [y, m, d] = ngay.split('-').map(Number)
    const [h, mi] = gio.split(':').map(Number)
    if (!y || y < 1900 || y > 2100 || !m || !d || isNaN(h)) return null
    return lapTuTru({ y, m, d, h, mi: mi || 0 }, nam, tyMuon)
  }, [ngay, gio, nam, tyMuon])

  const namNay = useMemo(() => {
    const n = new Date()
    return lapTuTru({ y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), h: 12 }, true).namTuTru
  }, [])

  const thanXuatHien = r ? [...new Set(r.tru.flatMap((p, i) => [i === 2 ? null : p.than, ...p.tang.map((t) => t.than)]).filter((x) => x && x !== 'Nhật chủ'))] : []
  const nut = (on) => `px-4 py-2 rounded-xl text-sm font-semibold ${on ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`
  const input = 'px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm'
  const h = Number(gio.split(':')[0])

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">← Chu Dịch Nguyên Tác</button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🀄</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Tứ Trụ · Bát Tự</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Bốn trụ năm – tháng – ngày – giờ sinh, mỗi trụ một can một chi: tám chữ. Phép Tử Bình lấy can ngày làm "Nhật chủ" (chính mình) rồi xét quan hệ ngũ hành với bảy chữ còn lại.
        </p>
      </div>

      <div className="card p-4 space-y-3">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <input type="date" value={ngay} onChange={(e) => setNgay(e.target.value)} className={input} aria-label="Ngày sinh dương lịch" />
          <input type="time" value={gio} onChange={(e) => setGio(e.target.value)} className={input} aria-label="Giờ sinh" />
          <button className={nut(nam)} onClick={() => setNam(true)}>Nam</button>
          <button className={nut(!nam)} onClick={() => setNam(false)}>Nữ</button>
        </div>
        <p className="text-xs text-center text-gray-400">Ngày dương lịch, giờ Việt Nam (UTC+7). Không biết giờ sinh thì vẫn xem được 3 trụ đầu.</p>
        {h === 23 && (
          <label className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <input type="checkbox" checked={tyMuon} onChange={(e) => setTyMuon(e.target.checked)} />
            Tính giờ Tý muộn (23h) vào ngày hôm đó (mặc định: 23h đã sang ngày mới)
          </label>
        )}
      </div>

      {r && (
        <>
          {r.ganTiet && (
            <div className="card p-3 border-l-4 border-amber-400 text-xs text-gray-600 dark:text-gray-300">
              ⚠️ Giờ sinh rất sát lúc giao tiết ({fmt(r.tietTruoc)} / {fmt(r.tietSau)}). Trụ tháng{r.tiet === 'Lập xuân' ? ' và trụ năm' : ''} có thể khác nếu giờ sinh lệch vài phút; hãy đối chiếu lịch vạn niên.
            </div>
          )}
          <BangTru r={r} />
          <p className="text-xs text-center text-gray-400">
            Tháng tiết <strong>{r.tiet}</strong> (từ {fmt(r.tietTruoc)} đến {fmt(r.tietSau)}) · Năm tứ trụ {r.namTuTru} · Không vong (theo trụ ngày): {r.khongVong.map((z) => CHI[z]).join(', ')}
          </p>

          <Card title={`🌱 Nhật chủ ${r.tru[2].can} (${r.tru[2].c % 2 ? 'âm' : 'dương'} ${HANH[hanhCan(r.nhat)]})`}>
            <p>{NHAT_CHU_Y[r.tru[2].can]}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Tượng của mười can theo truyền thống Tử Bình. Tính cách thực tế còn tuỳ cả tám chữ, không chỉ can ngày.</p>
          </Card>

          <NguHanh r={r} />
          <CachCuc r={r} />

          <Card title="🔟 Thập thần xuất hiện trong lá số">
            <ul className="space-y-1.5">
              {thanXuatHien.map((t) => (
                <li key={t}><strong>{t}</strong>: <span className="text-gray-600 dark:text-gray-400">{THAP_THAN_Y[t]}</span></li>
              ))}
            </ul>
            {(() => {
              const thieu = Object.keys(THAP_THAN_Y).filter((t) => !thanXuatHien.includes(t))
              return thieu.length > 0 && <p className="text-xs text-gray-500 dark:text-gray-400">Không có: {thieu.join(', ')}.</p>
            })()}
          </Card>

          <ThanSat r={r} />
          <QuanHe r={r} />
          <DaiVan r={r} namNay={namNay} />
        </>
      )}

      <Card title="📐 Cách tính">
        <ul className="list-disc ml-5 space-y-1">
          <li><strong>Trụ năm</strong> đổi tại <em>Lập xuân</em> (Mặt Trời ở hoàng kinh 315°, khoảng 4/2), không phải Tết âm lịch.</li>
          <li><strong>Trụ tháng</strong> đổi tại 12 <em>tiết</em> (315° + 30°·k): Lập xuân mở tháng Dần, Kinh trập tháng Mão… Can tháng theo <em>Ngũ Hổ Độn</em>: năm Giáp/Kỷ khởi Bính Dần, Ất/Canh khởi Mậu Dần, Bính/Tân khởi Canh Dần, Đinh/Nhâm khởi Nhâm Dần, Mậu/Quý khởi Giáp Dần.</li>
          <li><strong>Trụ ngày</strong> theo vòng 60 liên tục từ số ngày Julius: can = (JDN + 9) mod 10, chi = (JDN + 1) mod 12. Từ 23h tính sang ngày mới (có tuỳ chọn giờ Tý muộn).</li>
          <li><strong>Trụ giờ</strong> theo <em>Ngũ Thử Độn</em>: ngày Giáp/Kỷ khởi Giáp Tý, Ất/Canh khởi Bính Tý, Bính/Tân khởi Mậu Tý, Đinh/Nhâm khởi Canh Tý, Mậu/Quý khởi Nhâm Tý.</li>
          <li><strong>Thập thần</strong>: so hành và âm dương của mỗi can với Nhật chủ (cùng hành / ta sinh / ta khắc / khắc ta / sinh ta, mỗi loại chia cùng hoặc khác âm dương).</li>
          <li><strong>Đại vận</strong>: dương nam, âm nữ đi thuận tới tiết sau; âm nam, dương nữ đi nghịch về tiết trước; số ngày chia 3 ra tuổi khởi vận.</li>
          <li>Thời điểm tiết tính bằng công thức vị trí Mặt Trời (Meeus), sai số vài phút. Tuổi trong đại vận là tuổi thực (tròn năm).</li>
        </ul>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Tham khảo: Từ Tử Bình, <em>Uyên Hải Tử Bình</em>; Thẩm Hiếu Chiêm, <em>Tử Bình chân thuyên</em>; Nhậm Thiết Tiều, <em>Trích Thiên Tuỷ xiển vi</em>. Trang này dùng để học cấu trúc lá số, không thay thế cho quyết định đời sống.
        </p>
      </Card>

      <div className="text-xs text-center text-gray-500 dark:text-gray-400 space-x-3">
        <span>Liên quan:</span>
        <Link to="/chu-dich/tu-vi" className="text-primary hover:underline">Lá số Tử Vi</Link>
        <Link to="/chu-dich/xem-ngay" className="text-primary hover:underline">Xem ngày</Link>
        <Link to="/chu-dich/sao-han" className="text-primary hover:underline">Sao hạn</Link>
        <Link to="/chu-dich/ky-mon" className="text-primary hover:underline">Kỳ Môn</Link>
      </div>
    </div>
  )
}
