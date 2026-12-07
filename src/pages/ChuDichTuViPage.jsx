import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CHI, CAT, SAT, HANH_SAO, SANG, doSang, laSoTuDuong, lapLaSo, luuNien } from '../data/tuVi'
import { solar2lunar } from '../data/amlich'
import { timCachCuc } from '../data/tuViCachCuc'
import { moTaNam, soTuoi, nhomTuoi } from '../data/tuoiHop'
import { CUNG_Y, SAO_Y, HOA_Y, TUAN_TRIET, TRUONG_SINH_Y } from '../data/tuViYNghia'

// Vị trí 12 cung trên lưới 4×4 (Tỵ góc trên trái, đi thuận chiều kim đồng hồ)
const O = { 5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 9: [2, 4], 10: [3, 4], 11: [4, 4], 0: [4, 3], 1: [4, 2], 2: [4, 1], 3: [3, 1], 4: [2, 1] }
const MAU_HANH = { Kim: 'text-gray-500 dark:text-gray-300', Mộc: 'text-emerald-600 dark:text-emerald-400', Thuỷ: 'text-sky-700 dark:text-sky-400', Hoả: 'text-rose-600 dark:text-rose-400', Thổ: 'text-amber-700 dark:text-amber-400' }
const MAU_HOA = { 'Hoá Lộc': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300', 'Hoá Quyền': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300', 'Hoá Khoa': 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300', 'Hoá Kỵ': 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200' }
const GIO = CHI.map((c, i) => `${c} (${String((i * 2 + 23) % 24).padStart(2, '0')}–${String((i * 2 + 1) % 24).padStart(2, '0')}h)`)

function Card({ title, children }) {
  return (
    <section className="card p-5 space-y-3">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">{title}</h2>
      <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed space-y-2">{children}</div>
    </section>
  )
}

const MAU_SANG = { M: 'text-emerald-600 dark:text-emerald-400', V: 'text-emerald-600 dark:text-emerald-400', Đ: 'text-sky-600 dark:text-sky-400', B: 'text-gray-400', H: 'text-rose-500' }

function Sao({ ten, hoa, chinh, sang, luuHoa }) {
  const mau = chinh ? MAU_HANH[HANH_SAO[ten]] : CAT.has(ten) ? 'text-emerald-600 dark:text-emerald-400' : SAT.has(ten) ? 'text-rose-500' : 'text-gray-500 dark:text-gray-400'
  return (
    <div className={chinh ? `font-bold text-[12px] ${mau}` : `text-[10px] ${mau}`}>
      {ten}
      {sang && <span title={SANG[sang]} className={`ml-0.5 font-semibold ${chinh ? 'text-[10px]' : 'text-[9px]'} ${MAU_SANG[sang]}`}>({sang})</span>}
      {hoa && <span className={`ml-0.5 px-1 rounded text-[9px] font-semibold ${MAU_HOA[hoa]}`}>{hoa.replace('Hoá ', '')}</span>}
      {luuHoa && <span title={`${luuHoa} (lưu niên)`} className="ml-0.5 px-1 rounded text-[9px] font-semibold border border-fuchsia-400 text-fuchsia-600 dark:text-fuchsia-300">L.{luuHoa.replace('Hoá ', '')}</span>}
    </div>
  )
}

