import { useState } from 'react'
import type { FormEvent } from 'react'
import { Navigate, useLocation } from 'react-router'
import type { LoginRequest } from '../types/auth'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { login, selectLoginRequest, selectSession, selectSessionExpired } from '../store/authSlice'
import { validateLogin } from '../logic/loginValidation'
import { hasErrors } from '../logic/validation'
import { redirectTarget } from '../logic/redirect'
import TextField from '../components/TextField'
import ErrorAlert from '../components/ErrorAlert'

const EMPTY: LoginRequest = { email: '', password: '' }

const LoginPage = () => {
  const dispatch = useAppDispatch()
  const location = useLocation()
  const session = useAppSelector(selectSession)
  const expired = useAppSelector(selectSessionExpired)
  const { status, error } = useAppSelector(selectLoginRequest)
  const [values, setValues] = useState(EMPTY)
  const [submitted, setSubmitted] = useState(false)

  if (session) return <Navigate to={redirectTarget(location.state)} replace />

  const errors = validateLogin(values)
  const visibleErrors = submitted ? errors : {}
  const submitting = status === 'loading'

  const handleChange = (name: string, value: string) =>
    setValues((current) => ({ ...current, [name]: value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    if (hasErrors(errors) || submitting) return
    dispatch(login({ ...values, email: values.email.trim() }))
  }

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-sm-9 col-md-6 col-lg-5">
        <h1 className="h3 mb-3">Prijava</h1>
        {expired && (
          <div className="alert alert-info" role="status">
            Prijava je istekla. Prijavite se ponovno.
          </div>
        )}
        {status === 'failed' && error && <ErrorAlert error={error} />}
        <form noValidate onSubmit={handleSubmit}>
          <TextField
            label="E-pošta"
            name="email"
            type="email"
            autoComplete="username"
            required
            value={values.email}
            error={visibleErrors.email}
            onChange={handleChange}
          />
          <TextField
            label="Lozinka"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={values.password}
            error={visibleErrors.password}
            onChange={handleChange}
          />
          <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
            {submitting && <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />}
            {submitting ? 'Prijava u tijeku…' : 'Prijavi se'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
