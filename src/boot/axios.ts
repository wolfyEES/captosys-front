import { boot } from 'quasar/wrappers'
import axios from 'axios'
import { useUiStore } from 'src/stores/ui.store'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api'
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  res => res,
  err => {
    const ui = useUiStore()

    const status = err.response?.status

    const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      'Error inesperado'

    /*  NO AUTORIZADO */
    /* NO AUTORIZADO */
    if (status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/#/login'

      return Promise.reject(
        err instanceof Error ? err : new Error(err?.message || 'Unauthorized')
      )
    }

    /* ERRORES TÉCNICOS */
    if (!err.response) {
      ui.error('Sin conexión al servidor')
    }

    return Promise.reject(
      err instanceof Error ? err : new Error(message)
    )
  }
)

/* INYECCIÓN GLOBAL */
export default boot(({ app }) => {
  app.config.globalProperties.$api = api
})

export { api }
