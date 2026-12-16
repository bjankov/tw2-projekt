import type { DeviceType } from '../types/device'
import type { WorkOrderStatus } from '../types/workOrder'

export const DEVICE_TYPE_LABELS: Record<DeviceType, string> = {
  laptop: 'Prijenosno računalo',
  phone: 'Mobitel',
  tablet: 'Tablet',
  desktop: 'Stolno računalo',
  console: 'Igraća konzola',
}

export const WORK_ORDER_STATUS_LABELS: Record<WorkOrderStatus, string> = {
  received: 'Zaprimljen',
  'in-progress': 'U izradi',
  done: 'Gotov',
  'picked-up': 'Preuzet',
  cancelled: 'Otkazan',
}