function LaSo({ ls, ln, chon, onChon }) {
  return (
    <div className="overflow-x-auto -mx-2 px-2">
      <div className="grid grid-cols-4 grid-rows-4 gap-px bg-gray-300 dark:bg-gray-700 border border-gray-300 dark:border-gray-700 min-w-[560px]">
        {ls.cung.map((c) => {
          const [r, col] = O[c.chi]
          const hanNay = ln && c.chi === ln.daiHanCung
          const tieuHanNay = ln && c.chi === ln.tieuHanCung
          return (
            <div key={c.chi} style={{ gridRow: r, gridColumn: col }} onClick={() => onChon(c.chi)} role="button" title="Bấm để xem luận giải cung này"
              className={`p-1.5 min-h-[150px] flex flex-col cursor-pointer hover:bg-gray-50 dark:hover:bg-dark-card/80 ${chon === c.chi ? 'outline outline-2 outline-amber-500 z-10' : ''} ${c.chi === ls.menh ? 'bg-amber-50 dark:bg-amber-900/20' : 'bg-white dark:bg-dark-card'} ${hanNay ? 'ring-2 ring-inset ring-primary' : ''}`}>
              {ln && (tieuHanNay || c.chi === ln.luuDaiHanCung || c.chi === ln.dongHanCung) && (
                <div className="-mx-1.5 -mt-1.5 mb-1 flex text-[9px] font-semibold text-center text-white">
                  {tieuHanNay && <span className="flex-1 bg-fuchsia-500">Tiểu hạn</span>}
                  {c.chi === ln.luuDaiHanCung && <span className="flex-1 bg-violet-600">Lưu đại hạn</span>}
                  {c.chi === ln.dongHanCung && <span className="flex-1 bg-amber-500">Đồng hạn</span>}
                </div>
              )}
              <div className="flex justify-between items-start text-[10px]">
                <span className="text-gray-400">{c.can} {CHI[c.chi]}</span>
                {ln && <span className="text-fuchsia-500 font-semibold" title={`Nguyệt hạn tháng ${ln.nguyetHan[c.chi]} năm ${ln.namXem}`}>Th.{ln.nguyetHan[c.chi]}</span>}
                <span className="font-semibold text-gray-500">{c.daiHan}</span>
              </div>
              <div className="text-center text-[11px] font-bold uppercase tracking-wide text-gray-800 dark:text-gray-100">
                {c.ten}{c.than && <span className="ml-1 text-[9px] px-1 rounded bg-primary text-white normal-case">Thân</span>}
              </div>
              <div className="text-center my-1 space-y-0.5">
                {c.chinh.length ? c.chinh.map((s) => <Sao key={s} ten={s} hoa={c.hoa[s]} sang={doSang(s, c.chi)} luuHoa={ln?.hoa[s]} chinh />) : <div className="text-[10px] text-gray-300 italic">vô chính diệu</div>}
              </div>
              <div className="flex-1 grid grid-cols-2 gap-x-1 leading-tight">
                {c.phu.map((s) => <Sao key={s} ten={s} hoa={c.hoa[s]} sang={doSang(s, c.chi)} luuHoa={ln?.hoa[s]} />)}
                {ln?.sao[c.chi].map((s) => <div key={s} className="text-[10px] text-fuchsia-600 dark:text-fuchsia-300">{s}</div>)}
              </div>
              <div className="flex justify-between text-[9px] text-gray-400 mt-1">
                <span>{c.ts}</span>
                <span className="text-fuchsia-500" title="Năm tiểu hạn đến cung này">TH {CHI[c.tieuHan]}</span>
                {(c.tuan || c.triet) && <span className="font-bold text-gray-600 dark:text-gray-300">{[c.tuan && 'Tuần', c.triet && 'Triệt'].filter(Boolean).join(' · ')}</span>}
                <span>{c.bs}</span>
              </div>
            </div>
          )
        })}
        <div style={{ gridRow: '2 / 4', gridColumn: '2 / 4' }} className="bg-gray-50 dark:bg-dark-card/60 p-3 text-[11px] text-gray-700 dark:text-gray-300 space-y-1 flex flex-col justify-center">
          <div className="text-center text-base font-display font-bold text-gray-900 dark:text-gray-100">Lá số Tử Vi</div>
          <div>Năm <strong>{ls.namCanChi}</strong> · {ls.amDuong}</div>
          <div>Âm lịch: ngày {ls.am.day} tháng {ls.am.month}{ls.am.leap ? ' (nhuận)' : ''}, giờ {CHI[ls.gio]}</div>
          <div>Bản mệnh: <strong>{ls.banMenh}</strong></div>
          <div>Cục: <strong>{ls.tenCuc}</strong> ({ls.napMenh})</div>
          <div>Mệnh tại <strong>{CHI[ls.menh]}</strong>, Thân tại <strong>{CHI[ls.than]}</strong> ({ls.cung[ls.than].ten})</div>
          <div>Mệnh chủ: {ls.menhChu} · Thân chủ: {ls.thanChu}</div>
          <div className="text-gray-400">Đại hạn đi {ls.thuan ? 'thuận' : 'nghịch'}, khởi {ls.cuc} tuổi; tiểu hạn đi {ls.nam ? 'thuận' : 'nghịch'}</div>
          {ln && (
            <div className="mt-1 pt-1 border-t border-gray-200 dark:border-gray-700 text-fuchsia-700 dark:text-fuchsia-300">
              Lưu niên {ln.canChi} ({ln.namXem}): {ln.tuoi} tuổi âm · đại hạn ở {ln.daiHanCung == null ? '—' : `${CHI[ln.daiHanCung]} (${ls.cung[ln.daiHanCung].ten})`}
              {' '}· tiểu hạn ở {CHI[ln.tieuHanCung]} ({ls.cung[ln.tieuHanCung].ten})
              {ln.luuDaiHanCung != null && <> · lưu đại hạn ở {CHI[ln.luuDaiHanCung]} ({ls.cung[ln.luuDaiHanCung].ten})</>}
              {ln.dongHanCung != null && <> · đồng hạn ở {CHI[ln.dongHanCung]} ({ls.cung[ln.dongHanCung].ten})</>}
              {' '}· nguyệt hạn tháng Giêng ở {CHI[ln.thangGieng]}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const SANG_CHU = { M: 'miếu', V: 'vượng', Đ: 'đắc', B: 'bình hoà', H: 'hãm' }

function YSao({ ten, chi, hoa, luuHoa }) {
  const y = SAO_Y[ten]
  if (!y) return null
  const sg = doSang(ten, chi)
  const xau = sg === 'H'
  return (
    <div className="space-y-0.5">
      <div className="text-sm">
        <strong className={xau ? 'text-rose-600 dark:text-rose-400' : 'text-gray-900 dark:text-gray-100'}>{ten}</strong>
        {y.loai && <span className="text-xs text-gray-400"> · {y.loai}</span>}
        {sg && <span className={`text-xs ml-1 ${MAU_SANG[sg]}`}>({SANG_CHU[sg]})</span>}
        {hoa && <span className={`ml-1 px-1 rounded text-[10px] font-semibold ${MAU_HOA[hoa]}`}>{hoa}</span>}
        {luuHoa && <span className="ml-1 px-1 rounded text-[10px] font-semibold border border-fuchsia-400 text-fuchsia-600 dark:text-fuchsia-300">{luuHoa} lưu niên</span>}
      </div>
      <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
        {y.tom}{' '}
        {y.tot && y.xau && (xau ? <span className="text-rose-600 dark:text-rose-400">{y.xau}</span> : sg === 'B' ? <>{y.tot} <span className="text-gray-400">(Ở cung bình hoà, sức tốt giảm.)</span></> : y.tot)}
      </p>
      {hoa && <p className="text-[11px] text-gray-500 dark:text-gray-400">↳ {hoa}: {HOA_Y[hoa]}</p>}
      {luuHoa && <p className="text-[11px] text-fuchsia-600 dark:text-fuchsia-300">↳ {luuHoa} lưu niên (chỉ trong năm đang xem): {HOA_Y[luuHoa]}</p>}
    </div>
  )
}

function LuanGiai({ ls, ln, chi }) {
  const c = ls.cung[chi]
  const doi = ls.cung[(chi + 6) % 12]
  const tamHop = [(chi + 4) % 12, (chi + 8) % 12].map((z) => ls.cung[z])
  const chinhTen = (x) => (x.chinh.length ? x.chinh.join(', ') : 'vô chính diệu')
  const ghi = []
  if (chi === ls.menh) ghi.push('Đây là cung Mệnh.')
  if (c.than) ghi.push('Thân cư tại đây: từ trung niên trở đi, đời sống xoay quanh việc của cung này.')
  if (ln && chi === ln.daiHanCung) ghi.push(`Đại hạn ${c.daiHan}–${c.daiHan + 9} tuổi đang đi qua cung này.`)
  if (ln && chi === ln.tieuHanCung) ghi.push(`Tiểu hạn năm ${ln.canChi} ở cung này.`)
  if (ln && chi === ln.luuDaiHanCung) ghi.push(`Lưu đại hạn năm ${ln.canChi} ở cung này.`)
  return (
    <section className="card p-5 space-y-4">
      <div>
        <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">
          📖 Luận giải cung {c.ten} <span className="text-gray-400 font-normal">({c.can} {CHI[chi]})</span>
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">Bấm vào một cung trên lá số để xem cung đó.</p>
      </div>
      <p className="text-sm text-gray-700 dark:text-gray-300">{CUNG_Y[c.ten]}</p>
      {ghi.length > 0 && <p className="text-xs text-primary font-semibold">{ghi.join(' ')}</p>}

      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Chính tinh</h3>
        {c.chinh.length ? c.chinh.map((s) => <YSao key={s} ten={s} chi={chi} hoa={c.hoa[s]} luuHoa={ln?.hoa[s]} />) : (
          <p className="text-xs text-gray-600 dark:text-gray-300">
            Vô chính diệu: cung không có chính tinh, phải mượn chính tinh ở cung xung chiếu ({doi.ten}: {chinhTen(doi)}) để luận, sức yếu hơn. Sách cho
            rằng cung vô chính diệu gặp Tuần, Triệt hoặc Địa Không, Địa Kiếp lại tốt hơn (“vô chính diệu đắc tam không”).
          </p>
        )}
      </div>

      {c.phu.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Phụ tinh</h3>
          {c.phu.map((s) => <YSao key={s} ten={s} chi={chi} hoa={c.hoa[s]} luuHoa={ln?.hoa[s]} />)}
        </div>
      )}

      <div className="space-y-1 text-xs text-gray-600 dark:text-gray-300">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Khác</h3>
        <p>Vòng Tràng sinh: <strong>{c.ts}</strong> ({TRUONG_SINH_Y[c.ts]}).</p>
        {c.tuan && <p>{TUAN_TRIET.tuan}</p>}
        {c.triet && <p>{TUAN_TRIET.triet}</p>}
        {ln?.sao[chi].length > 0 && (
          <p className="text-fuchsia-600 dark:text-fuchsia-300">
            Năm {ln.canChi} có {ln.sao[chi].join(', ')} lưu đến: mang tính chất của các sao ấy trong riêng năm này
            (Lưu Thái Tuế: việc nổi bật trong năm; Tang Môn, Bạch Hổ: tang chế, tai nạn, kiện tụng; Lộc Tồn: lộc; Kình, Đà: trở ngại; Mã: di chuyển).
          </p>
        )}
      </div>

      <div className="space-y-1 text-xs text-gray-600 dark:text-gray-300">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Tam phương tứ chính</h3>
        <p>Khi luận một cung phải xem cả cung xung chiếu và hai cung tam hợp, vì sao ở đó chiếu về:</p>
        <ul className="list-disc ml-5">
          <li>Xung chiếu: <strong>{doi.ten}</strong> ({CHI[doi.chi]}) — {chinhTen(doi)}</li>
          {tamHop.map((x) => <li key={x.chi}>Tam hợp: <strong>{x.ten}</strong> ({CHI[x.chi]}) — {chinhTen(x)}</li>)}
        </ul>
      </div>

      <p className="text-[11px] text-gray-400 italic">
        Đây là ý nghĩa từng sao tách riêng, tóm theo sách Tử Vi phổ biến. Luận thật phải tổng hợp các sao trong cả tam phương tứ chính, xét cách cục,
        hạn và nhiều yếu tố khác; không nên dùng đoạn này để quyết định việc lớn.
      </p>
    </section>
  )
}

const MAU_CACH = {
  tốt: 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20',
  trung: 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20',
  xấu: 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-900/20',
}
const NHAN_CACH = { tốt: 'Cách tốt', trung: 'Tốt xấu tuỳ sao đi kèm', xấu: 'Cách xấu' }

function CachCuc({ ls }) {
  const { ds, pha } = timCachCuc(ls)
  const thuTu = { tốt: 0, trung: 1, xấu: 2 }
  return (
    <section className="card p-5 space-y-3">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">🏛 Cách cục của lá số</h2>
      <p className="text-xs text-gray-500 dark:text-gray-400">
        Cách cục là những tổ hợp sao có tên riêng trong sách, xét chủ yếu ở cung Mệnh và tam phương tứ chính (Mệnh, Quan Lộc, Tài Bạch, Thiên Di).
      </p>
      {ds.length === 0 ? (
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Không thấy cách cục nổi bật nào trong danh sách. Phần lớn lá số như vậy; khi đó luận theo từng sao ở Mệnh và tam phương tứ chính (xem phần luận giải cung bên dưới).
        </p>
      ) : (
        <div className="grid gap-2">
          {[...ds].sort((a, b) => thuTu[a.loai] - thuTu[b.loai]).map((x) => (
            <div key={x.ten} className={`rounded-xl border p-3 space-y-1 ${MAU_CACH[x.loai]}`}>
              <div className="flex justify-between gap-2 items-baseline">
                <strong className="text-sm text-gray-900 dark:text-gray-100">{x.ten}</strong>
                <span className="text-[10px] text-gray-500 whitespace-nowrap">{NHAN_CACH[x.loai]}</span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">Vì: {x.ly}</p>
              <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed">{x.y}</p>
            </div>
          ))}
        </div>
      )}
      {pha.length > 0 && ds.some((x) => x.loai === 'tốt') && (
        <p className="text-xs text-rose-600 dark:text-rose-400">
          Lưu ý: cung Mệnh có {pha.join(', ')}. Theo sách, các yếu tố này có thể làm cách tốt giảm sức hoặc “phá cách”.
        </p>
      )}
      <p className="text-[11px] text-gray-400 italic">
        Công cụ dò khoảng 30 cách phổ biến với điều kiện ở mức thông dụng; nhiều sách đặt điều kiện chặt hơn (ví dụ đòi sao phải miếu vượng, không gặp
        sát tinh) và còn hàng trăm cách khác chưa có ở đây. Có cách tốt không có nghĩa là đời chắc chắn tốt, và ngược lại.
      </p>
    </section>
  )
}

const MAU_KET = { emerald: 'text-emerald-600 dark:text-emerald-400', amber: 'text-amber-600 dark:text-amber-400', rose: 'text-rose-600 dark:text-rose-400' }

function TuoiHop({ ls }) {
  const [muc, setMuc] = useState('cuoi')
  const [namKia, setNamKia] = useState(ls.am.year + (ls.nam ? 3 : -3))
  const [namKiaGioi, setNamKiaGioi] = useState(!ls.nam)
  const cuoi = muc === 'cuoi'
  const toi = moTaNam(ls.am.year, cuoi ? ls.nam : null)
  const g = nhomTuoi(toi.chi)
  const ten = (ds) => ds.map((z) => CHI[z]).join(', ')
  const nk = Number(namKia)
  const kia = nk > 1800 && nk < 2200 ? moTaNam(nk, cuoi ? (namKiaGioi) : null) : null
  const so = kia ? soTuoi(toi, kia) : null
  const bang = []
  for (let y = ls.am.year - 12; y <= ls.am.year + 12; y++) {
    const k = moTaNam(y, cuoi ? !ls.nam : null)
    bang.push({ k, so: soTuoi(toi, k) })
  }
  const nut = (on) => `px-3 py-1.5 rounded-xl text-xs font-semibold ${on ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`
  return (
    <section className="card p-5 space-y-4">
      <h2 className="text-sm font-bold text-gray-900 dark:text-gray-100">💞 Tuổi hợp và xung</h2>
      <div className="text-xs text-gray-700 dark:text-gray-300 space-y-1">
        <p>
          Tuổi <strong>{toi.canChi}</strong> ({ls.am.year}) · mệnh <strong>{toi.napAm}</strong>
          {cuoi && <> · cung phi <strong>{toi.quai}</strong> ({toi.nhom})</>}
        </p>
        <ul className="list-disc ml-5 space-y-0.5">
          <li>Tam hợp: <strong className="text-emerald-600">{ten(g.tamHop)}</strong> · Lục hợp: <strong className="text-emerald-600">{CHI[g.lucHop]}</strong></li>
          <li>Lục xung: <strong className="text-rose-600">{CHI[g.xung]}</strong> · Lục hại: <strong className="text-rose-500">{CHI[g.hai]}</strong>
            {g.hinh.length > 0 && <> · Tương hình: <strong className="text-rose-500">{ten(g.hinh)}</strong></>}{g.tuHinh && <> · {CHI[toi.chi]} tự hình</>}</li>
          <li>Tứ hành xung (nhóm bốn tuổi hay xung nhau): {ten(g.tuHanhXung)}</li>
        </ul>
      </div>

      <div className="flex gap-2 items-center">
        <span className="text-xs text-gray-500">Xem để:</span>
        <button className={nut(cuoi)} onClick={() => setMuc('cuoi')}>Kết hôn</button>
        <button className={nut(!cuoi)} onClick={() => setMuc('lam')}>Làm ăn, kết bạn</button>
        <span className="text-[11px] text-gray-400">{cuoi ? 'xét cả cung phi bát trạch' : 'không xét cung phi'}</span>
      </div>

      <div className="rounded-xl border border-gray-100 dark:border-gray-800 p-3 space-y-2">
        <div className="flex flex-wrap gap-2 items-center text-sm">
          <span className="text-xs text-gray-500">So với người sinh năm (âm lịch)</span>
          <input type="number" value={namKia} onChange={(e) => setNamKia(e.target.value)}
            className="w-24 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm text-center" />
          {cuoi && [[true, 'Nam'], [false, 'Nữ']].map(([v, l]) => (
            <button key={l} onClick={() => setNamKiaGioi(v)} className={nut(namKiaGioi === v)}>{l}</button>
          ))}
        </div>
        {so && (
          <div className="space-y-2">
            <div className="text-sm">
              {toi.canChi} ({toi.napAm}{cuoi ? `, ${toi.quai}` : ''}) với <strong>{kia.canChi}</strong> ({kia.napAm}{cuoi ? `, ${kia.quai}` : ''}):{' '}
              <strong className={MAU_KET[so.mau]}>{so.ket}</strong> <span className="text-xs text-gray-400">({so.tong > 0 ? '+' : ''}{so.tong} điểm)</span>
            </div>
            <ul className="space-y-1">
              {so.muc.map((m, i) => (
                <li key={i} className="text-xs text-gray-700 dark:text-gray-300 flex gap-2">
                  <span className={`w-8 text-right font-bold shrink-0 ${m.diem > 0 ? 'text-emerald-600' : m.diem < 0 ? 'text-rose-600' : 'text-gray-400'}`}>{m.diem > 0 ? '+' : ''}{m.diem}</span>
                  <span><strong>{m.nhom} · {m.ten}</strong>: {m.y}</span>
                </li>
              ))}
              {so.muc.every((m) => m.nhom !== 'Địa chi') && <li className="text-xs text-gray-400 ml-10">Địa chi: không hợp, không xung.</li>}
            </ul>
          </div>
        )}
      </div>

      <div>
        <div className="text-xs text-gray-500 mb-1">Bảng nhanh các tuổi quanh năm sinh ({cuoi ? `người ${ls.nam ? 'nữ' : 'nam'}` : 'không phân nam nữ'}):</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-1">
          {bang.map(({ k, so: x }) => (
            <button key={k.nam} onClick={() => { setNamKia(k.nam); setNamKiaGioi(!ls.nam) }}
              className={`text-left rounded-lg px-2 py-1 text-[11px] border ${k.nam === nk ? 'border-primary' : 'border-gray-100 dark:border-gray-800'} hover:border-primary/50`}>
              <div className="font-semibold text-gray-800 dark:text-gray-200">{k.nam} · {k.canChi}</div>
              <div className={MAU_KET[x.mau]}>{x.ket} ({x.tong > 0 ? '+' : ''}{x.tong})</div>
            </button>
          ))}
        </div>
      </div>

      <p className="text-[11px] text-gray-400 italic leading-relaxed">
        Cách xét: địa chi (tam hợp, lục hợp +2; lục xung −2; lục hại, tương hình −1), thiên can (ngũ hợp +1, tương xung −1), ngũ hành nạp âm (tương sinh +2,
        cùng hành +1, tương khắc −2) và khi xem kết hôn thì thêm cung phi bát trạch (Sinh Khí, Thiên Y, Diên Niên +2, Phục Vị +1; Lục Sát, Hoạ Hại −1; Tuyệt
        Mệnh, Ngũ Quỷ −2). Điểm chỉ để tóm tắt cho dễ so; các sách không có thang điểm chung, và còn những ngoại lệ như “khắc mà thành” trong nạp âm
        chưa xét. Năm sinh phải là năm âm lịch (người sinh trước Tết tính theo năm trước). Tuổi hợp hay xung không quyết định được hạnh phúc hay thành bại;
        hiểu và tôn trọng nhau mới là chính.
      </p>
    </section>
  )
}

const homNay = new Date()
const nayAm = solar2lunar(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear())

export default function ChuDichTuViPage() {
  const navigate = useNavigate()
  const [cheDo, setCheDo] = useState('duong')
  const [ngay, setNgay] = useState('1990-05-15')
  const [gio, setGio] = useState('08:00')
  const [am, setAm] = useState({ day: 1, month: 1, year: 1990, leap: 0, gio: 0 })
  const [nam, setNam] = useState(true)
  const [ls, setLs] = useState(null)
  const [namXem, setNamXem] = useState(nayAm.year)
  const [chon, setChon] = useState(null)

  const lap = () => {
    if (cheDo === 'duong') {
      const d = new Date(`${ngay}T${gio || '12:00'}`)
      if (Number.isNaN(d.getTime())) return
      const r = laSoTuDuong(d, nam)
      setLs(r); setChon(r.menh)
    } else {
      const a = { day: +am.day, month: +am.month, year: +am.year, leap: am.leap ? 1 : 0 }
      const r = { am: a, ...lapLaSo(a, +am.gio, nam) }
      setLs(r); setChon(r.menh)
    }
  }
  const nx = Number(namXem)
  const ln = ls && nx >= ls.am.year && nx <= ls.am.year + 120 ? luuNien(ls, nx) : null
  const input = 'px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm'

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">← Chu Dịch Nguyên Tác</button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🌌</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Tử Vi Đẩu Số</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Lập lá số theo ngày giờ sinh âm lịch: 12 cung, 14 chính tinh, các phụ tinh chính, độ sáng miếu hãm, tứ hoá, Tuần Triệt, Tràng sinh, đại hạn, tiểu hạn, lưu niên, lưu đại hạn, nguyệt hạn, kèm luận giải cung, cách cục và xem tuổi hợp xung.
        </p>
      </div>

      <div className="card p-4 text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
        <strong>Quan hệ với Kinh Dịch:</strong> Tử Vi dùng âm dương, ngũ hành, can chi và nạp âm, nhưng <em>không</em> dùng quẻ hay lời quẻ của Chu Dịch.
        Nó là một môn thuật số riêng, giới thiệu ở đây để người học hiểu bối cảnh văn hoá. Lá số chỉ để tham khảo, không phải lời đoán định.
      </div>

      <Card title="🧮 Lập lá số">
        <div className="flex gap-2">
          {[['duong', 'Ngày dương lịch'], ['am', 'Ngày âm lịch']].map(([k, v]) => (
            <button key={k} onClick={() => setCheDo(k)}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold ${cheDo === k ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`}>{v}</button>
          ))}
        </div>
        {cheDo === 'duong' ? (
          <div className="grid grid-cols-2 gap-2">
            <label className="text-xs text-gray-500 space-y-1"><div>Ngày sinh</div><input type="date" value={ngay} onChange={(e) => setNgay(e.target.value)} className={`${input} w-full`} /></label>
            <label className="text-xs text-gray-500 space-y-1"><div>Giờ sinh (giờ Việt Nam)</div><input type="time" value={gio} onChange={(e) => setGio(e.target.value)} className={`${input} w-full`} /></label>
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 items-end">
            {[['day', 'Ngày', 1, 30], ['month', 'Tháng', 1, 12], ['year', 'Năm', 1900, 2100]].map(([k, l, mi, ma]) => (
              <label key={k} className="text-xs text-gray-500 space-y-1"><div>{l}</div>
                <input type="number" min={mi} max={ma} value={am[k]} onChange={(e) => setAm({ ...am, [k]: e.target.value })} className={`${input} w-full`} /></label>
            ))}
            <label className="text-xs text-gray-500 space-y-1"><div>Giờ</div>
              <select value={am.gio} onChange={(e) => setAm({ ...am, gio: e.target.value })} className={`${input} w-full`}>
                {GIO.map((g, i) => <option key={i} value={i}>{g}</option>)}
              </select></label>
            <label className="text-xs text-gray-500 flex items-center gap-1.5 pb-2">
              <input type="checkbox" checked={!!am.leap} onChange={(e) => setAm({ ...am, leap: e.target.checked })} /> Tháng nhuận</label>
          </div>
        )}
        <div className="flex gap-2 items-center">
          {[[true, 'Nam'], [false, 'Nữ']].map(([k, v]) => (
            <button key={v} onClick={() => setNam(k)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold ${nam === k ? 'bg-amber-500 text-white' : 'bg-gray-100 dark:bg-dark-card text-gray-600 dark:text-gray-300'}`}>{v}</button>
          ))}
          <button onClick={lap} className="btn-primary flex-1 text-sm">Lập lá số</button>
        </div>
        <p className="text-[11px] text-gray-400">Không cần họ tên. Lá số chỉ tính trong trình duyệt, không gửi hay lưu ở đâu.</p>
      </Card>

      {ls && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-500 text-xs">Xem lưu niên năm (âm lịch):</span>
            <button onClick={() => setNamXem(nx - 1)} className="btn-secondary px-2 py-1 text-xs">−</button>
            <input type="number" value={namXem} onChange={(e) => setNamXem(e.target.value)}
              className="w-20 px-2 py-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card text-sm text-center" />
            <button onClick={() => setNamXem(nx + 1)} className="btn-secondary px-2 py-1 text-xs">+</button>
            {ln && <span className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-300">{ln.canChi} · {ln.tuoi} tuổi</span>}
          </div>
          <LaSo ls={ls} ln={ln} chon={chon} onChon={setChon} />
          <p className="text-[11px] text-gray-400 leading-relaxed">
            Ô nền vàng là cung Mệnh; ô viền tím là đại hạn của năm đang xem; dải màu trên đầu cung đánh dấu tiểu hạn (hồng), lưu đại hạn (tím), đồng hạn cho trẻ 1–12 tuổi (cam).
            “Th.3” ở đầu cung là nguyệt hạn: tháng 3 âm của năm đang xem đi vào cung đó. Số ở góc phải mỗi cung là tuổi bắt đầu
            đại hạn; “TH Dần” ở chân cung nghĩa là năm Dần tiểu hạn đến cung ấy. Chữ hồng bắt đầu bằng “L.” là sao lưu niên, nhãn viền hồng “L.Lộc/Quyền/Khoa/Kỵ” là tứ hoá lưu theo can năm xem.
            Chính tinh tô màu theo hành (Kim xám, Mộc xanh lá, Thuỷ xanh dương, Hoả đỏ, Thổ nâu); phụ tinh tốt màu xanh, sát tinh màu đỏ.
            Chữ trong ngoặc là độ sáng của sao tại cung: <strong>M</strong> miếu, <strong>V</strong> vượng, <strong>Đ</strong> đắc, <strong>B</strong> bình hoà, <strong>H</strong> hãm.
            Dưới cùng mỗi cung: vòng Tràng sinh (trái) và vòng Bác sĩ (phải).
          </p>
        </div>
      )}

      {ls && <CachCuc ls={ls} />}
      {ls && <TuoiHop key={`${ls.am.year}-${ls.nam}`} ls={ls} />}
      {ls && chon != null && <LuanGiai ls={ls} ln={ln} chi={chon} />}

      <Card title="1. Tử Vi là gì">
        <p>
          Tử Vi Đẩu Số tương truyền do Trần Đoàn (Hi Di tiên sinh) đời Tống đặt ra; các sách hiện còn như <em>Tử Vi Đẩu Số toàn thư</em> phần lớn
          được biên soạn từ đời Minh. Ở Việt Nam, Tử Vi phổ biến rộng, có nhiều sách riêng (của Thiên Lương, Vũ Tài Lục…), và cách an sao có chỗ khác
          sách Trung Hoa.
        </p>
        <p>
          Lá số gồm 12 cung ứng 12 địa chi, mỗi cung chủ một mặt đời sống (Mệnh, Phụ Mẫu, Phúc Đức, Điền Trạch, Quan Lộc, Nô Bộc, Thiên Di, Tật Ách,
          Tài Bạch, Tử Tức, Phu Thê, Huynh Đệ). Hơn trăm sao được an vào các cung theo năm, tháng, ngày, giờ sinh; người xem luận từ tổ hợp sao ở cung
          Mệnh, cung Thân và các cung tam hợp, xung chiếu.
        </p>
      </Card>

      <Card title="2. Cách an một lá số (tóm tắt)">
        <ol className="list-decimal ml-5 space-y-1">
          <li><strong>An Mệnh, Thân</strong>: từ cung Dần đếm thuận đến tháng sinh; từ đó đếm nghịch theo giờ sinh ra Mệnh, đếm thuận ra Thân.</li>
          <li><strong>Can các cung</strong> theo “ngũ hổ độn” từ can năm (Giáp, Kỷ khởi Bính Dần…).</li>
          <li><strong>Cục</strong>: lấy nạp âm của can chi cung Mệnh: Thuỷ nhị, Mộc tam, Kim tứ, Thổ ngũ, Hoả lục cục.</li>
          <li><strong>Sao Tử Vi</strong> an theo cục và ngày sinh; Thiên Phủ đối xứng với Tử Vi qua trục Dần, Thân. Từ hai sao này an đủ 14 chính tinh.</li>
          <li><strong>Phụ tinh</strong> an theo năm (Lộc Tồn, Kình, Đà, Khôi, Việt, Mã…), tháng (Tả, Hữu), giờ (Xương, Khúc, Không, Kiếp, Hoả, Linh).</li>
          <li><strong>Tứ hoá</strong> (Lộc, Quyền, Khoa, Kỵ) theo can năm; <strong>Tuần, Triệt</strong> theo can chi năm.</li>
          <li><strong>Đại hạn</strong>: khởi ở Mệnh bằng số cục, mỗi cung 10 năm; Dương Nam, Âm Nữ đi thuận, Âm Nam, Dương Nữ đi nghịch.</li>
        </ol>
      </Card>

      <Card title="3. Phạm vi của công cụ">
        <ul className="list-disc ml-5 space-y-1 text-xs">
          <li>Theo cách an phổ biến ở Việt Nam. Giờ Tý từ 23h tính sang ngày hôm sau; người sinh tháng nhuận thì 15 ngày đầu tính theo tháng đó, từ ngày 16 tính sang tháng sau. Các sách xử lý hai chỗ này không giống nhau.</li>
          <li>Có 14 chính tinh và khoảng 25 phụ tinh thường dùng nhất, chưa có các sao nhỏ khác.</li>
          <li>
            Tiểu hạn: năm sinh Thân Tý Thìn khởi ở Tuất, Tỵ Dậu Sửu ở Mùi, Dần Ngọ Tuất ở Thìn, Hợi Mão Mùi ở Sửu; nam đi thuận, nữ đi nghịch, mỗi năm một cung.
            Lưu niên gồm Thái Tuế, Tang Môn, Bạch Hổ, Lộc Tồn, Kình Dương, Đà La, Thiên Mã, Thiên Khốc, Thiên Hư và tứ hoá theo can chi năm xem.
          </li>
          <li>
            Lưu đại hạn theo <em>Tử Vi Thực Hành</em> (tr.141, cũng khớp Tân Biên tr.21): năm đầu của đại hạn ở chính cung đại hạn, năm thứ hai sang cung
            xung chiếu, năm thứ ba lùi một cung, năm thứ tư về lại cung xung chiếu, từ năm thứ năm đi tiếp mỗi năm một cung theo chiều đại hạn. Có
            sách khác dùng thẳng cung chi năm làm cung lưu niên. Trước tuổi vào đại hạn đầu thì không tính lưu đại hạn; trẻ 1–12 tuổi xem thêm đồng hạn
            (1 tuổi Mệnh, 2 Tài, 3 Tật, 4 Phu Thê, 5 Phúc, 6 Quan, 7 Nô, 8 Thiên Di, 9 Tử, 10 Huynh, 11 Phụ, 12 Điền).
          </li>
          <li>
            Nguyệt hạn (“nghịch tháng thuận giờ”): từ cung tiểu hạn kể là tháng Giêng, đếm nghịch đến tháng sinh, cung đó kể là giờ Tý rồi đếm thuận đến
            giờ sinh, được cung tháng Giêng; các tháng sau mỗi tháng tiến một cung. Tháng nhuận của năm xem dùng chung cung với tháng chính.
          </li>
          <li>
            Độ sáng (miếu, vượng, đắc, bình hoà, hãm) ghi cho 13 chính tinh và Kình Dương, Đà La, Hoả Tinh, Linh Tinh, Địa Không, Địa Kiếp, theo bảng
            của phần mềm mã nguồn mở <a href="https://github.com/doanguyen/lasotuvi" target="_blank" rel="noreferrer" className="text-primary hover:underline">lasotuvi</a>.
            Thiên Phủ chưa ghi vì các tài liệu xếp không thống nhất (có nơi cho miếu ở Dần Thân Tý Ngọ, có nơi ở Thìn Tuất Sửu Mùi). Bảng độ sáng
            giữa các sách cũng có chỗ khác nhau.
          </li>
          <li>Đổi âm lịch theo múi giờ Việt Nam (thuật toán Hồ Ngọc Đức). Người sinh ở nơi khác nên đổi sang giờ Việt Nam trước, hoặc nhập thẳng ngày âm.</li>
        </ul>
      </Card>

      <p className="text-[11px] text-gray-400 text-center">
        Liên quan: <Link to="/chu-dich/ky-mon" className="text-primary hover:underline">Kỳ Môn Độn Giáp</Link> ·{' '}
        <Link to="/chu-dich/mai-hoa" className="text-primary hover:underline">Mai Hoa Dịch Số</Link> ·{' '}
        <Link to={cheDo === 'duong' ? `/chu-dich/bat-tu?ngay=${ngay}&gio=${gio}&gt=${nam ? 'nam' : 'nu'}` : '/chu-dich/bat-tu'} className="text-primary hover:underline">Tứ Trụ Bát Tự{cheDo === 'duong' ? ' cùng ngày giờ' : ''}</Link> ·{' '}
        <Link to={`/chu-dich/xem-ngay${ls ? `?tuoi=${ls.am.year}` : ''}`} className="text-primary hover:underline">Xem ngày tốt xấu{ls ? ' theo tuổi này' : ''}</Link> ·{' '}
        <Link to={`/chu-dich/sao-han${ls ? `?tuoi=${ls.am.year}&gt=${ls.nam ? 'nam' : 'nu'}` : ''}`} className="text-primary hover:underline">Sao hạn, Tam tai, Kim lâu</Link>
      </p>
    </div>
  )
}
