import { describe, expect, it } from 'vitest'
import { redirectTarget } from './redirect'

describe('redirectTarget', () => {
  it('returns to the page the user asked for, with its query', () => {
    expect(redirectTarget({ from: { pathname: '/devices/new', search: '?x=1' } })).toBe('/devices/new?x=1')
  })

  it('falls back to the device list without usable state', () => {
    expect(redirectTarget(null)).toBe('/devices')
    expect(redirectTarget({})).toBe('/devices')
    expect(redirectTarget({ from: { pathname: 5 } })).toBe('/devices')
  })

  it('never leaves the app or loops back to the login page', () => {
    expect(redirectTarget({ from: { pathname: '//evil.example' } })).toBe('/devices')
    expect(redirectTarget({ from: { pathname: 'https://evil.example' } })).toBe('/devices')
    expect(redirectTarget({ from: { pathname: '/login' } })).toBe('/devices')
  })
})
