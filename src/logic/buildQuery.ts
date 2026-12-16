import type { ListQuery } from '../types/list'
import { toSortParam } from './sorting'

type Param = [name: string, value: string]

export const buildQuery = (
  { search, sortBy, sortDir, page, perPage, filters }: ListQuery,
  expand: string[] = [],
): URLSearchParams => {
  const params: Param[] = [
    ['q', search.trim()],
    ['_sort', toSortParam({ sortBy, sortDir })],
    ['_page', String(page)],
    ['_per_page', String(perPage)],
    ...Object.entries(filters),
    ...expand.map((name): Param => ['_expand', name]),
  ]
  return new URLSearchParams(params.filter(([, value]) => value !== ''))
}
