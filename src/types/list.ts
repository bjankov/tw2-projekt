export type SortDirection = 'asc' | 'desc'

export interface ListSort {
  sortBy: string | null
  sortDir: SortDirection
}

export interface ListQuery extends ListSort {
  search: string
  page: number
  perPage: number
  filters: Record<string, string>
}

export interface ListOptions {
  sortFields: readonly string[]
  filterFields: readonly string[]
}
