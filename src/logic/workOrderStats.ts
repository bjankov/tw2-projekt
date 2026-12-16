import type { WorkOrder, WorkOrderStatus } from '../types/workOrder'

const NO_ORDERS: Record<WorkOrderStatus, number> = {
  received: 0,
  'in-progress': 0,
  done: 0,
  'picked-up': 0,
  cancelled: 0,
}

export const OPEN_STATUSES: readonly WorkOrderStatus[] = ['received', 'in-progress', 'done']

export const newestFirst = (orders: readonly WorkOrder[]): WorkOrder[] =>
  [...orders].sort((a, b) => b.receivedAt.localeCompare(a.receivedAt))

export const countByStatus = (orders: readonly WorkOrder[]): Record<WorkOrderStatus, number> =>
  orders.reduce((counts, { status }) => ({ ...counts, [status]: counts[status] + 1 }), NO_ORDERS)

export const totalValue = (orders: readonly WorkOrder[]): number =>
  orders
    .filter(({ status }) => status !== 'cancelled')
    .reduce((sum, { service }) => sum + (service?.price ?? 0), 0)

export const findOpenOrder = (orders: readonly WorkOrder[]): WorkOrder | undefined =>
  orders.find(({ status }) => OPEN_STATUSES.includes(status))
