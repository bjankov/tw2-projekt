import type { Client } from '../types/client'
import type { ListOptions } from '../types/list'

interface Column {
  field: keyof Client
  label: string
}

export const CLIENT_COLUMNS: readonly Column[] = [
  { field: 'name', label: 'Ime' },
  { field: 'email', label: 'E-pošta' },
  { field: 'phone', label: 'Telefon' },
]

export const CLIENT_LIST_OPTIONS: ListOptions = {
  sortFields: CLIENT_COLUMNS.map((column) => column.field),
  filterFields: [],
}
