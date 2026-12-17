import type { LoginRequest, Session } from '../types/auth'
import { request } from './http'

export const authService = {
  login: (credentials: LoginRequest) =>
    request<Session>('/login', { method: 'POST', body: credentials }),
}
