import { auth } from './firebase'
import { getSsoToken } from './sso'

export const BASE = '/api/kinhdich'

export function getUserId() {
  let id = localStorage.getItem('kd_user_id')
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem('kd_user_id', id)
  }
  return id
}

// Gắn danh tính khi đăng nhập (Google/FB/user) — tiến độ học sẽ theo id này.
export function setActiveUser(uid) {
  localStorage.setItem('kd_user_id', uid)
}

// Đăng xuất → quay lại danh tính khách (uuid mới), tiến độ tách khỏi tài khoản.
export function clearActiveUser() {
  const guest = crypto.randomUUID()
  localStorage.setItem('kd_user_id', guest)
  localStorage.removeItem('kd_token')
  return guest
}

// ---- Hồ sơ tài khoản ----
// Ưu tiên SSO Keycloak (tuandv.id.vn/auth), rồi Firebase, cuối cùng token cũ.
async function authHeaders(json) {
  const h = {}
  if (json) h['Content-Type'] = 'application/json'
  const sso = await getSsoToken()
  if (sso) {
    h['Authorization'] = `Bearer ${sso}`
  } else if (auth.currentUser) {
    h['Authorization'] = `Bearer ${await auth.currentUser.getIdToken()}`
  } else {
    h['x-kd-token'] = localStorage.getItem('kd_token') || ''
  }
  return h
}
export async function getMe() {
  const res = await fetch(`${BASE}/me`, { headers: await authHeaders() })
  const data = await res.json()
  if (!res.ok) {
    const err = new Error(data.error || 'Lỗi tải hồ sơ')
    err.status = res.status
    throw err
  }
  return data // { username, isAdmin, fullName, address, birthday }
}
export async function updateProfile({ fullName, address, birthday }) {
  const res = await fetch(`${BASE}/me`, { method: 'PUT', headers: await authHeaders(true), body: JSON.stringify({ fullName, address, birthday }) })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Lỗi lưu hồ sơ')
  return data
}
export async function changePassword(oldPassword, newPassword) {
  const res = await fetch(`${BASE}/me/password`, { method: 'POST', headers: await authHeaders(true), body: JSON.stringify({ oldPassword, newPassword }) })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Lỗi đổi mật khẩu')
  return data
}

