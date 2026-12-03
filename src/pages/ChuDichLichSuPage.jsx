import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

// Lịch sử Kinh Dịch & các nhà chú giải. tag: legend = truyền thuyết, fact = tư liệu/khảo cổ
const ERAS = [
  {
    era: 'Truyền thuyết',
    items: [
      { who: 'Phục Hy (伏羲)', when: 'thời thượng cổ', tag: 'legend', text: 'Ngửa xem trời, cúi xem đất, vạch ra tám quái (Hệ Từ hạ, chương 2). Sơ đồ Tiên Thiên được gán cho ông, nhưng thật ra do Thiệu Ung đời Tống vẽ.', link: '/chu-dich/bat-quai' },
      { who: 'Văn Vương (文王)', when: '~ thế kỷ 11 TCN', tag: 'legend', text: 'Bị vua Trụ giam ở Dũ Lý (羑里), chồng tám quái thành 64 quẻ và viết lời quẻ (Thoán từ). Hệ Từ hạ ch. 11: “Dịch hưng vào cuối đời Ân… lúc có chuyện giữa Văn Vương và Trụ chăng!”' },
      { who: 'Chu Công (周公)', when: '~ thế kỷ 11 TCN', tag: 'legend', text: 'Con Văn Vương, theo một thuyết là người viết lời hào (Hào từ). Hán Thư tóm lại: “nhân canh tam thánh, thế lịch tam cổ”: Dịch qua tay ba thánh, trải ba thời.' },
    ],
  },
  {
    era: 'Hình thành văn bản',
    items: [
      { who: 'Tam Dịch', when: 'Hạ – Thương – Chu', tag: 'fact', text: 'Sách Chu Lễ chép ba bộ Dịch: Liên Sơn (nhà Hạ), Quy Tàng (nhà Thương), Chu Dịch (nhà Chu). Chỉ Chu Dịch còn truyền đủ đến nay, nên “Kinh Dịch” ngày nay chính là Chu Dịch.' },
      { who: 'Quẻ bằng con số', when: 'Thương – Tây Chu', tag: 'fact', text: 'Trên giáp cốt và đồ đồng có những nhóm 6 con số (數字卦): dấu vết bói cỏ thi trước khi ký hiệu hoá thành vạch âm dương liền / đứt.' },
      { who: 'Lời quẻ, lời hào', when: '~ cuối Tây Chu', tag: 'fact', text: 'Giới nghiên cứu hiện nay cho rằng phần Kinh hình thành dần qua nhiều đời thầy bói của nhà Chu, định hình khoảng thế kỷ 9–8 TCN, không phải tác phẩm của một người.' },
      { who: 'Khổng Tử (孔子)', when: '551–479 TCN', tag: 'fact', text: 'Luận Ngữ: “Cho ta thêm mấy năm, năm mươi tuổi học Dịch thì không mắc lỗi lớn.” Sử Ký chép ông đọc Dịch đến đứt dây da buộc thẻ tre ba lần (韋編三絕). Thập Dực tương truyền của ông; học giả hiện đại cho là do Nho gia đời Chiến Quốc – đầu Hán soạn.' },
      { who: 'Thoát nạn đốt sách', when: '213 TCN', tag: 'fact', text: 'Tần Thuỷ Hoàng đốt sách Nho, nhưng Chu Dịch được tha vì được xem là sách bói. Nhờ vậy văn bản Dịch truyền lại liên tục hơn nhiều kinh khác.' },
    ],
  },
  {
    era: 'Khảo cổ hiện đại',
    items: [
      { who: 'Thẻ tre nước Sở (上博楚簡)', when: 'Chiến Quốc', tag: 'fact', text: 'Bảo tàng Thượng Hải mua lại năm 1994; trong đó có Chu Dịch chép trên thẻ tre khoảng thế kỷ 4–3 TCN, bản cổ nhất hiện biết, còn phần của khoảng 34 quẻ.' },
      { who: 'Bạch thư Mã Vương Đôi', when: 'chôn năm 168 TCN', tag: 'fact', text: 'Khai quật năm 1973 ở Trường Sa (Hồ Nam): Chu Dịch chép trên lụa, thứ tự 64 quẻ khác bản thông hành (xếp theo thượng quái), kèm một số truyện chưa từng biết như “Yếu” (要), chép Khổng Tử bàn về Dịch.' },
    ],
  },
  {
    era: 'Các nhà chú giải Trung Hoa',
    items: [
      { who: 'Kinh Phòng (京房)', when: '77–37 TCN', tag: 'fact', text: 'Phái tượng số đời Hán: nạp giáp, bát cung, phối quẻ với can chi và ngũ hành. Đây là gốc của lối bói Lục hào còn dùng đến nay.' },
      { who: 'Vương Bật (王弼)', when: '226–249', tag: 'fact', text: 'Mất năm 23 tuổi nhưng để lại “Chu Dịch chú”, quét bỏ tượng số rườm rà, đọc Dịch theo nghĩa lý: “được ý thì quên tượng” (得意忘象). Mở đầu phái Nghĩa lý.' },
      { who: 'Khổng Dĩnh Đạt (孔穎達)', when: '574–648', tag: 'fact', text: 'Đời Đường soạn “Chu Dịch chính nghĩa” dựa trên chú của Vương Bật, làm sách chuẩn cho khoa cử. Ông là người tóm thứ tự quẻ bằng câu “phi phúc tức biến”.', link: '/chu-dich/cach-doc' },
      { who: 'Thiệu Ung (邵雍)', when: '1011–1077', tag: 'fact', text: 'Vẽ Tiên Thiên đồ và sơ đồ 64 quẻ theo thứ tự nhị phân, viết “Hoàng cực kinh thế”. Phép Mai Hoa Dịch số tương truyền của ông.', link: '/chu-dich/bat-quai' },
      { who: 'Chu Đôn Di (周敦頤)', when: '1017–1073', tag: 'fact', text: '“Thái cực đồ thuyết”: vô cực mà thái cực, thái cực động sinh dương, tĩnh sinh âm. Nền móng vũ trụ luận của Tống Nho.' },
      { who: 'Trình Di (程頤)', when: '1033–1107', tag: 'fact', text: '“Trình thị Dịch truyện”: giảng Dịch hoàn toàn theo nghĩa lý và đạo đức, coi trọng “trung” hơn “chính”.' },
      { who: 'Chu Hy (朱熹)', when: '1130–1200', tag: 'fact', text: '“Chu Dịch bản nghĩa” và “Dịch học khải mông”: kết hợp nghĩa lý với tượng số, khẳng định “Dịch vốn là sách bói” và đặt ra quy tắc đọc hào động. Từ đời Minh, chú của Trình, Chu thành chuẩn khoa cử ở Trung Hoa, Việt Nam, Triều Tiên.', link: '/chu-dich/cach-doc' },
      { who: 'Hồ Vị (胡渭)', when: '1633–1714', tag: 'fact', text: '“Dịch đồ minh biện” chứng minh Hà Đồ, Lạc Thư, Tiên Thiên đồ là sản phẩm đời Tống, không phải di sản thời cổ. Một cột mốc của khảo chứng học đời Thanh.' },
    ],
  },
  {
    era: 'Việt Nam',
    items: [
      { who: 'Khoa cử Nho học', when: 'nhiều thế kỷ', tag: 'fact', text: 'Kinh Dịch là một trong Ngũ Kinh, bắt buộc trong thi cử; sĩ tử học theo chú giải Trình, Chu.' },
      { who: 'Nguyễn Bỉnh Khiêm', when: '1491–1585', tag: 'legend', text: 'Trạng Trình, tương truyền tinh thông lý số (Thái Ất). Nhiều lời sấm gán cho ông thuộc dân gian, không có bằng chứng văn bản chắc chắn.' },
      { who: 'Lê Quý Đôn', when: '1726–1784', tag: 'fact', text: '“Dịch kinh phu thuyết”: bàn giải Kinh Dịch, tiêu biểu cho học thuật Nho học Việt Nam thế kỷ 18.' },
      { who: 'Phan Bội Châu', when: '1867–1940', tag: 'fact', text: 'Soạn bộ “Chu Dịch” (dịch và giảng) trong những năm bị an trí ở Huế, kết hợp kinh văn với tư tưởng canh tân; in sau khi ông mất.' },
      { who: 'Ngô Tất Tố', when: '1893–1954', tag: 'fact', text: 'Nhà văn, nhà Nho; có bản dịch và chú giải Kinh Dịch bằng quốc ngữ, được tái bản nhiều lần.' },
      { who: 'Nguyễn Hiến Lê', when: '1912–1984', tag: 'fact', text: '“Kinh Dịch – Đạo của người quân tử”: đọc Dịch như sách đạo đức, triết lý sống, không thiên về bói toán. Cũng là tinh thần của module này.' },
    ],
  },
  {
    era: 'Phương Tây',
    items: [
      { who: 'Leibniz', when: '1703', tag: 'fact', text: 'Nhận sơ đồ của Thiệu Ung qua giáo sĩ Bouvet, thấy trùng với hệ nhị phân, viết “Explication de l\'Arithmétique Binaire”.', link: '/chu-dich/bat-quai' },
      { who: 'James Legge', when: '1882', tag: 'fact', text: 'Bản dịch tiếng Anh trong bộ “Sacred Books of the East”. Module này dùng bản Legge làm tham khảo tiếng Anh.' },
      { who: 'Richard Wilhelm & C. G. Jung', when: '1924 / 1950', tag: 'fact', text: 'Wilhelm dịch sang tiếng Đức (1924); bản tiếng Anh (1950) có lời tựa của nhà tâm lý học Jung, người dùng Dịch để minh hoạ khái niệm “đồng hiện” (synchronicity).' },
      { who: 'Niels Bohr', when: '1947', tag: 'fact', text: 'Chọn hình thái cực âm dương cho huy hiệu của mình, kèm câu “contraria sunt complementa” (đối lập là bổ sung), liên hệ với nguyên lý bổ sung trong vật lý lượng tử.' },
    ],
  },
]

