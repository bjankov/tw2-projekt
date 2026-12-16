import type { Id } from '../types/api'

export const parseId = (raw: string | undefined): Id | null => {
  const id = Number(raw)
  return Number.isInteger(id) && id > 0 ? id : null
}
