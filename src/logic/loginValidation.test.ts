import { describe, expect, it } from 'vitest'
import { validateLogin } from './loginValidation'
import { hasErrors } from './validation'

describe('validateLogin', () => {
  it('accepts a valid email and any password', () => {
    expect(validateLogin({ email: 'test@servis.hr', password: 'x' })).toEqual({})
  })

  it('requires both fields', () => {
    expect(validateLogin({ email: '  ', password: '' })).toEqual({
      email: 'Unesite adresu e-pošte.',
      password: 'Unesite lozinku.',
    })
  })

  it('reports only the first problem with the email', () => {
    expect(validateLogin({ email: 'test@servis', password: 'x' })).toEqual({
      email: 'Unesite ispravnu adresu e-pošte.',
    })
  })

  it('works with hasErrors', () => {
    expect(hasErrors(validateLogin({ email: '', password: '' }))).toBe(true)
    expect(hasErrors(validateLogin({ email: 'a@b.hr', password: 'x' }))).toBe(false)
  })
})
