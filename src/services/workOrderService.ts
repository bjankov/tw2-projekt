import type { Id } from '../types/api'
import type { WorkOrder } from '../types/workOrder'
import { request } from './http'

export const workOrderService = {
  listForDevice: (deviceId: Id) =>
    request<WorkOrder[]>(`/devices/${deviceId}/work-orders`, {
      params: new URLSearchParams({ _expand: 'service' }),
    }),
}
