import type { Device } from '../types/device'
import { DEVICE_TYPE_LABELS } from '../constants/labels'

interface DevicesTableProps {
  devices: Device[]
}

const DevicesTable = ({ devices }: DevicesTableProps) => (
  <div className="table-responsive">
    <table className="table table-hover align-middle">
      <caption className="visually-hidden">Popis uređaja</caption>
      <thead>
        <tr>
          <th scope="col">Serijski broj</th>
          <th scope="col">Vrsta</th>
          <th scope="col">Proizvođač</th>
          <th scope="col">Model</th>
          <th scope="col">Klijent</th>
        </tr>
      </thead>
      <tbody>
        {devices.map((device) => (
          <tr key={device.id}>
            <td className="font-monospace">{device.serialNumber}</td>
            <td>{DEVICE_TYPE_LABELS[device.type]}</td>
            <td>{device.brand}</td>
            <td>{device.model}</td>
            <td>{device.client?.name ?? '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default DevicesTable
