import type { LoginRequest } from '../types/auth'
import type { FieldErrors } from './validation'
import { collectErrors, EMAIL_PATTERN, firstError, matches, required } from './validation'

export const validateLogin = ({ email, password }: LoginRequest): FieldErrors<LoginRequest> =>
  collectErrors<LoginRequest>([
    [
      'email',
      firstError(
        () => required(email, 'Unesite adresu e-pošte.'),
        () => matches(email, EMAIL_PATTERN, 'Unesite ispravnu adresu e-pošte.'),
      ),
    ],
    ['password', required(password, 'Unesite lozinku.')],
  ])
