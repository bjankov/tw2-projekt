import { Link } from 'react-router'
import type { Client } from '../types/client'
import type { ListSort } from '../types/list'
import { CLIENT_COLUMNS } from '../constants/clients'
import SortableHeader from './SortableHeader'

interface ClientsTableProps {
  clients: Client[]
  sort: ListSort
  onSort: (field: string) => void
}

const ClientsTable = ({ clients, sort, onSort }: ClientsTableProps) => (
  <div className="table-responsive">
    <table className="table table-hover align-middle">
      <caption className="visually-hidden">Popis klijenata</caption>
      <thead>
        <tr>
          {CLIENT_COLUMNS.map(({ field, label }) => (
            <SortableHeader key={field} field={field} label={label} sort={sort} onSort={onSort} />
          ))}
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr key={client.id}>
            <td>
              <Link to={`/clients/${client.id}`}>{client.name}</Link>
            </td>
            <td className="text-nowrap">{client.email}</td>
            <td className="text-nowrap">{client.phone}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default ClientsTable
