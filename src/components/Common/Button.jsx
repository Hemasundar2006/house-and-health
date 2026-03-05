import React from 'react'
import clsx from 'clsx'

export function Button({ className, variant = 'primary', type = 'button', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-smBtn px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/70 disabled:opacity-60 disabled:cursor-not-allowed'

  const styles = {
    primary:
      'bg-primary text-white shadow-glow hover:bg-primary/90 active:bg-primary/85 ring-1 ring-white/10',
    ghost: 'bg-transparent text-white/85 ring-1 ring-white/10 hover:bg-white/10'
  }

  return <button type={type} className={clsx(base, styles[variant], className)} {...props} />
}

