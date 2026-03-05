import React from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AuthProvider } from './context/AuthContext.jsx'
import { AppLayout } from './components/Navigation/AppLayout.jsx'
import { ProtectedRoute } from './components/Common/ProtectedRoute.jsx'
import { Landing } from './pages/Landing.jsx'
import { ChatBot } from './pages/ChatBot.jsx'
import { Dashboard } from './pages/Dashboard.jsx'
import { Surveillance } from './pages/Surveillance.jsx'
import { Disparities } from './pages/Disparities.jsx'
import { Analytics } from './pages/Analytics.jsx'
import { Records } from './pages/Records.jsx'
import { Providers } from './pages/Providers.jsx'
import { HousePrediction } from './pages/HousePrediction.jsx'
import { Login } from './pages/Auth/Login.jsx'
import { Signup } from './pages/Auth/Signup.jsx'
import { ResetPassword } from './pages/Auth/ResetPassword.jsx'
import { Admin } from './pages/Admin.jsx'

export default function App() {
  const location = useLocation()

  return (
    <AuthProvider>
      <AppLayout>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
            <Route path="/chatbot" element={<ChatBot />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/records"
              element={
                <ProtectedRoute>
                  <Records />
                </ProtectedRoute>
              }
            />
            <Route
              path="/providers"
              element={
                <ProtectedRoute>
                  <Providers />
                </ProtectedRoute>
              }
            />
            <Route path="/surveillance" element={<Surveillance />} />
            <Route path="/disparities" element={<Disparities />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/house-prediction" element={<HousePrediction />} />

            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/signup" element={<Signup />} />
            <Route path="/auth/reset" element={<ResetPassword />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['admin']}>
                  <Admin />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </AppLayout>
    </AuthProvider>
  )
}

