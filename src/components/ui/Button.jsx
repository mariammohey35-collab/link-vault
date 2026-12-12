export default function Button({
  children,
  icon: Icon,
  type = 'button',
  loading = false,
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={loading || disabled}
      className="flex w-full items-center justify-center gap-tight rounded-lg bg-primary py-field text-small font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    >
      {!loading && Icon && <Icon />}
      {loading ? 'Please wait...' : children}
    </button>
  )
}