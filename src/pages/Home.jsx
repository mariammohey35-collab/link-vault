import { useNavigate } from 'react-router-dom'
import { FiLogOut } from 'react-icons/fi'
import { Button } from '../components/ui'
import { useAuthStore } from '../store/authStore'

export default function Home() {
  const navigate = useNavigate()
  const logout = useAuthStore((s) => s.logout)

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-card bg-background px-card">
      <h1 className="text-heading font-bold text-text">Welcome to LinkVault</h1>
      <p className="text-small text-text-muted">You are logged in.</p>
      <div className="w-full max-w-auth">
        <Button icon={FiLogOut} onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </div>
  )
}