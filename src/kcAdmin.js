// Quản lý tài khoản SSO (Keycloak Admin REST API, realm tuandv) bằng chính phiên SSO đang đăng nhập.
// Quyền do Keycloak kiểm tra: chỉ tài khoản được cấp realm-management/manage-users (hiện là tuandv)
// mới gọi được — người khác nhận 403 dù có gọi trực tiếp.
import { getSsoToken } from './sso'

const ISSUER = import.meta.env.VITE_KC_ISSUER || 'https://tuandv.id.vn/auth/realms/tuandv'
const REALM = ISSUER.split('/realms/')[1]
const ADMIN = `${ISSUER.split('/realms/')[0]}/admin/realms/${REALM}`
export const ADMIN_ROLE = 'kinhdich-admin'

async function api(path, { method = 'GET', body } = {}) {
  const tok = await getSsoToken()
  const res = await fetch(`${ADMIN}${path}`, {
    method,
    headers: { Authorization: `Bearer ${tok}`, ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  if (res.status === 401) throw new Error('Phiên SSO cũ chưa có quyền quản trị — hãy Đăng xuất toàn hệ thống rồi đăng nhập lại')
  if (res.status === 403) throw new Error('Tài khoản của bạn không có quyền quản lý người dùng')
  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) throw new Error(data?.errorMessage || data?.error_description || data?.error || `Lỗi ${res.status}`)
  return { data, location: res.headers.get('Location') }
}

const adminRole = async () => (await api(`/roles/${ADMIN_ROLE}`)).data

export async function listKcUsers() {
  const [{ data: users }, { data: admins }] = await Promise.all([
    api('/users?briefRepresentation=true&max=1000'),
    api(`/roles/${ADMIN_ROLE}/users?briefRepresentation=true&max=1000`),
  ])
  const adminIds = new Set(admins.map((u) => u.id))
  return users
    .map((u) => ({ ...u, isAdmin: adminIds.has(u.id) }))
    .sort((a, b) => a.username.localeCompare(b.username))
}

async function setAdmin(id, on) {
  const role = await adminRole()
  await api(`/users/${id}/role-mappings/realm`, { method: on ? 'POST' : 'DELETE', body: [role] })
}

async function setPassword(id, password, temporary) {
  await api(`/users/${id}/reset-password`, { method: 'PUT', body: { type: 'password', value: password, temporary } })
}

export async function createKcUser({ username, firstName, lastName, email, password, temporary, enabled, isAdmin }) {
  const { location } = await api('/users', {
    method: 'POST',
    body: { username, firstName, lastName, email, enabled },
  })
  let id = location?.split('/').pop()
  if (!id) id = (await api(`/users?exact=true&username=${encodeURIComponent(username)}`)).data[0]?.id
  await setPassword(id, password, temporary)
  if (isAdmin) await setAdmin(id, true)
}

export async function updateKcUser(user, { firstName, lastName, email, enabled, password, temporary, isAdmin }) {
  await api(`/users/${user.id}`, { method: 'PUT', body: { firstName, lastName, email, enabled } })
  if (password) await setPassword(user.id, password, temporary)
  if (isAdmin !== user.isAdmin) await setAdmin(user.id, isAdmin)
}

export async function deleteKcUser(user) {
  await api(`/users/${user.id}`, { method: 'DELETE' })
}
