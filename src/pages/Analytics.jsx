import React, { useEffect, useMemo, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { api } from '../services/api.js'
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

export function Analytics() {
  const [kpis, setKpis] = useState([])
  const [engagement, setEngagement] = useState([])
  const [clinical, setClinical] = useState([])

  useEffect(() => {
    async function load() {
      const [{ data: a }, { data: b }, { data: c }] = await Promise.all([
        api.get('/api/analytics/kpis'),
        api.get('/api/analytics/users'),
        api.get('/api/analytics/clinical')
      ])
      setKpis(a.kpis || [])
      setEngagement(b.metrics || [])
      setClinical(c.metrics || [])
    }
    load().catch(() => {})
  }, [])

  const pieData = useMemo(() => {
    const active = engagement.find((x) => x.key === 'activeUsers')?.value ?? 0
    const total = engagement.find((x) => x.key === 'totalUsers')?.value ?? 1
    const inactive = Math.max(0, total - active)
    return [
      { name: 'Active', value: active, fill: '#00D4FF' },
      { name: 'Inactive', value: inactive, fill: 'rgba(255,255,255,0.18)' }
    ]
  }, [engagement])

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Analytics</h1>
        <p className="mt-2 text-sm text-white/70">KPIs, engagement metrics, and clinical quality signals.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kpis.map((k) => (
              <div key={k.key} className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
                <div className="text-xs font-semibold text-white/60">{k.label}</div>
                <div className="mt-2 text-2xl font-semibold text-white">{k.value}</div>
                {k.delta ? (
                  <div className="mt-2 text-sm text-success">
                    {k.delta > 0 ? '+' : ''}
                    {k.delta}% vs last period
                  </div>
                ) : (
                  <div className="mt-2 text-sm text-white/60">No comparison data</div>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">Clinical quality</div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {clinical.map((m) => (
                <div key={m.key} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="text-xs font-semibold text-white/60">{m.label}</div>
                  <div className="mt-1 text-lg font-semibold text-white">{m.value}</div>
                  <div className="mt-1 text-xs text-white/60">{m.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="grid gap-4">
          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">User engagement</div>
            <div className="mt-4 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(26,26,46,0.9)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: '#fff'
                    }}
                  />
                  <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={90} innerRadius={55} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 grid gap-2 text-sm text-white/75">
              {engagement.map((m) => (
                <div key={m.key} className="flex items-baseline justify-between gap-3">
                  <span className="text-white/60">{m.label}</span>
                  <span className="font-semibold text-white">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </Page>
  )
}

