import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

export function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, loading, user } = useAuth()
  const location = useLocation()

  if (loading) return <div className="text-white/70">Loading…</div>
  if (!isAuthenticated) return <Navigate to="/auth/login" replace state={{ from: location.pathname }} />

  if (roles?.length && !roles.includes(user?.role)) return <Navigate to="/dashboard" replace />
  return children
}

