import type { WorkOrder } from '../types/workOrder'
import { WORK_ORDER_STATUSES } from '../types/workOrder'
import { WORK_ORDER_STATUS_LABELS } from '../constants/labels'
import { countByStatus, findOpenOrder, totalValue } from '../logic/workOrderStats'
import { formatPrice } from '../logic/format'

interface WorkOrderStatsProps {
  orders: readonly WorkOrder[]
}

const WorkOrderStats = ({ orders }: WorkOrderStatsProps) => {
  const counts = countByStatus(orders)
  const open = findOpenOrder(orders)
  const present = WORK_ORDER_STATUSES.filter((status) => counts[status] > 0)

  return (
    <div className="d-flex flex-wrap gap-3 align-items-baseline mb-3 small">
      <span>
        Otvoren nalog: <strong>{open ? open.orderNumber : 'nema'}</strong>
      </span>
      <span>
        Vrijednost usluga: <strong>{formatPrice(totalValue(orders))}</strong>
      </span>
      <ul className="list-inline mb-0 text-body-secondary" aria-label="Broj naloga po statusu">
        {present.map((status) => (
          <li key={status} className="list-inline-item">
            {WORK_ORDER_STATUS_LABELS[status]}: {counts[status]}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default WorkOrderStats
