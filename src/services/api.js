import axios from 'axios'
import { authService } from './auth.js'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const api = axios.create({
  baseURL,
  timeout: 20000,
  withCredentials: false
})

api.interceptors.request.use((config) => {
  const token = authService.getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status
    if (status === 401) authService.clearToken()
    return Promise.reject(err)
  }
)

