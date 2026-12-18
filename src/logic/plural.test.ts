import { describe, expect, it } from 'vitest'
import { countLabel, pluralForm } from './plural'

const ORDERS = ['radni nalog', 'radna naloga', 'radnih naloga'] as const

describe('pluralForm', () => {
  it('uses the singular for 1, 21, 101', () => {
    expect([1, 21, 101].map((n) => pluralForm(n, ORDERS))).toEqual(Array(3).fill('radni nalog'))
  })

  it('uses the paucal for 2–4 and 22–24', () => {
    expect([2, 3, 4, 22, 24].map((n) => pluralForm(n, ORDERS))).toEqual(Array(5).fill('radna naloga'))
  })

  it('uses the plural for 0, 5–20 and the teens', () => {
    expect([0, 5, 11, 12, 14, 20, 111, 112].map((n) => pluralForm(n, ORDERS))).toEqual(
      Array(8).fill('radnih naloga'),
    )
  })
})

describe('countLabel', () => {
  it('puts the number in front of the right form', () => {
    expect(countLabel(3, ORDERS)).toBe('3 radna naloga')
  })
})
