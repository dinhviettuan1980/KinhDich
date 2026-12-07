import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { fetchProgress, setActiveUser, clearActiveUser, fetchProfile, saveLens, getMe } from './api'
import { auth } from './firebase'
import { hasSso, ssoLogout, ssoProfile } from './sso'

export const LENS = {
  life: { key: 'life', label: 'Cuộc sống thường ngày', icon: '🌿', field: 'realExample', exampleLabel: '🌍 Ví dụ đời thực' },
  business: { key: 'business', label: 'Quản lý & Kinh doanh', icon: '📈', field: 'businessExample', exampleLabel: '📈 Trong quản lý & kinh doanh' },
  tech: { key: 'tech', label: 'CNTT & Công nghệ', icon: '💻', field: 'techExample', exampleLabel: '💻 Trong CNTT / Công nghệ' },
}

export const LEVEL_COLORS = {
  1: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800', dot: 'bg-emerald-500' },
  2: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', border: 'border-blue-200 dark:border-blue-800', dot: 'bg-blue-500' },
  3: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-300', border: 'border-orange-200 dark:border-orange-800', dot: 'bg-orange-500' },
  4: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', border: 'border-red-200 dark:border-red-800', dot: 'bg-red-500' },
  5: { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300', border: 'border-purple-200 dark:border-purple-800', dot: 'bg-purple-500' },
  6: { bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-700 dark:text-pink-300', border: 'border-pink-200 dark:border-pink-800', dot: 'bg-pink-500' },
  7: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-300', border: 'border-yellow-200 dark:border-yellow-800', dot: 'bg-yellow-500' },
}

export const LEVEL_NAMES = {
  1: 'Nền tảng',
  2: 'Âm Dương',
  3: 'Tứ Tượng',
  4: 'Bát Quái',
  5: '64 Quẻ',
  6: 'Hào & Quẻ Biến',
  7: 'Ứng Dụng',
}

export const useStore = create(
  persist(
    (set, get) => ({
      darkMode: false,
      toggleDark: () => {
        const next = !get().darkMode
        set({ darkMode: next })
        document.documentElement.classList.toggle('dark', next)
      },

      progress: null,
      lessons: [],
      setProgress: (p) => set({ progress: p }),
      setLessons: (l) => set({ lessons: l }),

      // ---- Learning Lens ----
      lens: 'life',        // 'life' | 'business' | 'tech'
      lensChosen: false,   // user đã chủ động chọn chưa (để hiện onboarding)
      lensReady: false,    // đã nạp lens từ backend chưa
      loadLens: async () => {
        try {
          const p = await fetchProfile()
          set({ lens: p.learningLens || 'life', lensChosen: !!p.chosen, lensReady: true })
        } catch { set({ lensReady: true }) }
      },
      setLens: async (lens) => {
        set({ lens, lensChosen: true })
        try { await saveLens(lens) } catch { /* noop */ }
      },

      // ---- Modal đăng nhập (điều khiển toàn cục để mọi trang mở được) ----
      loginOpen: false,
      openLogin: () => set({ loginOpen: true }),
      closeLogin: () => set({ loginOpen: false }),

      // ---- Người dùng (chỉ để hiển thị; không cần bảo mật) ----
      // user: { provider: 'google'|'facebook'|'user'|'firebase'|'sso', uid, name, email, avatar, isAdmin }
      user: null,
      login: async (user) => {
        setActiveUser(user.uid)            // tiến độ gắn theo tài khoản
        set({ user })
        try { set({ progress: await fetchProgress() }) } catch { /* noop */ }
        get().loadLens()                   // nạp góc nhìn của tài khoản
      },
      updateUser: (patch) => set((s) => (s.user ? { user: { ...s.user, ...patch } } : {})),
      logout: async () => {
        const wasSso = hasSso()
        if (auth.currentUser) {
          try { await signOut(auth) } catch { /* noop */ }
        }
        clearActiveUser()                  // về danh tính khách
        set({ user: null, firebaseUnlinked: null })
        if (wasSso) return ssoLogout() // chuyển sang Keycloak để thoát phiên SSO chung
        try { set({ progress: await fetchProgress() }) } catch { /* noop */ }
        get().loadLens()
      },

      // ---- SSO Keycloak (tuandv.id.vn/auth, realm tuandv) ----
      // Gọi khi app khởi động (main.jsx đã đảm bảo có phiên SSO). Nạp tài khoản từ /me,
      // thay mọi phiên cũ; nếu đã là phiên SSO thì chỉ làm mới quyền admin.
      initSsoAuth: async () => {
        const justLoggedIn = sessionStorage.getItem('kd_sso_new') === '1'
        sessionStorage.removeItem('kd_sso_new')
        if (!hasSso()) return
        const cur = get().user
        // Bắt buộc SSO: phiên cũ (Firebase / tài khoản cũ) được thay bằng tài khoản SSO.
        if (cur?.provider === 'sso' && !justLoggedIn && cur.username) {
          getMe().then((me) => get().updateUser({ isAdmin: me.isAdmin })).catch(() => {})
          return
        }
        try {
          const me = await getMe()
          const p = ssoProfile() || {}
          await get().login({
            provider: 'sso',
            uid: `user:${me.username}`,
            username: me.username,
            name: me.fullName || p.name || me.username,
            fullName: me.fullName || null,
            email: me.email || p.email || null,
            avatar: null,
            isAdmin: me.isAdmin,
          })
        } catch { /* noop — App sẽ xử lý 401 */ }
      },

      // ---- SSO hệ sinh thái tuandv.id.vn (Firebase) ----
      // { username, email, name, avatar } khi Firebase đã đăng nhập nhưng chưa liên kết
      // với tài khoản Kinh Dịch cũ nào (row "fb_..." tự tạo ở backend). Xem
      // .claude/plans/virtual-sparking-beaver.md.
      firebaseUnlinked: null,
      initFirebaseAuth: () => {
        onAuthStateChanged(auth, async (fbUser) => {
          if (!fbUser) return
          if (get().user) return // đã có phiên đang hoạt động (cũ hoặc firebase) — không ghi đè
          try {
            const me = await getMe()
            if (String(me.username).startsWith('fb_')) {
              set({
                firebaseUnlinked: {
                  username: me.username,
                  email: fbUser.email,
                  name: fbUser.displayName || fbUser.email,
                  avatar: fbUser.photoURL,
                },
              })
            } else {
              await get().login({
                provider: 'firebase',
                uid: `user:${me.username}`,
                username: me.username,
                name: me.fullName || fbUser.displayName || me.username,
                fullName: me.fullName || null,
                email: fbUser.email,
                avatar: fbUser.photoURL,
                isAdmin: me.isAdmin,
              })
            }
          } catch { /* noop — /me chưa sẵn sàng (vd server chưa cấu hình Firebase Admin) */ }
        })
      },
      // Sau khi POST /me/link-firebase thành công — /me giờ trả về đúng tài khoản cũ.
      adoptLinkedAccount: async () => {
        try {
          const me = await getMe()
          await get().login({
            provider: 'firebase',
            uid: `user:${me.username}`,
            username: me.username,
            name: me.fullName || me.username,
            fullName: me.fullName || null,
            email: me.email || null,
            avatar: get().firebaseUnlinked?.avatar || null,
            isAdmin: me.isAdmin,
          })
        } finally {
          set({ firebaseUnlinked: null })
        }
      },
      // "Bỏ qua, dùng tài khoản mới" — nhận luôn row synthetic (fb_...) làm tài khoản chính.
      dismissFirebaseLink: () => {
        const pending = get().firebaseUnlinked
        if (!pending) return
        get().login({
          provider: 'firebase',
          uid: `user:${pending.username}`,
          username: pending.username,
          name: pending.name || pending.username,
          fullName: null,
          email: pending.email || null,
          avatar: pending.avatar || null,
          isAdmin: false,
        })
        set({ firebaseUnlinked: null })
      },

      getTodayDay: () => {
        const { progress, user } = get()
        if (user?.isAdmin) return 30 // admin: mở khoá toàn bộ
        if (!progress) return 1
        const completed = progress.completedDays || []
        if (completed.length === 0) return 1
        return Math.min(Math.max(...completed) + 1, 30)
      },

      // Khóa theo ĐĂNG NHẬP: chưa login → khóa hết; đã login (kể cả admin) → mở hết.
      isDayUnlocked: () => true,

      isDayCompleted: (day) => {
        const { progress } = get()
        if (!progress) return false
        return (progress.completedDays || []).includes(day)
      },
    }),
    {
      name: 'kinhdich-store',
      partialize: (s) => ({ darkMode: s.darkMode, user: s.user }),
      // Khi tải lại trang: nếu đã đăng nhập, đảm bảo id tiến độ khớp tài khoản
      onRehydrateStorage: () => (state) => {
        if (state?.user?.uid) setActiveUser(state.user.uid)
      },
    }
  )
)
