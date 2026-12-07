import { useNavigate, Link } from 'react-router-dom'
import { CHU_DICH_REGISTRY } from '../data/chu-dich/registry'
import { QuoteCard, quoteOfDay } from './ChuDichDanhNgonPage'

export default function ChuDichIntroPage() {
  const navigate = useNavigate()
  const readyCount = CHU_DICH_REGISTRY.filter((h) => h.status === 'ready').length

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6 animate-fade-in">
      <div className="text-center space-y-3">
        <div className="text-5xl">📜</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100 leading-tight">
          Chu Dịch Nguyên Tác
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          Đây <strong>không phải</strong> module xem bói. Đây là nơi đọc nguyên văn chữ Hán của
          Chu Dịch — có phiên âm Hán Việt, dịch nghĩa, giải thích từng chữ — để hiểu{' '}
          <em>vì sao người xưa viết như vậy</em>, không cần biết chữ Hán từ trước.
        </p>
      </div>

      <div className="card p-5 border-l-4 border-primary">
        <h2 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">⚡ Cam kết về nguồn</h2>
        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          Nguyên văn chữ Hán lấy từ nguồn học thuật công khai (Chinese Text Project, Wikisource), bản
          dịch tiếng Anh tham khảo của James Legge (1899) — không tự sáng tác nguyên văn. Phiên âm Hán
          Việt và bản dịch tiếng Việt do module biên soạn, đối chiếu cách hiểu phổ biến (Chu Hy, Trình Di).
          Nếu có nhiều cách hiểu khác nhau, module trình bày trung lập, không khẳng định chỉ có 1 cách đúng.
        </p>
      </div>

      <div className="card p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">📚 Mỗi quẻ gồm những gì?</h2>
        <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2 leading-relaxed">
          <li><strong>Kinh (經)</strong>: phần gốc thời Tây Chu, gồm <em>Thoán từ</em> (lời quẻ) và <em>Hào từ</em> (lời 6 hào).</li>
          <li>
            <strong>Truyện (傳)</strong>: phần giải thích về sau, gọi là <em>Thập Dực</em> (mười cánh), tương truyền của Khổng Tử và học trò:
            <ul className="mt-1 ml-4 list-disc space-y-0.5 text-gray-600 dark:text-gray-400">
              <li><em>Thoán truyện</em> giải thích lời quẻ: vì sao quẻ được gọi như vậy, vì sao tốt hay xấu.</li>
              <li><em>Đại Tượng</em> rút từ hình tượng hai quái ra bài học cho người quân tử.</li>
              <li><em>Tiểu Tượng</em> giải thích từng hào, thường bằng vị trí (trung, chính, đáng vị).</li>
              <li><em>Hệ Từ</em> (2 thiên) bàn về Dịch nói chung; <em>Văn Ngôn</em> giảng riêng <Link to="/chu-dich/que/1#van-ngon" className="text-primary hover:underline">Càn</Link>, <Link to="/chu-dich/que/2#van-ngon" className="text-primary hover:underline">Khôn</Link> (đọc ở cuối trang hai quẻ này).</li>
              <li><em>Thuyết Quái</em> giải nghĩa tám quái; <em>Tự Quái</em> giải thích thứ tự 64 quẻ; <em>Tạp Quái</em> tóm mỗi quẻ một chữ.</li>
            </ul>
          </li>
        </ul>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-1">🪶 Danh ngôn hôm nay</h2>
        <QuoteCard q={quoteOfDay()} compact />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => navigate('/chu-dich/he-tu')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">📚 Hệ Từ truyện →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">24 chương triết lý chung của Dịch, nguyên văn + dịch.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/danh-ngon')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🪶 Danh ngôn →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Câu nổi tiếng theo chủ đề, có nguồn chính xác.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/bat-quai')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">☯ Bát quái →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Tiên Thiên & Hậu Thiên, Lạc Thư, tám quái theo Thuyết Quái.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/lich-su')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🏛️ Lịch sử →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Từ Phục Hy đến Leibniz; Vương Bật, Chu Hy, Phan Bội Châu.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/mai-hoa')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🌸 Mai Hoa Dịch Số →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Lập quẻ theo giờ hoặc con số, luận Thể – Dụng.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/ky-mon')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🧭 Kỳ Môn Độn Giáp →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Tam kỳ, bát môn, cửu tinh; lập bàn theo giờ.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/tu-vi')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🌌 Tử Vi Đẩu Số →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Lập lá số 12 cung theo ngày giờ sinh.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/bat-tu')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🀄 Tứ Trụ · Bát Tự →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Tám chữ năm tháng ngày giờ, thập thần, ngũ hành, đại vận.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/xem-ngay')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">📅 Xem ngày tốt xấu →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Hoàng đạo, 12 trực, giờ tốt, chọn ngày theo việc.</p>
        </button>
        <button onClick={() => navigate('/chu-dich/sao-han')} className="card p-4 text-left hover:ring-2 hover:ring-primary/30 transition-all">
          <div className="text-sm font-bold text-gray-900 dark:text-gray-100">⭐ Sao hạn · Tam tai · Kim lâu →</div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">Sao chiếu mệnh trong năm, năm Tam tai, tuổi Kim lâu, Hoang ốc.</p>
        </button>
      </div>

      <button
        onClick={() => navigate('/chu-dich/cach-doc')}
        className="card p-5 w-full text-left hover:ring-2 hover:ring-primary/30 transition-all"
      >
        <div className="text-sm font-bold text-gray-900 dark:text-gray-100">🧭 Cách đọc một quẻ →</div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
          Vị trí 6 hào (chính, trung, ứng, tỷ) · Hỗ, Thác, Tống quái · quy tắc đọc hào động khi gieo theo Chu Hy, kèm ô thử nghiệm.
        </p>
      </button>

      <div className="card p-4 text-center">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Đã hoàn thiện <span className="font-bold text-primary">{readyCount}</span>/64 quẻ — đang triển khai dần
        </span>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2 px-1">
          64 Quẻ
        </h2>
        <div className="grid grid-cols-4 gap-2">
          {CHU_DICH_REGISTRY.map((h) => (
            <button
              key={h.id}
              onClick={() => navigate(`/chu-dich/que/${h.id}`)}
              className={`p-3 rounded-xl text-center transition-all ${
                h.status === 'ready'
                  ? 'bg-primary/10 hover:bg-primary/20 text-primary'
                  : 'bg-gray-50 dark:bg-dark-card/50 text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-border'
              }`}
            >
              <div className="text-[10px] font-mono opacity-70">{h.id}</div>
              <div className="text-xs font-semibold leading-tight mt-0.5">{h.name}</div>
              {h.status !== 'ready' && <div className="text-[9px] mt-1 opacity-60">sắp có</div>}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
