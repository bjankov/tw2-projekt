import type { ListSort } from '../types/list'

const collator = new Intl.Collator('hr', { numeric: true, sensitivity: 'base' })

export const compareValues = (a: unknown, b: unknown): number =>
  typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a ?? ''), String(b ?? ''))

export const sortRecords = <T>(
  records: readonly T[],
  { sortBy, sortDir }: ListSort,
  fields: readonly (keyof T & string)[],
): T[] => {
  const field = fields.find((candidate) => candidate === sortBy)
  if (!field) return [...records]
  const direction = sortDir === 'asc' ? 1 : -1
  return [...records].sort((a, b) => direction * compareValues(a[field], b[field]))
}
