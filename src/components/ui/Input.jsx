export default function Input({ label, icon: Icon, rightElement, labelAction, ...props }) {
  return (
    <div className="flex flex-col gap-tight">
      <div className="flex items-center justify-between">
        <label htmlFor={props.name} className="text-label font-medium uppercase text-text-muted">
          {label}
        </label>
        {labelAction && <span className="text-label">{labelAction}</span>}
      </div>

      <div className="flex items-center gap-tight rounded-lg border border-border bg-field px-field focus-within:border-accent">
        {Icon && <Icon className="text-text-muted" />}
        <input
          id={props.name}
          className="w-full bg-transparent py-field text-small text-text placeholder:text-text-muted focus:outline-none"
          {...props}
        />
        {rightElement}
      </div>
    </div>
  )
}