import type { Paged } from '../types/api'

export const currentPage = ({ prev }: Paged<unknown>): number => (prev === null ? 1 : prev + 1)

export const pageRange = (paged: Paged<unknown>, perPage: number): { from: number; to: number } => {
  const from = (currentPage(paged) - 1) * perPage + 1
  return { from, to: from + paged.data.length - 1 }
}
