import { describe, expect, it } from 'vitest'
import type { ListOptions, ListQuery } from '../types/list'
import { parseListQuery, toListParams } from './listParams'
import { DEFAULT_LIST_QUERY } from '../constants/list'

const OPTIONS: ListOptions = { sortFields: ['brand', 'model'], filterFields: ['type'] }

const parse = (search: string) => parseListQuery(new URLSearchParams(search), OPTIONS)

describe('parseListQuery', () => {
  it('falls back to defaults for an empty URL', () => {
    expect(parse('')).toEqual(DEFAULT_LIST_QUERY)
  })

  it('reads every supported parameter', () => {
    expect(parse('q=hp&sort=-brand&page=3&perPage=20&type=laptop')).toEqual({
      search: 'hp',
      sortBy: 'brand',
      sortDir: 'desc',
      page: 3,
      perPage: 20,
      filters: { type: 'laptop' },
    })
  })

  it('keeps the search text exactly as typed', () => {
    expect(parse('q=hp%20').search).toBe('hp ')
  })

  it('replaces invalid page and page size with defaults', () => {
    const query = parse('page=-2&perPage=13')
    expect(query.page).toBe(1)
    expect(query.perPage).toBe(10)
    expect(parse('page=abc').page).toBe(1)
  })

  it('ignores unknown and empty filters', () => {
    expect(parse('type=&color=red').filters).toEqual({})
  })
})

describe('toListParams', () => {
  it('leaves defaults out of the URL', () => {
    expect(toListParams(DEFAULT_LIST_QUERY).toString()).toBe('')
  })

  it('writes only what differs from the defaults', () => {
    const query: ListQuery = { ...DEFAULT_LIST_QUERY, sortBy: 'model', page: 2, filters: { type: 'phone' } }
    expect(toListParams(query).toString()).toBe('sort=model&page=2&type=phone')
  })

  it('round-trips through parseListQuery', () => {
    const query: ListQuery = {
      search: 'mac',
      sortBy: 'brand',
      sortDir: 'desc',
      page: 4,
      perPage: 50,
      filters: { type: 'laptop' },
    }
    expect(parseListQuery(toListParams(query), OPTIONS)).toEqual(query)
  })
})
