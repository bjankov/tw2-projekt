import { Link } from 'react-router'
import type { Device } from '../types/device'
import type { ListSort } from '../types/list'
import { DEVICE_COLUMNS } from '../constants/devices'
import { DEVICE_TYPE_LABELS } from '../constants/labels'
import SortableHeader from './SortableHeader'

interface DevicesTableProps {
  devices: Device[]
  sort: ListSort
  onSort: (field: string) => void
}

const DevicesTable = ({ devices, sort, onSort }: DevicesTableProps) => (
  <div className="table-responsive">
    <table className="table table-hover align-middle">
      <caption className="visually-hidden">Popis uređaja</caption>
      <thead>
        <tr>
          {DEVICE_COLUMNS.map(({ field, label }) => (
            <SortableHeader key={field} field={field} label={label} sort={sort} onSort={onSort} />
          ))}
        </tr>
      </thead>
      <tbody>
        {devices.map((device) => (
          <tr key={device.id}>
            <td className="font-monospace">
              <Link to={`/devices/${device.id}`}>{device.serialNumber}</Link>
            </td>
            <td>{DEVICE_TYPE_LABELS[device.type]}</td>
            <td>{device.brand}</td>
            <td>{device.model}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default DevicesTable
