import React from 'react'
import { Navbar } from './Navbar.jsx'

export function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_600px_at_20%_-10%,rgba(0,212,255,0.25),transparent),radial-gradient(900px_500px_at_90%_10%,rgba(0,102,204,0.28),transparent),linear-gradient(180deg,#070a14,#0b1020_30%,#070a14)]">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}

