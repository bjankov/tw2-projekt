import { useId } from 'react'

interface Option {
  value: string
  label: string
}

interface SelectFieldProps {
  label: string
  value: string
  options: readonly Option[]
  onChange: (value: string) => void
  emptyLabel?: string
  error?: string | null
  required?: boolean
  disabled?: boolean
}

const SelectField = ({ label, value, options, onChange, emptyLabel, error, required, disabled }: SelectFieldProps) => {
  const id = useId()
  const errorId = `${id}-error`
  return (
    <>
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      <select
        id={id}
        className={`form-select${error ? ' is-invalid' : ''}`}
        value={value}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      >
        {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <div id={errorId} className="invalid-feedback">
          {error}
        </div>
      )}
    </>
  )
}

export default SelectField
