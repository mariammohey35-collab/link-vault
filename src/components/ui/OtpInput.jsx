import { useRef } from 'react'

export default function OtpInput({ value, onChange, error }) {
  const refs = useRef([])

  const handleChange = (e, index) => {
    const digit = e.target.value.replace(/\D/g, '').slice(-1)
    const next = [...value]
    next[index] = digit
    onChange(next)

    if (digit && index < value.length - 1) {
      refs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1].focus()
    }
  }

  return (
    <div className="flex flex-col gap-tight">
      <label className="text-label font-medium uppercase text-text-muted">
        {value.length}-digit security code
      </label>
      <div className="flex gap-tight">
        {value.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              refs.current[index] = el
            }}
            value={digit}
            maxLength={1}
            inputMode="numeric"
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`aspect-square w-full rounded-lg border bg-field text-center text-small text-text focus:outline-none ${
              error ? 'border-danger' : 'border-border focus:border-accent'
            }`}
          />
        ))}
      </div>
      {error && <p className="text-label text-danger">{error}</p>}
    </div>
  )
}