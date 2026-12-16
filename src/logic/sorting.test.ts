import { describe, expect, it } from 'vitest'
import { fromSortParam, nextSort, toSortParam } from './sorting'

const FIELDS = ['brand', 'model']

describe('toSortParam', () => {
  it('is empty when nothing is sorted', () => {
    expect(toSortParam({ sortBy: null, sortDir: 'desc' })).toBe('')
  })

  it('prefixes descending fields with -', () => {
    expect(toSortParam({ sortBy: 'brand', sortDir: 'asc' })).toBe('brand')
    expect(toSortParam({ sortBy: 'brand', sortDir: 'desc' })).toBe('-brand')
  })
})

describe('fromSortParam', () => {
  it('reads field and direction', () => {
    expect(fromSortParam('-model', FIELDS)).toEqual({ sortBy: 'model', sortDir: 'desc' })
    expect(fromSortParam('brand', FIELDS)).toEqual({ sortBy: 'brand', sortDir: 'asc' })
  })

  it('ignores fields that are not sortable', () => {
    expect(fromSortParam('-password', FIELDS)).toEqual({ sortBy: null, sortDir: 'asc' })
    expect(fromSortParam('', FIELDS)).toEqual({ sortBy: null, sortDir: 'asc' })
  })
})

describe('nextSort', () => {
  it('starts ascending on a new field', () => {
    expect(nextSort({ sortBy: 'brand', sortDir: 'desc' }, 'model')).toEqual({
      sortBy: 'model',
      sortDir: 'asc',
    })
  })

  it('toggles direction on the same field', () => {
    const asc = nextSort({ sortBy: null, sortDir: 'asc' }, 'brand')
    const desc = nextSort(asc, 'brand')
    expect(desc).toEqual({ sortBy: 'brand', sortDir: 'desc' })
    expect(nextSort(desc, 'brand')).toEqual(asc)
  })
})
