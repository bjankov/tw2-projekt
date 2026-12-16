import type { WorkOrderStatus } from '../types/workOrder'
import { WORK_ORDER_STATUS_LABELS } from '../constants/labels'

const COLORS: Record<WorkOrderStatus, string> = {
  received: 'text-bg-info',
  'in-progress': 'text-bg-warning',
  done: 'text-bg-success',
  'picked-up': 'text-bg-secondary',
  cancelled: 'text-bg-danger',
}

interface StatusBadgeProps {
  status: WorkOrderStatus
}

const StatusBadge = ({ status }: StatusBadgeProps) => (
  <span className={`badge ${COLORS[status]}`}>{WORK_ORDER_STATUS_LABELS[status]}</span>
)

export default StatusBadge
