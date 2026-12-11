import { useRef } from 'react'

export default function OtpInput({ value, onChange }) {
  const refs = useRef([])

  const handleChange = (e, index) => {
    const digit = e.target.value.slice(-1)
    const next = [...value]
    next[index] = digit
    onChange(next)

    // move to the next box after typing
    if (digit && index < value.length - 1) {
      refs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (e, index) => {
    // go back on backspace if the box is empty
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      refs.current[index - 1].focus()
    }
  }

  return (
    <div className="flex flex-col gap-tight">
      <label className="text-label font-medium uppercase text-text-muted">
        6-digit security code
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
            className="aspect-square w-full rounded-lg border border-border bg-field text-center text-small text-text focus:border-accent focus:outline-none"
          />
        ))}
      </div>
    </div>
  )
}