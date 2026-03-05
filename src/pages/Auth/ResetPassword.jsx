import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../../components/Common/Page.jsx'
import { Button } from '../../components/Common/Button.jsx'
import { authService } from '../../services/auth.js'

export function ResetPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      const res = await authService.forgotPassword({ email: email.trim() })
      setMessage(res?.message || 'If this email exists, a reset link was sent.')
    } catch (err) {
      setError(err?.response?.data?.message || 'Request failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page>
      <div className="mx-auto max-w-md rounded-card bg-white/5 p-6 ring-1 ring-white/10">
        <h1 className="text-2xl font-semibold text-white">Password reset</h1>
        <p className="mt-2 text-sm text-white/70">Request a reset email (demo endpoint).</p>

        <form className="mt-5 grid gap-3" onSubmit={onSubmit}>
          <label className="grid gap-1 text-sm text-white/80">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          {message ? <div className="rounded-md bg-success/15 px-3 py-2 text-sm text-white ring-1 ring-success/25">{message}</div> : null}
          {error ? <div className="rounded-md bg-accent/15 px-3 py-2 text-sm text-white ring-1 ring-accent/25">{error}</div> : null}

          <Button type="submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send reset email'}
          </Button>

          <div className="text-sm text-white/70">
            <Link className="text-secondary hover:underline" to="/auth/login">
              Back to login
            </Link>
          </div>
        </form>
      </div>
    </Page>
  )
}

