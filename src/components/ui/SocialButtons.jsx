import { FcGoogle } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'

const providers = [
  { name: 'Google', icon: FcGoogle },
  { name: 'GitHub', icon: FaGithub },
]

export default function SocialButtons() {
  return (
    <div className="flex gap-field">
      {providers.map(({ name, icon: Icon }) => (
        <button
          key={name}
          type="button"
          className="flex flex-1 items-center justify-center gap-tight rounded-lg border border-border bg-field py-field text-label text-text hover:bg-border"
        >
          <Icon />
          {name}
        </button>
      ))}
    </div>
  )
}