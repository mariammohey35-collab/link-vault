export default function Button({ children, icon: Icon, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className="flex w-full items-center justify-center gap-tight rounded-lg bg-primary py-field text-small font-semibold text-on-primary transition-colors hover:bg-primary-hover"
      {...props}
    >
      {Icon && <Icon />}
      {children}
    </button>
  )
}