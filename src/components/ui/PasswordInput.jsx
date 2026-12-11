import { useState } from 'react'
import { FiEye, FiEyeOff, FiLock } from 'react-icons/fi'
import Input from './Input'

export default function PasswordInput(props) {
  const [show, setShow] = useState(false)

  return (
    <Input
      icon={FiLock}
      type={show ? 'text' : 'password'}
      rightElement={
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="text-text-muted hover:text-text"
        >
          {show ? <FiEyeOff /> : <FiEye />}
        </button>
      }
      {...props}
    />
  )
}