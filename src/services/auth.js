import { api } from './api.js'

const TOKEN_KEY = 'phs_token'

export const authService = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY)
  },
  setToken(token) {
    localStorage.setItem(TOKEN_KEY, token)
  },
  clearToken() {
    localStorage.removeItem(TOKEN_KEY)
  },
  async register(payload) {
    const { data } = await api.post('/api/auth/register', payload)
    return data
  },
  async login(payload) {
    const { data } = await api.post('/api/auth/login', payload)
    return data
  },
  async logout() {
    const { data } = await api.post('/api/auth/logout')
    return data
  },
  async forgotPassword(payload) {
    const { data } = await api.post('/api/auth/forgot-password', payload)
    return data
  },
  async verify() {
    const { data } = await api.get('/api/auth/verify')
    return data
  }
}

