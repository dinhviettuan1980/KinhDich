import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { getMe, updateProfile } from '../api'
import { SSO_ACCOUNT_URL } from '../sso'

const inputCls =
  'w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-sm text-gray-900 dark:text-gray-100 outline-none focus:border-primary'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, openLogin, updateUser, logout } = useStore()

  const [fullName, setFullName] = useState('')
  const [address, setAddress] = useState('')
  const [birthday, setBirthday] = useState('')
  const [savingInfo, setSavingInfo] = useState(false)
  const [infoMsg, setInfoMsg] = useState({ ok: false, text: '' })


  useEffect(() => {
    if (!user) return
    getMe()
      .then((d) => {
        setFullName(d.fullName || '')
        setAddress(d.address || '')
        setBirthday(d.birthday || '')
        updateUser({
          username: d.username,
          fullName: d.fullName || null,
          name: (d.fullName && d.fullName.trim()) || d.username,
          isAdmin: !!d.isAdmin,
        })
      })
      .catch((err) => {
        if (err.status === 401) logout()
      })
    // Chỉ chạy 1 lần theo phiên (uid ổn định) — tránh updateUser làm chạy lại, xoá ô đang gõ.
  }, [user?.uid]) // eslint-disable-line

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="text-5xl">🔒</div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Cần đăng nhập</h2>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate('/')} className="btn-secondary">← Trang chủ</button>
          <button onClick={openLogin} className="btn-primary">Đăng nhập</button>
        </div>
      </div>
    )
  }

  const username = user.username || user.name

  const saveInfo = async (e) => {
    e.preventDefault()
    setInfoMsg({ ok: false, text: '' })
    setSavingInfo(true)
    try {
      const d = await updateProfile({ fullName, address, birthday })
      updateUser({ fullName: d.fullName, name: (d.fullName && d.fullName.trim()) || username })
      setInfoMsg({ ok: true, text: 'Đã lưu ✓' })
    } catch (err) {
      setInfoMsg({ ok: false, text: err.message })
    } finally {
      setSavingInfo(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center gap-3">
        <span className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center text-xl font-bold">
          {(user.name || '?').charAt(0).toUpperCase()}
        </span>
        <div>
          <h1 className="font-display font-bold text-xl text-gray-900 dark:text-gray-100">{user.name}</h1>
          <div className="text-xs text-gray-400">
            @{username}{user.isAdmin && <span className="ml-1.5 text-[10px] font-bold text-amber-600 bg-amber-100 dark:bg-amber-900/30 rounded px-1.5 py-0.5">ADMIN</span>}
          </div>
        </div>
      </div>

      {/* Thông tin cá nhân */}
      <form onSubmit={saveInfo} className="card p-5 space-y-3">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">Thông tin cá nhân</h2>
        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Họ và tên <span className="text-gray-300">(không bắt buộc)</span></label>
          <input className={inputCls} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="VD: Nguyễn Văn A" />
          <p className="text-[11px] text-gray-400 mt-1">Có tên thì khi đăng nhập sẽ hiển thị tên này thay cho tên đăng nhập.</p>
        </div>
        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Địa chỉ <span className="text-gray-300">(không bắt buộc)</span></label>
          <input className={inputCls} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="VD: Hà Nội" />
        </div>
        <div>
          <label className="block text-xs text-gray-500 dark:text-gray-400 mb-1">Ngày sinh <span className="text-gray-300">(không bắt buộc)</span></label>
          <input type="date" className={inputCls} value={birthday} onChange={(e) => setBirthday(e.target.value)} />
        </div>
        <div className="flex items-center gap-3">
          <button type="submit" disabled={savingInfo} className="btn-primary disabled:opacity-60">{savingInfo ? 'Đang lưu...' : 'Lưu thông tin'}</button>
          {infoMsg.text && <span className={`text-sm ${infoMsg.ok ? 'text-emerald-600' : 'text-red-500'}`}>{infoMsg.text}</span>}
        </div>
      </form>

      {/* Mật khẩu do Keycloak quản lý */}
      <div className="card p-5 space-y-2">
        <h2 className="font-semibold text-gray-800 dark:text-gray-100">Mật khẩu</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Bạn đăng nhập bằng tài khoản chung tuandv.id.vn (SSO). Đổi mật khẩu tại trang tài khoản SSO.</p>
        <a href={SSO_ACCOUNT_URL} target="_blank" rel="noreferrer" className="btn-primary inline-block">Mở trang tài khoản SSO</a>
      </div>
    </div>
  )
}
