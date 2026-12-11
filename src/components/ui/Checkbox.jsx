export default function Checkbox({ children, ...props }) {
  return (
    <label className="flex items-center gap-tight text-label text-text-muted">
      <input type="checkbox" className="accent-primary" {...props} />
      {children}
    </label>
  )
}