export default function ChuDichLichSuPage() {
  const navigate = useNavigate()
  const [onlyFact, setOnlyFact] = useState(false)
  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5 animate-fade-in">
      <button onClick={() => navigate('/chu-dich')} className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm">
        ← Chu Dịch Nguyên Tác
      </button>
      <div className="text-center space-y-2">
        <div className="text-4xl">🏛️</div>
        <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-gray-100">Lịch sử Kinh Dịch</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          Từ truyền thuyết Phục Hy đến bản lụa Mã Vương Đôi, từ Vương Bật, Chu Hy đến Leibniz và Phan Bội Châu: ba nghìn năm đọc một cuốn sách.
        </p>
      </div>
      <div className="card p-4 text-xs text-gray-600 dark:text-gray-400 leading-relaxed space-y-2">
        <p>
          <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 font-semibold">Truyền thuyết</span>{' '}
          là điều sách xưa kể, chưa có bằng chứng;{' '}
          <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 font-semibold">Tư liệu</span>{' '}
          là điều có văn bản hoặc khảo cổ xác nhận.
        </p>
        <p>
          Hai dòng lớn: <strong>Tượng số</strong> (象數, tính toán hình tượng, con số, dùng cho bói) và <strong>Nghĩa lý</strong> (義理, đọc ra đạo lý,
          triết học). Module này theo dòng Nghĩa lý nhưng vẫn giải thích tượng số khi cần.
        </p>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={onlyFact} onChange={(e) => setOnlyFact(e.target.checked)} /> Chỉ hiện tư liệu
        </label>
      </div>

      {ERAS.map((e) => {
        const items = e.items.filter((i) => !onlyFact || i.tag === 'fact')
        if (!items.length) return null
        return (
          <section key={e.era} className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-1">{e.era}</h2>
            <div className="border-l-2 border-primary/30 ml-2 pl-4 space-y-3">
              {items.map((i) => (
                <div key={i.who} className="card p-4 relative">
                  <span className="absolute -left-[23px] top-5 w-3 h-3 rounded-full bg-primary/60" />
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-sm font-bold text-gray-900 dark:text-gray-100">{i.who}</span>
                    <span className="text-[11px] text-gray-400">{i.when}</span>
                    {i.tag === 'legend' && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 font-semibold">
                        truyền thuyết
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mt-1">{i.text}</p>
                  {i.link && <Link to={i.link} className="text-[11px] text-primary hover:underline">Xem thêm →</Link>}
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
