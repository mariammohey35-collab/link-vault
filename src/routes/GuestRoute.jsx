import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function GuestRoute() {
  const token = useAuthStore((s) => s.accessToken)
  return token ? <Navigate to="/home" replace /> : <Outlet />
}