// Liên kết tài khoản Kinh Dịch cũ (username/password) với phiên Firebase đang đăng nhập.
export async function linkFirebaseAccount(username, password) {
  if (!auth.currentUser) throw new Error('Chưa đăng nhập hệ sinh thái')
  const res = await fetch(`${BASE}/me/link-firebase`, {
    method: 'POST',
    headers: await authHeaders(true),
    body: JSON.stringify({ username, password }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Liên kết thất bại')
  return data // { username, linked }
}

// ---- Văn khấn ----
export async function fetchVanKhanList() {
  const res = await fetch(`${BASE}/vankhan`)
  const d = await res.json()
  if (!res.ok) throw new Error(d.error || 'Lỗi tải văn khấn')
  return d.items
}
export async function addVanKhanUrl(url, category) {
  const res = await fetch(`${BASE}/vankhan/from-url`, { method: 'POST', headers: await authHeaders(true), body: JSON.stringify({ url, category }) })
  const d = await res.json(); if (!res.ok) throw new Error(d.error || 'Lỗi'); return d
}
export async function addVanKhanText({ title, text, source, category }) {
  const res = await fetch(`${BASE}/vankhan`, { method: 'POST', headers: await authHeaders(true), body: JSON.stringify({ title, text, source, category }) })
  const d = await res.json(); if (!res.ok) throw new Error(d.error || 'Lỗi'); return d
}
export async function updateVanKhanText(id, { title, text, category }) {
  const res = await fetch(`${BASE}/vankhan/${id}`, { method: 'PUT', headers: await authHeaders(true), body: JSON.stringify({ title, text, category }) })
  const d = await res.json(); if (!res.ok) throw new Error(d.error || 'Lỗi'); return d
}
export async function deleteVanKhan(id) {
  const res = await fetch(`${BASE}/vankhan/${id}`, { method: 'DELETE', headers: await authHeaders() })
  const d = await res.json(); if (!res.ok) throw new Error(d.error || 'Lỗi'); return d
}

// Admin: danh sách user (gửi token qua header)
export async function listUsers() {
  const res = await fetch(`${BASE}/users`, {
    headers: { 'x-kd-token': localStorage.getItem('kd_token') || '' },
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Không tải được danh sách user')
  return data.users
}

export async function registerUser(username, password) {
  const res = await fetch(`${BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Đăng ký thất bại')
  return data // { username, isAdmin }
}

export async function loginUser(username, password) {
  const res = await fetch(`${BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Đăng nhập thất bại')
  return data // { username, isAdmin }
}

// ---- Learning Lens (profile) ----
export async function fetchProfile() {
  const res = await fetch(`${BASE}/profile/${getUserId()}`)
  if (!res.ok) throw new Error('Lỗi tải hồ sơ')
  return res.json() // { userId, learningLens }
}
export async function saveLens(learningLens) {
  const res = await fetch(`${BASE}/profile/${getUserId()}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ learningLens }),
  })
  if (!res.ok) throw new Error('Lỗi lưu góc nhìn')
  return res.json()
}

// ---- Reflection ----
export async function saveReflection(day, content) {
  const res = await fetch(`${BASE}/reflections`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: getUserId(), day, content }),
  })
  if (!res.ok) throw new Error('Lỗi lưu suy ngẫm')
  return res.json()
}
export async function fetchReflections() {
  const res = await fetch(`${BASE}/reflections/${getUserId()}`)
  if (!res.ok) throw new Error('Lỗi tải suy ngẫm')
  return res.json()
}

// ---- Daily Observation ----
export async function fetchTodayObservation() {
  const res = await fetch(`${BASE}/observations/${getUserId()}/today`)
  if (!res.ok) throw new Error('Lỗi tải quan sát')
  return res.json()
}
export async function fetchObservations() {
  const res = await fetch(`${BASE}/observations/${getUserId()}`)
  if (!res.ok) throw new Error('Lỗi tải quan sát')
  return res.json()
}
export async function saveObservation({ growing, declining, transforming }) {
  const res = await fetch(`${BASE}/observations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: getUserId(), growing, declining, transforming }),
  })
  if (!res.ok) throw new Error('Lỗi lưu quan sát')
  return res.json()
}

// ---- Case Study ----
export async function fetchCases() {
  const res = await fetch(`${BASE}/cases`)
  if (!res.ok) throw new Error('Lỗi tải tình huống')
  return res.json()
}
export async function fetchCase(id) {
  const res = await fetch(`${BASE}/cases/${id}`)
  if (!res.ok) throw new Error('Không tìm thấy tình huống')
  return res.json()
}

export async function fetchLessons() {
  const res = await fetch(`${BASE}/lessons`)
  if (!res.ok) throw new Error('Không kết nối được backend')
  return res.json()
}

export async function fetchLesson(day) {
  const res = await fetch(`${BASE}/lessons/${day}`)
  if (!res.ok) throw new Error('Không tìm thấy bài học')
  return res.json()
}

export async function fetchProgress() {
  const userId = getUserId()
  const res = await fetch(`${BASE}/progress/${userId}`)
  if (!res.ok) throw new Error('Lỗi tải tiến độ')
  return res.json()
}

export async function markComplete(day, score) {
  const userId = getUserId()
  const res = await fetch(`${BASE}/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, day, score }),
  })
  if (!res.ok) throw new Error('Lỗi lưu tiến độ')
  return res.json()
}

// ---- Hán Tự Kinh Dịch ----
export async function fetchHantuList({ level, topic, search } = {}) {
  const params = new URLSearchParams();
  if (level) params.set('level', level);
  if (topic) params.set('topic', topic);
  if (search) params.set('search', search);
  const res = await fetch(`${BASE}/hantu?${params}`);
  if (!res.ok) throw new Error('Lỗi tải danh sách chữ Hán');
  return res.json();
}
export async function fetchHantu(id) {
  const res = await fetch(`${BASE}/hantu/${id}`);
  if (!res.ok) throw new Error('Không tìm thấy chữ Hán');
  return res.json();
}
export async function fetchHantuQuiz(id) {
  const res = await fetch(`${BASE}/hantu/${id}/quiz`);
  if (!res.ok) throw new Error('Lỗi tải quiz');
  return res.json();
}
export async function fetchHantuProgress() {
  const res = await fetch(`${BASE}/hantu-progress/${getUserId()}`);
  if (!res.ok) throw new Error('Lỗi tải tiến độ');
  return res.json();
}
export async function fetchHantuStats() {
  const res = await fetch(`${BASE}/hantu/stats/${getUserId()}`);
  if (!res.ok) throw new Error('Lỗi tải thống kê');
  return res.json();
}
export async function fetchDailyHantu() {
  const res = await fetch(`${BASE}/hantu/daily/${getUserId()}`);
  if (!res.ok) throw new Error('Lỗi tải hàng ngày');
  return res.json();
}
export async function saveHantuProgress(charId, score, reviewCount, correct) {
  const res = await fetch(`${BASE}/hantu-progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId: getUserId(), charId, score, reviewCount, correct }),
  });
  if (!res.ok) throw new Error('Lỗi lưu tiến độ');
  return res.json();
}

// ---- Tra cứu Kinh Dịch (semantic search) ----
export async function searchKinhdich(query, topK = 6) {
  const res = await fetch(`${BASE}/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, topK }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Lỗi tìm kiếm')
  return data.results || []
}

// Nguyên văn sách của 1 quẻ, khớp THEO TÊN (không dùng model). name = tên trong sách (BOOK_NAMES).
export async function fetchHexagramText(name) {
  const res = await fetch(`${BASE}/hexagram/${encodeURIComponent(name)}`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Lỗi tải nguyên văn quẻ')
  return data.chunks || [] // [{ chunk_id, title, summary, content }]
}

export async function* streamTutor(message, history = [], mode = 'explain', topic = 'kinhdich') {
  const userId = getUserId()
  const res = await fetch(`${BASE}/tutor`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, message, history, mode, topic }),
  })
  if (!res.ok) throw new Error('Lỗi kết nối AI Tutor')
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    const chunk = decoder.decode(value)
    const lines = chunk.split('\n')
    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6).trim()
        if (data && data !== '[DONE]') {
          try {
            const parsed = JSON.parse(data)
            if (parsed.text) yield { text: parsed.text }
            else if (parsed.sources) yield { sources: parsed.sources }
          } catch {}
        }
      }
    }
  }
}
