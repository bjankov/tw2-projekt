import { useId } from 'react'
import type { HTMLInputTypeAttribute } from 'react'

interface TextFieldProps {
  label: string
  name: string
  value: string
  onChange: (name: string, value: string) => void
  error?: string | null
  type?: HTMLInputTypeAttribute
  autoComplete?: string
  required?: boolean
}

const TextField = ({ label, name, value, onChange, error, type = 'text', autoComplete, required }: TextFieldProps) => {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        className={`form-control${error ? ' is-invalid' : ''}`}
        value={value}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(name, event.target.value)}
      />
      {error && (
        <div id={errorId} className="invalid-feedback">
          {error}
        </div>
      )}
    </div>
  )
}

export default TextField
