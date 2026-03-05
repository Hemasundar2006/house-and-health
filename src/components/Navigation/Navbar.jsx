import React, { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, Shield, Stethoscope, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext.jsx'
import { Button } from '../Common/Button.jsx'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/chatbot', label: 'Chatbot' },
  { to: '/house-prediction', label: 'House Prediction' },
  { to: '/surveillance', label: 'Surveillance' },
  { to: '/disparities', label: 'Disparities' },
  { to: '/analytics', label: 'Analytics' }
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  const authLinks = useMemo(() => {
    if (!isAuthenticated) return null
    return [
      { to: '/dashboard', label: 'Dashboard' },
      { to: '/records', label: 'Records' },
      { to: '/providers', label: 'Providers' },
      ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : [])
    ]
  }, [isAuthenticated, user?.role])

  async function onLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-dark/50 backdrop-blur supports-backdrop-filter:bg-dark/35">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 ring-1 ring-primary/30">
              <Stethoscope className="h-5 w-5 text-secondary" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">Prani Mitra</div>
              <div className="text-xs text-white/60">Public Health System</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navItems.map((i) => (
              <NavItem key={i.to} to={i.to} label={i.label} />
            ))}
            {authLinks?.map((i) => (
              <NavItem key={i.to} to={i.to} label={i.label} />
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            {!isAuthenticated ? (
              <>
                <Link to="/auth/login">
                  <Button variant="ghost">Login</Button>
                </Link>
                <Link to="/auth/signup">
                  <Button>Sign up</Button>
                </Link>
              </>
            ) : (
              <>
                <div className="hidden items-center gap-2 lg:flex">
                  <Shield className="h-4 w-4 text-secondary" aria-hidden="true" />
                  <span className="text-sm text-white/80">{user?.name}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/70">
                    {user?.role}
                  </span>
                </div>
                <Button variant="ghost" onClick={onLogout}>
                  Logout
                </Button>
              </>
            )}
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-white/80 ring-1 ring-white/10 hover:bg-white/10 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={open ? 'open' : 'closed'}
        variants={{
          open: { height: 'auto', opacity: 1 },
          closed: { height: 0, opacity: 0 }
        }}
        className="overflow-hidden bg-dark/80 backdrop-blur md:hidden"
      >
        <div className="mx-auto max-w-7xl px-4 pb-4 pt-2 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1">
            {[...navItems, ...(authLinks || [])].map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  [
                    'rounded-md px-3 py-2 text-sm',
                    isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/10'
                  ].join(' ')
                }
              >
                {i.label}
              </NavLink>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            {!isAuthenticated ? (
              <>
                <Link to="/auth/login" onClick={() => setOpen(false)}>
                  <Button variant="ghost" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link to="/auth/signup" onClick={() => setOpen(false)}>
                  <Button className="w-full">Sign up</Button>
                </Link>
              </>
            ) : (
              <Button variant="ghost" className="w-full" onClick={onLogout}>
                Logout
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </header>
  )
}

function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          'rounded-md px-3 py-2 text-sm transition',
          isActive ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/10 hover:text-white'
        ].join(' ')
      }
    >
      {label}
    </NavLink>
  )
}

