import { lazy } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

const Landing = lazy(() => import('../pages/Landing/Landing'))
const Login = lazy(() => import('../pages/Login/Login'))
const Signup = lazy(() => import('../pages/Signup/Signup'))
const Profile = lazy(() => import('../pages/Profile/Profile'))

function AppRoutes() {
  const location = useLocation()

  return (
    <Routes location={location}>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
