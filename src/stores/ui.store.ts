import { defineStore } from 'pinia'

export type NotificationType = 'success' | 'error' | 'info'

interface Notification {
  id: number
  message: string
  type: NotificationType
}

export const useUiStore = defineStore('ui', {
  state: () => ({
    notifications: [] as Notification[],
  }),

  actions: {
    notify(message: string, type: NotificationType = 'info') {
      const id = Date.now()

      this.notifications.push({ id, message, type })

      setTimeout(() => {
        this.notifications = this.notifications.filter(n => n.id !== id)
      }, 4000)
    },

    success(msg: string) {
      this.notify(msg, 'success')
    },

    error(msg: string) {
      this.notify(msg, 'error')
    },

    info(msg: string) {
      this.notify(msg, 'info')
    },
  },
})
