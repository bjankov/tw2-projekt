import { Link } from 'react-router'
import type { Client } from '../types/client'

interface ClientInfoProps {
  client: Client
  linkToClient?: boolean
}

const ClientInfo = ({ client, linkToClient = false }: ClientInfoProps) => (
  <dl className="row mb-0">
    <dt className="col-5">Ime</dt>
    <dd className="col-7">
      {linkToClient ? <Link to={`/clients/${client.id}`}>{client.name}</Link> : client.name}
    </dd>
    <dt className="col-5">E-pošta</dt>
    <dd className="col-7 text-break">
      <a href={`mailto:${client.email}`}>{client.email}</a>
    </dd>
    <dt className="col-5">Telefon</dt>
    <dd className="col-7 mb-0">
      <a href={`tel:${client.phone.replaceAll(' ', '')}`}>{client.phone}</a>
    </dd>
  </dl>
)

export default ClientInfo
