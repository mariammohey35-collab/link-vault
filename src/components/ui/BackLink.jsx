import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'

export default function BackLink({ to, children }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-center gap-tight text-label text-text-muted hover:text-text"
    >
      <FiArrowLeft />
      {children}
    </Link>
  )
}