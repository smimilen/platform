import React from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './store'
import { Toast } from './components/Layout'
import Landing from './pages/Landing'
import { Login, Register } from './pages/Login'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Learning from './pages/Learning'
import Incubator from './pages/Incubator'
import Accelerator from './pages/Accelerator'
import Tenders from './pages/Tenders'
import Network from './pages/Network'

function PrivateRoute({ children }) {
  const { user } = useStore()
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <HashRouter>
      <Toast />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/onboarding" element={<PrivateRoute><Onboarding /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/learning" element={<PrivateRoute><Learning /></PrivateRoute>} />
        <Route path="/incubator" element={<PrivateRoute><Incubator /></PrivateRoute>} />
        <Route path="/accelerator" element={<PrivateRoute><Accelerator /></PrivateRoute>} />
        <Route path="/tenders" element={<PrivateRoute><Tenders /></PrivateRoute>} />
        <Route path="/network" element={<PrivateRoute><Network /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}
