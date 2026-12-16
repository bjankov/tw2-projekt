import type { WorkOrder } from '../types/workOrder'
import { formatDate, formatPrice } from '../logic/format'
import StatusBadge from './StatusBadge'

interface WorkOrdersTableProps {
  orders: readonly WorkOrder[]
}

const WorkOrdersTable = ({ orders }: WorkOrdersTableProps) => (
  <div className="table-responsive">
    <table className="table align-middle">
      <caption className="visually-hidden">Radni nalozi uređaja, najnoviji prvi</caption>
      <thead>
        <tr>
          <th scope="col">Broj naloga</th>
          <th scope="col">Usluga</th>
          <th scope="col">Zaprimljeno</th>
          <th scope="col">Preuzeto</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>
              <span className="font-monospace text-nowrap">{order.orderNumber}</span>
              <div className="small text-body-secondary">{order.description}</div>
            </td>
            <td>
              {order.service?.name ?? '—'}
              {order.service && (
                <div className="small text-body-secondary">{formatPrice(order.service.price)}</div>
              )}
            </td>
            <td className="text-nowrap">{formatDate(order.receivedAt)}</td>
            <td className="text-nowrap">{formatDate(order.pickupAt)}</td>
            <td>
              <StatusBadge status={order.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default WorkOrdersTable
