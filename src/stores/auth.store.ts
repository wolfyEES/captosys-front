import { defineStore } from 'pinia'
import { api } from 'src/boot/axios'
interface Role {
  id: number
  name: string
}
interface User {
  id: number
  name: string
  email: string
  roles: Role[]
  branch_id?: number | null
  status?: boolean
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user') || 'null') as User | null,
    token: localStorage.getItem('token') || null,
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,

    hasRole: (state) => {
      return (role: string) => {
        return state.user?.roles?.some((r) => r.name === role) || false
      }
    },
  },

  actions: {
    async login(credentials: { email: string; password: string }) {
      this.loading = true

      try {
        const res = await api.post('/auth/login', credentials)

        this.token = res.data.data.token
        this.user = res.data.data.user

        localStorage.setItem('token', this.token ?? '')
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (error: unknown) {
        if (error instanceof Error) {
          throw new Error(error.message)
        }

        throw new Error('Error en login')
      } finally {
        this.loading = false
      }
    },

    async getUser() {
      try {
        const res = await api.get('/auth/me')

        this.user = res.data

        localStorage.setItem('user', JSON.stringify(this.user))
      } catch {
        await this.logout()
      }
    },

    async logout() {
      try {
        await api.post('/auth/logout')
      } catch {
        // ignorar error
      }

      this.token = null
      this.user = null

      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  },
})
