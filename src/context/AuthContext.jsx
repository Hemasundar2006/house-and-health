import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(authService.getToken())
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    const t = authService.getToken()
    setToken(t)
    if (!t) {
      setUser(null)
      setLoading(false)
      return
    }

    try {
      const me = await authService.verify()
      setUser(me.user)
    } catch {
      authService.clearToken()
      setToken(null)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const login = useCallback(async ({ email, password }) => {
    const res = await authService.login({ email, password })
    authService.setToken(res.token)
    setToken(res.token)
    setUser(res.user)
    return res
  }, [])

  const signup = useCallback(async ({ name, email, password, role }) => {
    const res = await authService.register({ name, email, password, role })
    authService.setToken(res.token)
    setToken(res.token)
    setUser(res.user)
    return res
  }, [])

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } finally {
      authService.clearToken()
      setToken(null)
      setUser(null)
    }
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated: Boolean(token && user),
      refresh,
      login,
      signup,
      logout
    }),
    [user, token, loading, refresh, login, signup, logout]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

