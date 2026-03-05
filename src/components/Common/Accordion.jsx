import React, { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import clsx from 'clsx'

export function Accordion({ items }) {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="divide-y divide-white/10 overflow-hidden rounded-card bg-white/5 ring-1 ring-white/10">
      {items.map((it, idx) => {
        const isOpen = idx === openIndex
        const btnId = `${baseId}-btn-${idx}`
        const panelId = `${baseId}-panel-${idx}`
        return (
          <div key={it.q}>
            <button
              id={btnId}
              type="button"
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-white hover:bg-white/5"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((cur) => (cur === idx ? -1 : idx))}
            >
              <span>{it.q}</span>
              <ChevronDown className={clsx('h-4 w-4 transition', isOpen && 'rotate-180')} aria-hidden="true" />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={clsx('px-4 pb-4 text-sm text-white/75', !isOpen && 'hidden')}
            >
              {it.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}

