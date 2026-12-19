import type { Device } from '../types/device'
import type { ListOptions } from '../types/list'
import { DEVICE_TYPES } from '../types/device'
import { DEVICE_TYPE_LABELS } from './labels'

interface Column {
  field: keyof Device
  label: string
}

export const DEVICE_COLUMNS: readonly Column[] = [
  { field: 'serialNumber', label: 'Serijski broj' },
  { field: 'type', label: 'Vrsta' },
  { field: 'brand', label: 'Proizvođač' },
  { field: 'model', label: 'Model' },
]

export const DEVICE_SORT_FIELDS = DEVICE_COLUMNS.map((column) => column.field)

export const DEVICE_LIST_OPTIONS: ListOptions = {
  sortFields: DEVICE_SORT_FIELDS,
  filterFields: ['type'],
}

export const DEVICE_TYPE_OPTIONS = DEVICE_TYPES.map((type) => ({
  value: type,
  label: DEVICE_TYPE_LABELS[type],
}))
