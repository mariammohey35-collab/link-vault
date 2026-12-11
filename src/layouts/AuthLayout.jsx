import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-card py-section">
      <div className="flex w-full max-w-auth flex-col gap-card">
        <Outlet />
      </div>
    </div>
  )
}