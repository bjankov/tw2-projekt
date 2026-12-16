import type { ListQuery } from '../types/list'

export const PAGE_SIZES = [10, 20, 50] as const

export const DEFAULT_LIST_QUERY: ListQuery = {
  search: '',
  sortBy: null,
  sortDir: 'asc',
  page: 1,
  perPage: PAGE_SIZES[0],
  filters: {},
}
