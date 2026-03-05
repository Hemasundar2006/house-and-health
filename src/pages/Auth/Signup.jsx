import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Page } from '../../components/Common/Page.jsx'
import { Button } from '../../components/Common/Button.jsx'
import { useAuth } from '../../context/AuthContext.jsx'

export function Signup() {
  const navigate = useNavigate()
  const { signup } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'patient' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signup({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role
      })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err?.response?.data?.message || 'Signup failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page>
      <div className="mx-auto max-w-md rounded-card bg-white/5 p-6 ring-1 ring-white/10">
        <h1 className="text-2xl font-semibold text-white">Create account</h1>
        <p className="mt-2 text-sm text-white/70">Register a patient, doctor, or admin user (demo).</p>

        <form className="mt-5 grid gap-3" onSubmit={onSubmit}>
          <label className="grid gap-1 text-sm text-white/80">
            Name
            <input
              required
              autoComplete="name"
              className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
          </label>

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
            Role
            <select
              className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
              value={form.role}
              onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            >
              <option value="patient">patient</option>
              <option value="doctor">doctor</option>
              <option value="admin">admin</option>
            </select>
          </label>

          <label className="grid gap-1 text-sm text-white/80">
            Password
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </label>

          {error ? <div className="rounded-md bg-accent/15 px-3 py-2 text-sm text-white ring-1 ring-accent/25">{error}</div> : null}

          <Button type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Sign up'}
          </Button>

          <div className="text-sm text-white/70">
            Already have an account?{' '}
            <Link className="text-secondary hover:underline" to="/auth/login">
              Login
            </Link>
          </div>
        </form>
      </div>
    </Page>
  )
}

