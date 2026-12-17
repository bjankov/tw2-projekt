import type { Session } from '../types/auth'
import { isRecord } from './guards'

const decodeBase64Url = (part: string): string => atob(part.replace(/-/g, '+').replace(/_/g, '/'))

export const tokenExpiry = (token: string): number | null => {
  const payload = token.split('.')[1]
  if (!payload) return null
  try {
    const { exp } = JSON.parse(decodeBase64Url(payload))
    return typeof exp === 'number' ? exp * 1000 : null
  } catch {
    return null
  }
}

const isSession = (value: unknown): value is Session =>
  isRecord(value) &&
  typeof value.token === 'string' &&
  isRecord(value.user) &&
  typeof value.user.name === 'string'

export const restoreSession = (stored: string | null, now: number): Session | null => {
  if (!stored) return null
  try {
    const session: unknown = JSON.parse(stored)
    if (!isSession(session)) return null
    const expiry = tokenExpiry(session.token)
    return expiry !== null && expiry > now ? session : null
  } catch {
    return null
  }
}
