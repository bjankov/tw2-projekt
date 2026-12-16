import type { ListSort } from '../types/list'

export const toSortParam = ({ sortBy, sortDir }: ListSort): string =>
  sortBy ? `${sortDir === 'desc' ? '-' : ''}${sortBy}` : ''

export const fromSortParam = (raw: string, allowed: readonly string[]): ListSort => {
  const field = raw.replace(/^-/, '')
  return allowed.includes(field)
    ? { sortBy: field, sortDir: raw.startsWith('-') ? 'desc' : 'asc' }
    : { sortBy: null, sortDir: 'asc' }
}

export const nextSort = (current: ListSort, field: string): ListSort =>
  current.sortBy === field && current.sortDir === 'asc'
    ? { sortBy: field, sortDir: 'desc' }
    : { sortBy: field, sortDir: 'asc' }
