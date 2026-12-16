import { describe, expect, it } from 'vitest'
import { formatDate, formatPrice } from './format'

describe('formatDate', () => {
  it('writes ISO dates the Croatian way', () => {
    expect(formatDate('2026-05-04')).toBe('4. 5. 2026.')
  })

  it('shows a dash for a missing date', () => {
    expect(formatDate(null)).toBe('—')
    expect(formatDate(undefined)).toBe('—')
  })
})

describe('formatPrice', () => {
  it('formats euros with a decimal comma', () => {
    expect(formatPrice(70)).toMatch(/^70,00\s€$/)
  })
})
