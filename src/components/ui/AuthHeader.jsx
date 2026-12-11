export default function AuthHeader({ badgeIcon: BadgeIcon, badge, title, description }) {
  return (
    <div className="flex flex-col items-center gap-tight text-center">
      <span className="flex items-center gap-tight rounded-full border border-border bg-surface px-field py-tiny text-label text-accent">
        <BadgeIcon />
        {badge}
      </span>
      <h1 className="text-heading font-bold text-text">{title}</h1>
      <p className="text-small text-text-muted">{description}</p>
    </div>
  )
}