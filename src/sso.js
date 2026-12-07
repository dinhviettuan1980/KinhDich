// SSO tuandv.id.vn qua Keycloak (realm tuandv, client public "kinhdich") — OIDC Authorization
// Code + PKCE, không dùng thư viện ngoài. Token lưu localStorage; tự làm mới bằng refresh_token.
const ISSUER = import.meta.env.VITE_KC_ISSUER || 'https://tuandv.id.vn/auth/realms/tuandv'
const CLIENT_ID = import.meta.env.VITE_KC_CLIENT_ID || 'kinhdich'
const OIDC = `${ISSUER}/protocol/openid-connect`
export const SSO_ACCOUNT_URL = `${ISSUER}/account/`
const KEY = 'kd_sso'
const PENDING = 'kd_sso_pending'

const redirectUri = () => `${location.origin}${import.meta.env.BASE_URL}`

const b64url = (bytes) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
const randomStr = () => b64url(crypto.getRandomValues(new Uint8Array(32)))
const decode = (jwt) => {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(jwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))))
  } catch {
    return null
  }
}

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
}
function save(tok) {
  const s = {
    access: tok.access_token,
    refresh: tok.refresh_token,
    idToken: tok.id_token || load()?.idToken,
    exp: Date.now() + (tok.expires_in || 60) * 1000,
  }
  localStorage.setItem(KEY, JSON.stringify(s))
  return s
}
export function clearSso() {
  localStorage.removeItem(KEY)
}
export function hasSso() {
  return !!load()?.refresh
}
// Thông tin hiển thị từ id_token (tên, email, username Keycloak).
export function ssoProfile() {
  const s = load()
  const c = s && decode(s.idToken || s.access)
  return c ? { name: c.name || c.preferred_username, email: c.email || null, username: c.preferred_username } : null
}

export async function startSsoLogin() {
  const verifier = randomStr()
  const state = randomStr()
  const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)))
  // Quay lại đúng trang đang xem sau khi đăng nhập.
  sessionStorage.setItem(PENDING, JSON.stringify({ verifier, state, back: location.pathname + location.search }))
  const q = new URLSearchParams({
    client_id: CLIENT_ID,
    response_type: 'code',
    scope: 'openid profile email',
    redirect_uri: redirectUri(),
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
  })
  location.assign(`${OIDC}/auth?${q}`)
}

async function tokenRequest(params) {
  const res = await fetch(`${OIDC}/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: CLIENT_ID, ...params }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error_description || data.error || 'Đăng nhập SSO thất bại')
  return data
}

// Gọi 1 lần khi app khởi động: nếu URL là callback từ Keycloak thì đổi code lấy token.
// Trả về true nếu vừa đăng nhập xong (hoặc false nếu không phải callback).
export async function handleSsoCallback() {
  const url = new URL(location.href)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')
  const err = url.searchParams.get('error')
  let pending = null
  try { pending = JSON.parse(sessionStorage.getItem(PENDING)) } catch { /* noop */ }
  if (!pending || !state || state !== pending.state || (!code && !err)) return false
  sessionStorage.removeItem(PENDING)
  history.replaceState(null, '', pending.back || import.meta.env.BASE_URL)
  if (err) return false
  save(await tokenRequest({ grant_type: 'authorization_code', code, redirect_uri: redirectUri(), code_verifier: pending.verifier }))
  return true
}

let refreshing = null
// Access token còn hạn (tự làm mới nếu sắp hết). null nếu không có phiên SSO / phiên đã hết.
export async function getSsoToken() {
  const s = load()
  if (!s?.refresh) return null
  if (s.exp - Date.now() > 30_000) return s.access
  refreshing ||= tokenRequest({ grant_type: 'refresh_token', refresh_token: s.refresh })
    .then((tok) => save(tok).access)
    .catch(() => { clearSso(); startSsoLogin(); return null }) // phiên SSO hết hạn → đăng nhập lại
    .finally(() => { refreshing = null })
  return refreshing
}

// Đăng xuất khỏi Keycloak (cả các app SSO khác) rồi quay về trang chủ KinhDich.
export function ssoLogout() {
  const s = load()
  clearSso()
  const q = new URLSearchParams({ client_id: CLIENT_ID, post_logout_redirect_uri: redirectUri() })
  if (s?.idToken) q.set('id_token_hint', s.idToken)
  location.assign(`${OIDC}/logout?${q}`)
}
