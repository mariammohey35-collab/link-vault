import { Link } from 'react-router-dom'

export default function AuthFooter({ text, linkText, to }) {
  return (
    <p className="text-center text-label text-text-muted">
      {text}{' '}
      <Link to={to} className="font-semibold text-text hover:underline">
        {linkText}
      </Link>
    </p>
  )
}