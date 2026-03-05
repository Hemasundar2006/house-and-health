import React, { useEffect, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { api } from '../services/api.js'
import { Button } from '../components/Common/Button.jsx'

export function Admin() {
  const [users, setUsers] = useState([])
  const [diseases, setDiseases] = useState([])
  const [loading, setLoading] = useState(true)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState({
    name: '',
    category: 'infectious',
    description: 'Demo disease record',
    symptoms: 'fever, cough',
    preventionMethods: 'hand washing, masks',
    riskFactors: 'age, chronic illness',
    treatments: 'supportive care',
    emergencySymptoms: 'trouble breathing'
  })

  async function load() {
    setLoading(true)
    try {
      const [{ data: u }, { data: d }] = await Promise.all([api.get('/api/users'), api.get('/api/diseases')])
      setUsers(u.users || [])
      setDiseases(d.diseases || [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load().catch(() => {})
  }, [])

  async function createDisease(e) {
    e.preventDefault()
    setCreating(true)
    try {
      const payload = {
        name: form.name.trim(),
        category: form.category,
        description: form.description.trim(),
        symptoms: splitCSV(form.symptoms),
        preventionMethods: splitCSV(form.preventionMethods),
        riskFactors: splitCSV(form.riskFactors),
        treatments: splitCSV(form.treatments),
        emergencySymptoms: splitCSV(form.emergencySymptoms)
      }
      await api.post('/api/diseases', payload)
      setForm((f) => ({ ...f, name: '' }))
      await load()
    } finally {
      setCreating(false)
    }
  }

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Admin Panel</h1>
        <p className="mt-2 text-sm text-white/70">User and disease management.</p>
      </div>

      {loading ? (
        <div className="text-sm text-white/70">Loading…</div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">Users</div>
            <div className="mt-3 grid gap-3">
              {users.map((u) => (
                <div key={u._id} className="flex items-center justify-between gap-3 rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                  <div>
                    <div className="text-sm font-semibold text-white">{u.name}</div>
                    <div className="text-xs text-white/60">{u.email}</div>
                  </div>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">{u.role}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">Diseases</div>
            <div className="mt-3 grid gap-3">
              {diseases.slice(0, 6).map((d) => (
                <div key={d._id} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-sm font-semibold text-white">{d.name}</div>
                    <div className="text-xs text-white/60">{d.category}</div>
                  </div>
                  <div className="mt-2 text-sm text-white/70">{d.description}</div>
                </div>
              ))}
            </div>

            <form onSubmit={createDisease} className="mt-5 grid gap-3 rounded-card bg-white/5 p-4 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-white">Create disease</div>
              <label className="grid gap-1 text-sm text-white/80">
                Name
                <input
                  className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </label>
              <label className="grid gap-1 text-sm text-white/80">
                Category
                <select
                  className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                >
                  <option value="infectious">infectious</option>
                  <option value="chronic">chronic</option>
                  <option value="seasonal">seasonal</option>
                  <option value="mental">mental</option>
                </select>
              </label>
              <Button type="submit" disabled={creating || !form.name.trim()}>
                {creating ? 'Creating…' : 'Create'}
              </Button>
            </form>
          </section>
        </div>
      )}
    </Page>
  )
}

function splitCSV(s) {
  return String(s || '')
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)
}

