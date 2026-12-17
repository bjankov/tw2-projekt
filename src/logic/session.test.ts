import { describe, expect, it } from 'vitest'
import { restoreSession, tokenExpiry } from './session'

const NOW = Date.UTC(2026, 11, 16, 12, 0, 0)

const base64Url = (text: string): string =>
  btoa(String.fromCharCode(...new TextEncoder().encode(text)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')

const tokenWith = (payload: object): string => `header.${base64Url(JSON.stringify(payload))}.signature`

const user = { id: 3, name: 'Ispitni korisnik', email: 'test@servis.hr', role: 'user' }
const stored = (expSeconds: number) => JSON.stringify({ token: tokenWith({ exp: expSeconds }), user })

describe('tokenExpiry', () => {
  it('reads exp from the payload in milliseconds', () => {
    expect(tokenExpiry(tokenWith({ sub: 3, exp: 1_800_000_000 }))).toBe(1_800_000_000_000)
  })

  it('handles names with Croatian letters in the payload', () => {
    expect(tokenExpiry(tokenWith({ name: 'Goran Pavić', exp: 10 }))).toBe(10_000)
  })

  it('is null for malformed tokens', () => {
    expect(tokenExpiry('not-a-token')).toBeNull()
    expect(tokenExpiry('a.%%%.c')).toBeNull()
    expect(tokenExpiry(tokenWith({ sub: 3 }))).toBeNull()
  })
})

describe('restoreSession', () => {
  it('restores a session whose token is still valid', () => {
    const session = restoreSession(stored(NOW / 1000 + 60), NOW)
    expect(session?.user.name).toBe('Ispitni korisnik')
  })

  it('drops a session whose token has expired', () => {
    expect(restoreSession(stored(NOW / 1000 - 1), NOW)).toBeNull()
  })

  it('drops missing, broken or foreign data', () => {
    expect(restoreSession(null, NOW)).toBeNull()
    expect(restoreSession('{broken', NOW)).toBeNull()
    expect(restoreSession(JSON.stringify({ token: 42 }), NOW)).toBeNull()
  })
})
