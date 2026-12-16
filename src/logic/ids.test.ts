import { describe, expect, it } from 'vitest'
import { parseId } from './ids'

describe('parseId', () => {
  it('accepts positive integers', () => {
    expect(parseId('36')).toBe(36)
  })

  it('rejects anything else', () => {
    expect(parseId(undefined)).toBeNull()
    expect(parseId('')).toBeNull()
    expect(parseId('abc')).toBeNull()
    expect(parseId('0')).toBeNull()
    expect(parseId('1.5')).toBeNull()
    expect(parseId('-3')).toBeNull()
  })
})
