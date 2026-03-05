import React, { useEffect, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { api } from '../services/api.js'

export function Providers() {
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const { data } = await api.get('/api/users', { params: { role: 'doctor' } })
        setProviders(data.users || [])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Provider Management</h1>
        <p className="mt-2 text-sm text-white/70">Healthcare provider directory (demo).</p>
      </div>

      <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
        {loading ? (
          <div className="text-sm text-white/70">Loading…</div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {providers.map((p) => (
              <div key={p._id} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                <div className="text-sm font-semibold text-white">{p.name}</div>
                <div className="mt-1 text-sm text-white/70">{p.email}</div>
                <div className="mt-2 inline-flex rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                  {p.role}
                </div>
              </div>
            ))}
            {!providers.length ? <div className="text-sm text-white/70">No providers found.</div> : null}
          </div>
        )}
      </div>
    </Page>
  )
}

