export default function Alert({ type = 'error', children }) {
  const styles =
    type === 'success'
      ? 'border-success bg-success/10 text-success'
      : 'border-danger bg-danger/10 text-danger'

  return (
    <div role="alert" className={`rounded-lg border px-field py-field text-label ${styles}`}>
      {children}
    </div>
  )
}