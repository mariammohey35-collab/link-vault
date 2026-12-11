export default function FormCard({ children, onSubmit }) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-card rounded-xl border border-border bg-surface p-card"
    >
      {children}
    </form>
  )
}