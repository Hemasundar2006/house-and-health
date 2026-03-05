import React, { useEffect, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { api } from '../services/api.js'

export function Records() {
  const { user } = useAuth()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (!user?._id) return
      setLoading(true)
      try {
        const { data } = await api.get(`/api/patients/${user._id}/records`)
        setRecords(data.records || [])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user?._id])

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">Patient Records</h1>
        <p className="mt-2 text-sm text-white/70">Secure medical history and lab results.</p>
      </div>

      <div className="rounded-card bg-white/5 p-5 ring-1 ring-white/10">
        {loading ? (
          <div className="text-sm text-white/70">Loading…</div>
        ) : (
          <div className="grid gap-3">
            {records.map((r) => (
              <div key={r._id} className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div className="text-sm font-semibold text-white">{r.title}</div>
                  <div className="text-xs text-white/60">{new Date(r.date).toLocaleString()}</div>
                </div>
                <div className="mt-2 text-sm text-white/75">{r.summary}</div>
                {r.results?.length ? (
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {r.results.map((x, idx) => (
                      <div key={idx} className="rounded-md bg-white/5 px-3 py-2 ring-1 ring-white/10">
                        <div className="text-xs font-semibold text-white/60">{x.name}</div>
                        <div className="text-sm font-semibold text-white">
                          {x.value} <span className="text-white/60">{x.unit}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {!records.length ? <div className="text-sm text-white/70">No records found in demo profile.</div> : null}
          </div>
        )}
      </div>
    </Page>
  )
}

