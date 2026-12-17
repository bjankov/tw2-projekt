import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import type { RequestError } from '../types/api'
import type { DeviceInput } from '../types/device'
import type { DeviceFormValues } from '../logic/deviceForm'
import { toDeviceInput } from '../logic/deviceForm'
import { validateDevice } from '../logic/deviceValidation'
import { visibleFieldErrors } from '../logic/formErrors'
import { hasErrors } from '../logic/validation'
import { DEVICE_TYPE_OPTIONS } from '../constants/devices'
import TextField from './TextField'
import SelectField from './SelectField'
import ErrorAlert from './ErrorAlert'

interface Option {
  value: string
  label: string
}

interface DeviceFormProps {
  initialValues: DeviceFormValues
  clientOptions: readonly Option[]
  saving: boolean
  error: RequestError | null
  submitLabel: string
  cancelTo: string
  onSubmit: (input: DeviceInput) => void
}

const DeviceForm = ({ initialValues, clientOptions, saving, error, submitLabel, cancelTo, onSubmit }: DeviceFormProps) => {
  const [values, setValues] = useState(initialValues)
  const [submittedValues, setSubmittedValues] = useState<DeviceFormValues | null>(null)

  const clientErrors = validateDevice(values)
  const errors = visibleFieldErrors(clientErrors, error?.fields ?? {}, submittedValues, values)

  const change = (name: string, value: string) =>
    setValues((current) => ({ ...current, [name]: name === 'serialNumber' ? value.toUpperCase() : value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (saving) return
    setSubmittedValues(values)
    if (!hasErrors(clientErrors)) onSubmit(toDeviceInput(values))
  }

  return (
    <form noValidate onSubmit={handleSubmit}>
      {error && <ErrorAlert error={error} />}
      <div className="row">
        <div className="col-12 col-md-6 mb-3">
          <SelectField
            label="Klijent"
            value={values.clientId}
            options={clientOptions}
            emptyLabel="Odaberite klijenta"
            required
            error={errors.clientId}
            onChange={(value) => change('clientId', value)}
          />
        </div>
        <div className="col-12 col-md-6 mb-3">
          <SelectField
            label="Vrsta uređaja"
            value={values.type}
            options={DEVICE_TYPE_OPTIONS}
            emptyLabel="Odaberite vrstu"
            required
            error={errors.type}
            onChange={(value) => change('type', value)}
          />
        </div>
        <div className="col-12 col-md-6">
          <TextField label="Proizvođač" name="brand" value={values.brand} required error={errors.brand} onChange={change} />
        </div>
        <div className="col-12 col-md-6">
          <TextField label="Model" name="model" value={values.model} required error={errors.model} onChange={change} />
        </div>
        <div className="col-12 col-md-6">
          <TextField
            label="Serijski broj"
            name="serialNumber"
            value={values.serialNumber}
            required
            autoComplete="off"
            error={errors.serialNumber}
            onChange={change}
          />
        </div>
      </div>
      <div className="d-flex flex-wrap gap-2">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
          {saving ? 'Spremanje…' : submitLabel}
        </button>
        <Link to={cancelTo} className="btn btn-outline-secondary">
          Odustani
        </Link>
      </div>
    </form>
  )
}

export default DeviceForm
