import type { Device } from '../types/device'
import { DEVICE_TYPE_LABELS } from '../constants/labels'
import ClientInfo from './ClientInfo'

interface DeviceSummaryProps {
  device: Device
}

const DeviceSummary = ({ device }: DeviceSummaryProps) => (
  <div className="row g-3">
    <section className="col-12 col-md-6" aria-labelledby="device-heading">
      <div className="card h-100">
        <div className="card-body">
          <h2 id="device-heading" className="h5 card-title">
            Uređaj
          </h2>
          <dl className="row mb-0">
            <dt className="col-5">Vrsta</dt>
            <dd className="col-7">{DEVICE_TYPE_LABELS[device.type]}</dd>
            <dt className="col-5">Proizvođač</dt>
            <dd className="col-7">{device.brand}</dd>
            <dt className="col-5">Model</dt>
            <dd className="col-7">{device.model}</dd>
            <dt className="col-5">Serijski broj</dt>
            <dd className="col-7 font-monospace mb-0">{device.serialNumber}</dd>
          </dl>
        </div>
      </div>
    </section>
    <section className="col-12 col-md-6" aria-labelledby="client-heading">
      <div className="card h-100">
        <div className="card-body">
          <h2 id="client-heading" className="h5 card-title">
            Klijent
          </h2>
          {device.client ? (
            <ClientInfo client={device.client} linkToClient />
          ) : (
            <p className="text-body-secondary mb-0">Podaci o klijentu nisu dostupni.</p>
          )}
        </div>
      </div>
    </section>
  </div>
)

export default DeviceSummary
