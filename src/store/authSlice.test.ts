import { describe, expect, it } from 'vitest'
import reducer, { login, logout, sessionExpired } from './authSlice'

const session = { token: 't', user: { id: 3, name: 'Ispitni korisnik', email: 'test@servis.hr', role: 'user' as const } }
const loggedOut = { session: null, expired: false, login: { status: 'idle' as const, error: null } }
const loggedIn = { ...loggedOut, session }

describe('authSlice', () => {
  it('stores the session after a successful login', () => {
    const state = reducer(loggedOut, login.fulfilled(session, 'r1', { email: 'test@servis.hr', password: 'x' }))
    expect(state.session).toBe(session)
    expect(state.login.status).toBe('succeeded')
  })

  it('keeps the user logged out after a failed login', () => {
    const error = { kind: 'unauthorized' as const, status: 401, message: 'Neispravna lozinka.', fields: {} }
    const state = reducer(loggedOut, login.rejected(null, 'r1', { email: 'a@b.hr', password: 'x' }, error))
    expect(state.session).toBeNull()
    expect(state.login).toEqual({ status: 'failed', error })
  })

  it('forgets the session on logout', () => {
    expect(reducer(loggedIn, logout())).toMatchObject({ session: null, expired: false })
  })

  it('marks the session as expired', () => {
    expect(reducer(loggedIn, sessionExpired())).toMatchObject({ session: null, expired: true })
  })

  it('does not change the previous state', () => {
    reducer(loggedIn, logout())
    expect(loggedIn.session).toBe(session)
  })
})
