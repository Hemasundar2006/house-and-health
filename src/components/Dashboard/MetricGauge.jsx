import React from 'react'
import clsx from 'clsx'

export function MetricGauge({ label, value, unit, percent, tone = 'secondary' }) {
  return (
    <div className="rounded-card bg-white/5 p-4 ring-1 ring-white/10">
      <div className="flex items-baseline justify-between gap-3">
        <div className="text-sm font-semibold text-white">{label}</div>
        <div className="text-sm text-white/80">
          <span className="font-semibold text-white">{value}</span> <span className="text-white/60">{unit}</span>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className={clsx('h-full rounded-full', tone === 'accent' ? 'bg-accent' : tone === 'success' ? 'bg-success' : 'bg-secondary')}
          style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
          role="progressbar"
          aria-label={`${label} progress`}
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}

