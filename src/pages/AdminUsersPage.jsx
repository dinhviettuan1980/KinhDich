import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { listUsers } from '../api'
import { listKcUsers, createKcUser, updateKcUser, deleteKcUser } from '../kcAdmin'
import { ssoProfile } from '../sso'

function fmt(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d)) return '—'
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`
}

const inputCls =
  'w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-dark-border bg-white dark:bg-dark-card text-sm text-gray-900 dark:text-gray-100 outline-none focus:border-primary disabled:opacity-60'

// Thêm / sửa tài khoản SSO. user = null → thêm mới.
function UserDialog({ user, isSelf, onClose, onSaved }) {
  const [f, setF] = useState({
    username: user?.username || '',
    lastName: user?.lastName || '',
    firstName: user?.firstName || '',
    email: user?.email || '',
    password: '',
    temporary: false,
    enabled: user ? !!user.enabled : true,
    isAdmin: !!user?.isAdmin,
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const save = async (e) => {
    e.preventDefault()
    setError('')
    const username = f.username.trim().toLowerCase()
    if (!user && !username) return setError('Nhập tên đăng nhập')
    if (!user && !f.password) return setError('Nhập mật khẩu')
    setBusy(true)
    try {
      const data = { ...f, username, firstName: f.firstName.trim(), lastName: f.lastName.trim(), email: f.email.trim() }
      if (user) await updateKcUser(user, data)
      else await createKcUser(data)
      onSaved(user ? `Đã lưu ${user.username}` : `Đã thêm ${username}`)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <form onSubmit={save} className="relative w-full max-w-md card p-5 z-10 space-y-3 max-h-[90vh] overflow-y-auto">
        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">{user ? `Sửa: ${user.username}` : 'Thêm người dùng'}</h2>
        <label className="block text-xs text-gray-500">Tên đăng nhập
          <input className={inputCls} value={f.username} onChange={set('username')} disabled={!!user} autoComplete="off" />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block text-xs text-gray-500">Họ<input className={inputCls} value={f.lastName} onChange={set('lastName')} /></label>
          <label className="block text-xs text-gray-500">Tên<input className={inputCls} value={f.firstName} onChange={set('firstName')} /></label>
        </div>
        <label className="block text-xs text-gray-500">Email
          <input type="email" className={inputCls} value={f.email} onChange={set('email')} autoComplete="off" />
        </label>
        <label className="block text-xs text-gray-500">{user ? 'Mật khẩu mới (để trống nếu không đổi)' : 'Mật khẩu'}
          <input type="password" className={inputCls} value={f.password} onChange={set('password')} autoComplete="new-password" />
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
          <input type="checkbox" checked={f.temporary} onChange={set('temporary')} /> Bắt đổi mật khẩu ở lần đăng nhập tới
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
          <input type="checkbox" checked={f.enabled} onChange={set('enabled')} disabled={isSelf} /> Cho phép đăng nhập
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-200">
          <input type="checkbox" checked={f.isAdmin} onChange={set('isAdmin')} disabled={isSelf} /> Admin Kinh Dịch
        </label>
        {error && <p className="text-sm text-red-500">⚠️ {error}</p>}
        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="btn-secondary">Huỷ</button>
          <button type="submit" disabled={busy} className="btn-primary disabled:opacity-60">{busy ? 'Đang lưu...' : 'Lưu'}</button>
        </div>
      </form>
    </div>,
    document.body,
  )
}

export default function AdminUsersPage() {
  const user = useStore((s) => s.user)
  const me = ssoProfile()?.username
  const [users, setUsers] = useState(null)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')
  const [dialog, setDialog] = useState(null) // { user } | { user: null }

  const load = useCallback(async () => {
    setError('')
    try {
      // Tài khoản SSO (Keycloak) + tiến độ học (backend, theo username kc_<tên>)
      const [kc, progress] = await Promise.all([listKcUsers(), listUsers().catch(() => [])])
      const byName = new Map(progress.map((p) => [p.username, p]))
      setUsers(kc.map((u) => ({ ...u, progress: byName.get(`kc_${u.username}`) || null })))
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    if (user?.isAdmin) load()
  }, [user?.isAdmin, load])

  const remove = async (u) => {
    if (!window.confirm(`Xoá tài khoản "${u.username}"? Người này sẽ không đăng nhập được nữa.`)) return
    try {
      await deleteKcUser(u)
      setMsg(`Đã xoá ${u.username}`)
      load()
    } catch (e) {
      setError(e.message)
    }
  }

  if (!user?.isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-3">
        <div className="text-5xl">🚫</div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Không có quyền</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Trang này chỉ dành cho admin.</p>
        <Link to="/" className="text-primary underline">Về trang chủ</Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-1">
        <h1 className="flex-1 font-display font-bold text-xl text-gray-900 dark:text-gray-100">👑 Danh sách người dùng</h1>
        <button onClick={() => setDialog({ user: null })} className="btn-primary">+ Thêm</button>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {users ? `${users.length} tài khoản SSO tuandv.id.vn — dùng chung cho mọi trang` : error ? '' : 'Đang tải...'}
      </p>

      {error && <div className="text-sm text-red-500 mb-3">⚠️ {error}</div>}
      {msg && <div className="text-sm text-emerald-600 mb-3">✓ {msg}</div>}

      {users && (
        <div className="overflow-x-auto card p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-dark-border">
                <th className="px-3 py-2 font-semibold">Tài khoản</th>
                <th className="px-3 py-2 font-semibold hidden sm:table-cell">Email</th>
                <th className="px-3 py-2 font-semibold text-center">Tiến độ</th>
                <th className="px-3 py-2 font-semibold hidden sm:table-cell">Học gần nhất</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-gray-100 dark:border-dark-border/50">
                  <td className="px-3 py-2">
                    <div className="font-medium text-gray-800 dark:text-gray-100">
                      {u.username}
                      {u.isAdmin && <span className="ml-1.5 text-[10px] font-bold text-amber-600 bg-amber-100 dark:bg-amber-900/30 rounded px-1.5 py-0.5">ADMIN</span>}
                      {!u.enabled && <span className="ml-1.5 text-[10px] font-bold text-red-600 bg-red-100 dark:bg-red-900/30 rounded px-1.5 py-0.5">ĐÃ KHOÁ</span>}
                    </div>
                    {(u.lastName || u.firstName) && <div className="text-xs text-gray-400">{[u.lastName, u.firstName].filter(Boolean).join(' ')}</div>}
                  </td>
                  <td className="px-3 py-2 text-gray-500 dark:text-gray-400 hidden sm:table-cell">{u.email || '—'}</td>
                  <td className="px-3 py-2 text-center text-gray-700 dark:text-gray-300">{u.progress ? `${u.progress.doneDays}/30` : '—'}</td>
                  <td className="px-3 py-2 text-gray-500 dark:text-gray-400 hidden sm:table-cell">{fmt(u.progress?.lastDone)}</td>
                  <td className="px-3 py-2 text-right whitespace-nowrap">
                    <button onClick={() => { setMsg(''); setDialog({ user: u }) }} className="text-primary hover:underline text-sm mr-3">Sửa</button>
                    {u.username !== me && (
                      <button onClick={() => { setMsg(''); remove(u) }} className="text-red-500 hover:underline text-sm">Xoá</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {dialog && (
        <UserDialog
          user={dialog.user}
          isSelf={dialog.user?.username === me}
          onClose={() => setDialog(null)}
          onSaved={(text) => { setDialog(null); setMsg(text); load() }}
        />
      )}
    </div>
  )
}
