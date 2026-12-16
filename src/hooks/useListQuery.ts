import { useSearchParams } from 'react-router'
import type { ListOptions, ListQuery } from '../types/list'
import { parseListQuery, toListParams } from '../logic/listParams'
import { nextSort } from '../logic/sorting'

export const useListQuery = (options: ListOptions) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = parseListQuery(searchParams, options)

  const update = (changes: Partial<ListQuery>, replace = false) =>
    setSearchParams(
      (current) => toListParams({ ...parseListQuery(current, options), page: 1, ...changes }),
      { replace },
    )

  return {
    query,
    setSearch: (search: string) => update({ search }, true),
    setSort: (field: string) => update(nextSort(query, field)),
    setPage: (page: number) => update({ page }),
    setPerPage: (perPage: number) => update({ perPage }),
    setFilter: (field: string, value: string) =>
      update({ filters: { ...query.filters, [field]: value } }),
  }
}
