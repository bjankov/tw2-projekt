import { describe, expect, it } from 'vitest'
import type { WorkOrder, WorkOrderStatus } from '../types/workOrder'
import { countByStatus, findOpenOrder, newestFirst, totalValue } from './workOrderStats'

const order = (id: number, status: WorkOrderStatus, receivedAt: string, price?: number): WorkOrder => ({
  id,
  orderNumber: `RN-2026-000${id}`,
  deviceId: 1,
  serviceId: 1,
  receivedAt,
  pickupAt: null,
  status,
  description: 'Opis kvara',
  service: price === undefined ? undefined : { id: 1, name: 'Usluga', price },
})

const ORDERS = [
  order(1, 'picked-up', '2026-05-04', 70),
  order(2, 'cancelled', '2026-07-18', 90),
  order(3, 'in-progress', '2026-06-01', 25),
]

describe('newestFirst', () => {
  it('sorts by received date, newest first', () => {
    expect(newestFirst(ORDERS).map(({ id }) => id)).toEqual([2, 3, 1])
  })

  it('returns a new array and leaves the input alone', () => {
    const sorted = newestFirst(ORDERS)
    expect(sorted).not.toBe(ORDERS)
    expect(ORDERS.map(({ id }) => id)).toEqual([1, 2, 3])
  })
})

describe('countByStatus', () => {
  it('counts every status, including the ones with no orders', () => {
    expect(countByStatus(ORDERS)).toEqual({
      received: 0,
      'in-progress': 1,
      done: 0,
      'picked-up': 1,
      cancelled: 1,
    })
  })

  it('gives zeros for no orders', () => {
    expect(Object.values(countByStatus([]))).toEqual([0, 0, 0, 0, 0])
  })
})

describe('totalValue', () => {
  it('adds service prices except for cancelled orders', () => {
    expect(totalValue(ORDERS)).toBe(95)
  })

  it('treats a missing service as zero', () => {
    expect(totalValue([order(4, 'done', '2026-01-01')])).toBe(0)
  })
})

describe('findOpenOrder', () => {
  it('finds the order that is not finished yet', () => {
    expect(findOpenOrder(ORDERS)?.id).toBe(3)
  })

  it('is undefined when every order is closed', () => {
    expect(findOpenOrder([ORDERS[0], ORDERS[1]])).toBeUndefined()
  })
})
