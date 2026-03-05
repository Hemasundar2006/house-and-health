import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Page } from '../../components/Common/Page.jsx'
import { Button } from '../../components/Common/Button.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login({ email: form.email.trim(), password: form.password })
      const redirect = location.state?.from || '/dashboard'
      navigate(redirect, { replace: true })
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page>
      <div className="mx-auto max-w-md rounded-card bg-white/5 p-6 ring-1 ring-white/10">
        <h1 className="text-2xl font-semibold text-white">Login</h1>
        <p className="mt-2 text-sm text-white/70">Access your dashboard and records.</p>

        <form className="mt-5 grid gap-3" onSubmit={onSubmit}>
          <label className="grid gap-1 text-sm text-white/80">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
          </label>

          <label className="grid gap-1 text-sm text-white/80">
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </label>

          {error ? <div className="rounded-md bg-accent/15 px-3 py-2 text-sm text-white ring-1 ring-accent/25">{error}</div> : null}

          <Button type="submit" disabled={loading}>
            {loading ? 'Logging in…' : 'Login'}
          </Button>

          <div className="flex items-center justify-between text-sm text-white/70">
            <Link className="text-secondary hover:underline" to="/auth/reset">
              Forgot password?
            </Link>
            <Link className="text-secondary hover:underline" to="/auth/signup">
              Create account
            </Link>
          </div>
        </form>
      </div>
    </Page>
  )
}

