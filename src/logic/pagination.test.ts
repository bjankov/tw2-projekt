import { describe, expect, it } from 'vitest'
import type { Paged } from '../types/api'
import { currentPage, pageRange } from './pagination'

const paged = (prev: number | null, count: number): Paged<number> => ({
  first: 1,
  prev,
  next: null,
  last: 5,
  pages: 5,
  items: 46,
  data: Array.from({ length: count }, (_, i) => i),
})

describe('currentPage', () => {
  it('is 1 when there is no previous page', () => {
    expect(currentPage(paged(null, 10))).toBe(1)
  })

  it('is one after the previous page', () => {
    expect(currentPage(paged(3, 10))).toBe(4)
  })
})

describe('pageRange', () => {
  it('covers the first page', () => {
    expect(pageRange(paged(null, 10), 10)).toEqual({ from: 1, to: 10 })
  })

  it('ends at the last item on a partial last page', () => {
    expect(pageRange(paged(4, 6), 10)).toEqual({ from: 41, to: 46 })
  })
})
