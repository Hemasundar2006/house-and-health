import React, { useEffect, useMemo, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { MetricGauge } from '../components/Dashboard/MetricGauge.jsx'
import { api } from '../services/api.js'

export function Dashboard() {
  const { user } = useAuth()
  const [patient, setPatient] = useState(null)
  const [vitals, setVitals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (!user?._id) return
      setLoading(true)
      try {
        const { data: p } = await api.get(`/api/patients/${user._id}`)
        const { data: v } = await api.get(`/api/patients/${user._id}/vitals`)
        setPatient(p.patient)
        setVitals(v.vitals || [])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user?._id])

  const latest = useMemo(() => vitals?.[0], [vitals])

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Dashboard</h1>
        <p className="mt-2 text-sm text-white/70">Patient-first unified health dashboard.</p>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <section className="grid gap-4">
            <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold text-secondary">Patient Profile</div>
                  <div className="mt-1 text-xl font-semibold text-white">{user?.name}</div>
                  <div className="mt-1 text-sm text-white/70">{user?.email}</div>
                </div>
                <div className="rounded-card bg-white/5 px-4 py-3 ring-1 ring-white/10">
                  <div className="text-xs font-semibold text-white/60">Next appointment</div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {patient?.nextAppointment ? new Date(patient.nextAppointment).toLocaleString() : 'Not scheduled'}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <MetricGauge
                label="Heart Rate"
                value={latest?.heartRate ?? 0}
                unit="bpm"
                percent={Math.min(100, ((latest?.heartRate ?? 0) / 160) * 100)}
              />
              <MetricGauge
                label="SpO₂"
                value={latest?.spO2 ?? 0}
                unit="%"
                percent={latest?.spO2 ?? 0}
                tone={latest?.spO2 >= 95 ? 'success' : 'accent'}
              />
              <MetricGauge
                label="Temperature"
                value={latest?.temperature ?? 0}
                unit="°C"
                percent={Math.min(100, ((latest?.temperature ?? 0) / 42) * 100)}
                tone={latest?.temperature >= 38 ? 'accent' : 'secondary'}
              />
              <MetricGauge
                label="Blood Pressure (Systolic)"
                value={latest?.bloodPressure?.systolic ?? 0}
                unit="mmHg"
                percent={Math.min(100, ((latest?.bloodPressure?.systolic ?? 0) / 180) * 100)}
                tone={latest?.bloodPressure?.systolic >= 140 ? 'accent' : 'secondary'}
              />
              <MetricGauge
                label="BMI"
                value={latest?.bmi ?? 0}
                unit=""
                percent={Math.min(100, ((latest?.bmi ?? 0) / 40) * 100)}
                tone={latest?.bmi >= 30 ? 'accent' : 'secondary'}
              />
              <MetricGauge
                label="Weight"
                value={latest?.weight ?? 0}
                unit="kg"
                percent={Math.min(100, ((latest?.weight ?? 0) / 130) * 100)}
              />
            </div>

            <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-white">Medical history</div>
              <div className="mt-3 grid gap-3">
                {(patient?.medicalHistory || []).slice(0, 5).map((h, idx) => (
                  <div key={idx} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="text-sm font-semibold text-white">{h.condition}</div>
                      <div className="text-xs text-white/60">{new Date(h.diagnosedDate).toLocaleDateString()}</div>
                    </div>
                    {h.notes ? <div className="mt-1 text-sm text-white/70">{h.notes}</div> : null}
                  </div>
                ))}
                {!patient?.medicalHistory?.length ? (
                  <div className="text-sm text-white/70">No history found in demo profile.</div>
                ) : null}
              </div>
            </div>
          </section>

          <aside className="grid gap-4">
            <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
              <div className="text-sm font-semibold text-white">Quick stats</div>
              <div className="mt-3 grid gap-2 text-sm text-white/75">
                <div>
                  <span className="text-white/60">Age:</span> {patient?.age ?? '—'}
                </div>
                <div>
                  <span className="text-white/60">Gender:</span> {patient?.gender ?? '—'}
                </div>
                <div>
                  <span className="text-white/60">Blood type:</span> {patient?.bloodType ?? '—'}
                </div>
                <div>
                  <span className="text-white/60">Chronic conditions:</span>{' '}
                  {(patient?.chronicConditions || []).join(', ') || '—'}
                </div>
              </div>
            </div>

            <div className="rounded-card bg-accent/15 p-5 ring-1 ring-accent/25">
              <div className="text-sm font-semibold text-accent">Alerts</div>
              <p className="mt-2 text-sm text-white/80">
                This demo surfaces outbreak/critical alerts from the surveillance service (API: `/api/surveillance/*`).
              </p>
            </div>
          </aside>
        </div>
      )}
    </Page>
  )
}

function DashboardSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        <Skeleton className="h-28" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-60" />
      </div>
      <div className="space-y-4">
        <Skeleton className="h-44" />
        <Skeleton className="h-36" />
      </div>
    </div>
  )
}

function Skeleton({ className }) {
  return (
    <div
      className={[
        'rounded-card bg-white/5 ring-1 ring-white/10',
        'relative overflow-hidden',
        'before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)] before:animate-[shimmer_1.2s_infinite]',
        className
      ].join(' ')}
    />
  )
}

