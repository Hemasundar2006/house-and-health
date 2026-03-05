import React, { useEffect, useMemo, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { Globe } from '../components/3D/Globe.jsx'
import { api } from '../services/api.js'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function Surveillance() {
  const [cases, setCases] = useState([])
  const [hotspots, setHotspots] = useState([])
  const [trend, setTrend] = useState([])

  useEffect(() => {
    async function load() {
      const [{ data: c }, { data: h }] = await Promise.all([
        api.get('/api/surveillance/cases'),
        api.get('/api/surveillance/hotspots')
      ])
      setCases(c.cases || [])
      setHotspots(h.hotspots || [])

      // Load a default trend if a disease is available in cases.
      const d = c.cases?.[0]?.diseaseId
      if (d) {
        const { data: t } = await api.get(`/api/surveillance/trends/${d}`)
        setTrend(t.trend || [])
      }
    }
    load().catch(() => {})
  }, [])

  const totalCases = useMemo(() => cases.reduce((sum, c) => sum + (c.caseCount || 0), 0), [cases])

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Disease Surveillance</h1>
        <p className="mt-2 text-sm text-white/70">Hotspots, statistics, trends, and outbreak alerts.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="grid gap-4">
          <Globe hotspots={hotspots} />

          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">Cases trend</div>
                <div className="text-xs text-white/60">Demo series (weekly points)</div>
              </div>
              <div className="text-sm text-white/80">
                Total: <span className="font-semibold text-white">{totalCases.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-4 h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trend}>
                  <XAxis dataKey="week" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                  <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(26,26,46,0.9)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: '#fff'
                    }}
                  />
                  <Line type="monotone" dataKey="cases" stroke="#00D4FF" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <aside className="grid gap-4">
          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">Current case counts</div>
            <div className="mt-3 grid gap-3">
              {cases.map((c) => (
                <div key={c.diseaseId} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-sm font-semibold text-white">{c.diseaseName}</div>
                    <div className="text-sm font-semibold text-secondary">{c.caseCount.toLocaleString()}</div>
                  </div>
                  <div className="mt-1 text-xs text-white/60">{c.region}</div>
                </div>
              ))}
              {!cases.length ? <div className="text-sm text-white/70">No cases found.</div> : null}
            </div>
          </div>

          <div className="rounded-card bg-accent/15 p-5 ring-1 ring-accent/25">
            <div className="text-sm font-semibold text-accent">Outbreak alerts</div>
            <p className="mt-2 text-sm text-white/80">
              Create a demo alert via `POST /api/surveillance/alert` (admin). Alerts can be used to notify dashboards.
            </p>
          </div>
        </aside>
      </div>
    </Page>
  )
}

