import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useStore, LENS } from '../store'
import LoginModal from './LoginModal'
import LinkAccountModal from './LinkAccountModal'

export default function Navbar() {
  const {
    darkMode, toggleDark, progress, user, logout, lens, setLens,
    loginOpen, openLogin, closeLogin, firebaseUnlinked,
  } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [lensOpen, setLensOpen] = useState(false)
  const [linkOpen, setLinkOpen] = useState(false)
  const location = useLocation()
  const streak = progress?.streak || 0

  const groups = [
    { title: 'Học Kinh Dịch', links: [
      { to: '/', label: '🏠 Trang chủ' },
      { to: '/map', label: '🗺️ Bản đồ học' },
      { to: '/que', label: '📖 64 Quẻ' },
      { to: '/search', label: '🔍 Tra cứu' },
      { to: '/additional/chinese', label: '🈶 Hán Tự' },
      { to: '/tutor', label: '🤖 AI Tutor' },
    ] },
    { title: 'Chu Dịch Nguyên Tác', links: [
      { to: '/chu-dich', label: '📜 Giới thiệu & 64 quẻ' },
      { to: '/chu-dich/cach-doc', label: '🧭 Cách đọc một quẻ' },
      { to: '/chu-dich/he-tu', label: '📚 Hệ Từ truyện' },
      { to: '/chu-dich/bat-quai', label: '☯ Bát quái' },
      { to: '/chu-dich/danh-ngon', label: '🪶 Danh ngôn' },
      { to: '/chu-dich/lich-su', label: '🏛️ Lịch sử' },
    ] },
    { title: 'Thuật số', links: [
      { to: '/chu-dich/tu-vi', label: '🌌 Lá số Tử Vi' },
      { to: '/chu-dich/bat-tu', label: '🀄 Tứ Trụ · Bát Tự' },
      { to: '/chu-dich/mai-hoa', label: '🌸 Mai Hoa Dịch Số' },
      { to: '/chu-dich/ky-mon', label: '🧭 Kỳ Môn Độn Giáp' },
      { to: '/chu-dich/xem-ngay', label: '📅 Xem ngày tốt xấu' },
      { to: '/chu-dich/sao-han', label: '⭐ Sao hạn · Tam tai' },
      { to: '/casting', label: '☯ Gieo Quẻ' },
    ] },
    { title: 'Thực hành & khác', links: [
      { to: '/observe', label: '👁️ Quan sát' },
      { to: '/cases', label: '🧩 Tình huống' },
      { to: '/reflection', label: '🪷 Nhật ký' },
      { to: '/van-khan', label: '🙏 Văn khấn' },
      { to: '/finger-cpu', label: '🖐️ Finger CPU Lab' },
      ...(user?.isAdmin ? [{ to: '/admin', label: '👑 Users' }] : []),
    ] },
  ]

  const isActive = (to) => location.pathname === to

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-gray-200 dark:border-dark-border">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <span className="text-2xl">☯</span>
          <span className="font-display font-bold text-lg text-primary hidden sm:block">Kinh Dịch</span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-accent/10 text-accent px-2.5 py-1 rounded-full text-sm font-bold">
              🔥 {streak}
            </div>
          )}
          {/* Lens switcher */}
          <div className="relative">
            <button
              onClick={() => setLensOpen((v) => !v)}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors text-lg"
              aria-label="Đổi góc nhìn"
              title={`Góc nhìn: ${LENS[lens]?.label || ''}`}
            >
              {LENS[lens]?.icon || '👓'}
            </button>
            {lensOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLensOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 card p-2 z-20 shadow-lg">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-2 pt-1 pb-1.5">Góc nhìn học</div>
                  {Object.values(LENS).map((l) => (
                    <button
                      key={l.key}
                      onClick={() => { setLens(l.key); setLensOpen(false) }}
                      className={`w-full flex items-center gap-2 text-left text-sm rounded-lg px-2 py-2 transition-colors ${
                        lens === l.key ? 'bg-primary/10 text-primary font-semibold' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-border'
                      }`}
                    >
                      <span className="text-base">{l.icon}</span> {l.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            onClick={toggleDark}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors text-lg"
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* Auth */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
              >
                {user.avatar ? (
                  <img src={user.avatar} alt="" className="w-7 h-7 rounded-full" referrerPolicy="no-referrer" />
                ) : (
                  <span className="w-7 h-7 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-bold">
                    {(user.name || '?').charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="hidden sm:block text-sm font-medium text-gray-700 dark:text-gray-200 max-w-[100px] truncate">{user.name}</span>
              </button>
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
                  <div className="absolute right-0 mt-2 w-52 card p-3 z-20 shadow-lg">
                    <div className="flex items-center gap-2 pb-2 mb-2 border-b border-gray-100 dark:border-dark-border">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-gray-800 dark:text-gray-100 truncate">{user.name}</div>
                        <div className="text-xs text-gray-400 truncate">{user.email || ({ google: 'Google', facebook: 'Facebook', firebase: 'Hệ sinh thái', sso: 'SSO tuandv.id.vn', user: 'Tài khoản' }[user.provider])}</div>
                      </div>
                    </div>
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="block w-full text-left text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-border rounded-lg px-2 py-1.5 transition-colors mb-1"
                    >
                      👤 Hồ sơ & mật khẩu
                    </Link>
                    <button
                      onClick={() => { setProfileOpen(false); logout() }}
                      className="w-full text-left text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg px-2 py-1.5 transition-colors"
                    >
                      Đăng xuất toàn hệ thống
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              {firebaseUnlinked && (
                <button
                  onClick={() => setLinkOpen(true)}
                  className="hidden sm:block px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-dark-border hover:bg-gray-50 dark:hover:bg-dark-card transition-colors"
                  title="Đã đăng nhập hệ sinh thái tuandv.id.vn — liên kết với tài khoản Kinh Dịch cũ để giữ tiến độ"
                >
                  Liên kết tài khoản cũ
                </button>
              )}
            </div>
          )}

          {/* Mobile menu */}
          <button
            className={`h-9 px-2.5 flex items-center gap-1.5 rounded-lg text-sm font-semibold transition-colors ${menuOpen ? 'bg-primary/10 text-primary' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-card'}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Mở menu"
          >
            <span className="text-xl leading-none">{menuOpen ? '✕' : '☰'}</span>
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Dropdown menu */}
      {menuOpen && (
        <>
          <div className="fixed inset-0 top-14 z-40 bg-black/20" onClick={() => setMenuOpen(false)} />
          <div className="absolute left-0 right-0 top-full z-50 border-b border-gray-200 dark:border-dark-border bg-white dark:bg-dark-bg shadow-lg max-h-[calc(100vh-3.5rem)] overflow-y-auto animate-fade-in">
            <div className="max-w-5xl mx-auto px-4 py-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {groups.map((g) => (
                <div key={g.title}>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 px-3 mb-1">{g.title}</div>
                  <div className="flex flex-col">
                    {g.links.map((l) => (
                      <Link
                        key={l.to}
                        to={l.to}
                        onClick={() => setMenuOpen(false)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive(l.to)
                            ? 'bg-primary/10 text-primary'
                            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-card'
                        }`}
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {!user && (
              <div className="max-w-5xl mx-auto px-4 pb-4 -mt-1 text-xs text-gray-400 dark:text-gray-500">
                Mọi trang đều xem tự do, không cần đăng nhập.{' '}
                <button onClick={() => { setMenuOpen(false); openLogin() }} className="text-primary hover:underline">Đăng nhập</button>
                {' '}(tuỳ chọn) để đồng bộ tiến độ giữa các máy.
              </div>
            )}
          </div>
        </>
      )}

      {loginOpen && <LoginModal onClose={closeLogin} />}
      {linkOpen && <LinkAccountModal onClose={() => setLinkOpen(false)} />}
    </nav>
  )
}
