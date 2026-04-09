import { useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import DashboardOverview from './components/DashboardOverview'
import Login from './components/Login'
import PlaceholderPage from './components/PlaceholderPage'
import Signup from './components/Signup'
import StudentsDirectory from './components/StudentsDirectory'
import TeachersDirectory from './components/TeachersDirectory'
import ClassesDirectory from './components/ClassesDirectory'

import './App.css'

const getStoredUser = () => {
  const savedUser = localStorage.getItem('eduUser')
  return savedUser ? JSON.parse(savedUser) : null
}

function LoginRoute({ onLogin }) {
  const navigate = useNavigate()

  return (
    <Login
      onLogin={(loginData) => {
        onLogin(loginData)
        navigate('/dashboard', { replace: true })
      }}
      onSwitch={() => navigate('/signup')}
    />
  )
}

function SignupRoute() {
  const navigate = useNavigate()

  return <Signup onSwitch={() => navigate('/login')} />
}

function ProtectedRoutes({ user, onLogout }) {
  return (
    <AppLayout user={user} onLogout={onLogout}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardOverview user={user} />} />
        <Route path="/students" element={<StudentsDirectory />} />
        <Route path="/teachers" element={<TeachersDirectory />} />
        <Route path="/classes" element={<ClassesDirectory />} />

        <Route
          path="/reports"
          element={
            <PlaceholderPage
              title="Reports Workspace"
              description="Attendance, academic, and staffing reports can plug in here once the reporting flows are defined."
            />
          }
        />
      </Routes>
    </AppLayout>
  )
}

function App() {
  const location = useLocation()
  const [user, setUser] = useState(() => getStoredUser())

  const handleLogin = (loginData) => {
    localStorage.setItem('eduUser', JSON.stringify(loginData))
    setUser(loginData)
  }

  const handleLogout = () => {
    localStorage.removeItem('eduUser')
    setUser(null)
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginRoute onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignupRoute />} />
        <Route path="*" element={<Navigate to="/login" replace state={{ from: location }} />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/dashboard" replace />} />
      <Route path="/signup" element={<Navigate to="/dashboard" replace />} />
      <Route path="/*" element={<ProtectedRoutes user={user} onLogout={handleLogout} />} />
    </Routes>
  )
}

export default App
