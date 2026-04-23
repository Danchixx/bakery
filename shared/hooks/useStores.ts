import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '../api/types'

// ── Auth Store ───────────────────────────────────────────────────────────────
interface AuthStore {
  user: User | null
  isLoading: boolean
  setUser: (user: User | null) => void
  setLoading: (v: boolean) => void
  logout: () => void
  isAdmin: () => boolean
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      setUser: (user) => set({ user }),
      setLoading: (v) => set({ isLoading: v }),
      logout: () => set({ user: null }),
      isAdmin: () => get().user?.role === 'admin',
    }),
    { name: 'lk-auth' }
  )
)

// ── Notification Store ────────────────────────────────────────────────────────
type NotifType = 'success' | 'error' | 'info' | 'warning'

interface Notification {
  id: string
  message: string
  type: NotifType
}

interface NotifStore {
  notifications: Notification[]
  push: (message: string, type?: NotifType) => void
  dismiss: (id: string) => void
}

export const useNotifStore = create<NotifStore>((set) => ({
  notifications: [],
  push(message, type = 'info') {
    const id = Math.random().toString(36).slice(2)
    set(s => ({ notifications: [...s.notifications, { id, message, type }] }))
    setTimeout(() => {
      set(s => ({ notifications: s.notifications.filter(n => n.id !== id) }))
    }, 3500)
  },
  dismiss(id) {
    set(s => ({ notifications: s.notifications.filter(n => n.id !== id) }))
  },
}))
