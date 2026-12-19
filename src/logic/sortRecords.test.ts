import { describe, expect, it } from 'vitest'
import { compareValues, sortRecords } from './sortRecords'

interface Row {
  id: number
  name: string
}

const rows: readonly Row[] = [
  { id: 3, name: 'Čedo' },
  { id: 1, name: 'zora' },
  { id: 2, name: 'Ante' },
]

describe('compareValues', () => {
  it('orders Croatian letters correctly and ignores case', () => {
    expect(['Dora', 'Čedo', 'Cvita', 'ante'].sort(compareValues)).toEqual(['ante', 'Cvita', 'Čedo', 'Dora'])
  })

  it('compares numbers by value and digits inside text naturally', () => {
    expect(compareValues(10, 9)).toBeGreaterThan(0)
    expect(compareValues('RN-2', 'RN-10')).toBeLessThan(0)
  })
})

describe('sortRecords', () => {
  it('sorts by an allowed field in both directions', () => {
    expect(sortRecords(rows, { sortBy: 'name', sortDir: 'asc' }, ['id', 'name']).map((r) => r.id)).toEqual([2, 3, 1])
    expect(sortRecords(rows, { sortBy: 'id', sortDir: 'desc' }, ['id', 'name']).map((r) => r.id)).toEqual([3, 2, 1])
  })

  it('keeps the original order for no sort or an unknown field', () => {
    expect(sortRecords(rows, { sortBy: null, sortDir: 'asc' }, ['id'])).toEqual(rows)
    expect(sortRecords(rows, { sortBy: 'secret', sortDir: 'asc' }, ['id'])).toEqual(rows)
  })

  it('returns a new array and leaves the input untouched', () => {
    const before = [...rows]
    const sorted = sortRecords(rows, { sortBy: 'name', sortDir: 'asc' }, ['name'])
    expect(sorted).not.toBe(rows)
    expect(rows).toEqual(before)
  })
})
