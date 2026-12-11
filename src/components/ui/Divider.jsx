export default function Divider({ text }) {
  return (
    <div className="flex items-center gap-field">
      <span className="h-px flex-1 bg-border" />
      <span className="text-label uppercase text-text-muted">{text}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}