import { FiMail } from 'react-icons/fi'

export default function InfoBox({ email, action }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-field px-field py-field text-label">
      <span className="flex items-center gap-tight text-text">
        <FiMail className="text-accent" />
        {email}
      </span>
      {action}
    </div>
  )
}