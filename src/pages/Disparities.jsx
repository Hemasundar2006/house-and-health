import React, { useEffect, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { api } from '../services/api.js'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function Disparities() {
  const [geo, setGeo] = useState([])
  const [demo, setDemo] = useState([])
  const [detected, setDetected] = useState([])

  useEffect(() => {
    async function load() {
      const [{ data: g }, { data: d }, { data: x }] = await Promise.all([
        api.get('/api/disparities/geographic'),
        api.get('/api/disparities/demographic'),
        api.get('/api/disparities/detection')
      ])
      setGeo(g.data || [])
      setDemo(d.data || [])
      setDetected(x.disparities || [])
    }
    load().catch(() => {})
  }, [])

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Health Disparities</h1>
        <p className="mt-2 text-sm text-white/70">Geographic heatmaps, demographic breakdowns, and recommendations.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="grid gap-4">
          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">Geographic disparity heatmap (demo)</div>
                <div className="text-xs text-white/60">Higher intensity = higher disparity index</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-6 gap-2">
              {geo.map((g) => (
                <div
                  key={g.region}
                  className="rounded-md p-3 ring-1 ring-white/10"
                  style={{
                    background: `rgba(255,107,107,${0.10 + Math.min(0.8, g.index) * 0.55})`
                  }}
                  aria-label={`Region ${g.region} disparity ${g.index}`}
                >
                  <div className="text-xs font-semibold text-white">{g.region}</div>
                  <div className="mt-1 text-xs text-white/80">{Math.round(g.index * 100)}%</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">Demographic breakdown</div>
            <div className="mt-4 h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={demo}>
                  <XAxis dataKey="group" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                  <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(26,26,46,0.9)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: '#fff'
                    }}
                  />
                  <Bar dataKey="index" fill="#00D4FF" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <aside className="grid gap-4">
          <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
            <div className="text-sm font-semibold text-white">Detected disparities</div>
            <div className="mt-3 grid gap-3">
              {detected.map((x) => (
                <div key={x._id} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="text-sm font-semibold text-white">{x.title}</div>
                    <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-semibold text-accent">
                      {x.severity}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-white/70">{x.summary}</div>
                  {x.recommendation ? <div className="mt-2 text-sm text-secondary">{x.recommendation}</div> : null}
                </div>
              ))}
              {!detected.length ? <div className="text-sm text-white/70">No disparities detected.</div> : null}
            </div>
          </div>
        </aside>
      </div>
    </Page>
  )
}

