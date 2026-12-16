import type { ListOptions, ListQuery } from '../types/list'
import { DEFAULT_LIST_QUERY, PAGE_SIZES } from '../constants/list'
import { fromSortParam, toSortParam } from './sorting'

type Param = [name: string, value: string]

const positiveInt = (raw: string | null): number | null => {
  const value = Number(raw)
  return Number.isInteger(value) && value > 0 ? value : null
}

const pageSize = (raw: string | null): number => {
  const value = positiveInt(raw)
  return PAGE_SIZES.find((size) => size === value) ?? DEFAULT_LIST_QUERY.perPage
}

const presentFilters = (params: URLSearchParams, fields: readonly string[]): Param[] =>
  fields
    .map((field): Param => [field, params.get(field) ?? ''])
    .filter(([, value]) => value !== '')

export const parseListQuery = (
  params: URLSearchParams,
  { sortFields, filterFields }: ListOptions,
): ListQuery => ({
  search: params.get('q') ?? '',
  ...fromSortParam(params.get('sort') ?? '', sortFields),
  page: positiveInt(params.get('page')) ?? DEFAULT_LIST_QUERY.page,
  perPage: pageSize(params.get('perPage')),
  filters: Object.fromEntries(presentFilters(params, filterFields)),
})

const unlessDefault = (value: number, defaultValue: number): string =>
  value === defaultValue ? '' : String(value)

export const toListParams = (query: ListQuery): URLSearchParams => {
  const params: Param[] = [
    ['q', query.search],
    ['sort', toSortParam(query)],
    ['page', unlessDefault(query.page, DEFAULT_LIST_QUERY.page)],
    ['perPage', unlessDefault(query.perPage, DEFAULT_LIST_QUERY.perPage)],
    ...Object.entries(query.filters),
  ]
  return new URLSearchParams(params.filter(([, value]) => value !== ''))
}
