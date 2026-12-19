import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { ListSort } from '../types/list'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useRouteId } from '../hooks/useRouteId'
import { fetchClient, selectClientDetail } from '../store/clientsSlice'
import { keyedView } from '../logic/requestView'
import { nextSort } from '../logic/sorting'
import { sortRecords } from '../logic/sortRecords'
import { countLabel } from '../logic/plural'
import { DEVICE_SORT_FIELDS } from '../constants/devices'
import RequestState from '../components/RequestState'
import ClientInfo from '../components/ClientInfo'
import DevicesTable from '../components/DevicesTable'
import NotFoundPage from './NotFoundPage'

const DEVICE_FORMS = ['uređaj', 'uređaja', 'uređaja'] as const

const ClientDetailPage = () => {
  const id = useRouteId()
  const dispatch = useAppDispatch()
  const detail = useAppSelector(selectClientDetail)
  const [sort, setSort] = useState<ListSort>({ sortBy: null, sortDir: 'asc' })

  const load = useCallback(() => {
    if (id !== null) dispatch(fetchClient(id))
  }, [dispatch, id])

  useEffect(load, [load])

  if (id === null) return <NotFoundPage />

  const client = detail.result?.client
  const devices = sortRecords(detail.result?.devices ?? [], sort, DEVICE_SORT_FIELDS)

  return (
    <>
      <nav aria-label="Putanja" className="mb-2">
        <Link to="/clients">← Klijenti</Link>
      </nav>
      <RequestState
        view={keyedView(detail, String(id), client ? 1 : 0)}
        error={detail.error}
        emptyMessage="Klijent nije pronađen."
        onRetry={load}
      >
        {client && (
          <>
            <h1 className="h3 mb-3">{client.name}</h1>
            <section className="card mb-4" aria-labelledby="contact-heading">
              <div className="card-body">
                <h2 id="contact-heading" className="h5 card-title">
                  Kontakt
                </h2>
                <ClientInfo client={client} />
              </div>
            </section>
            <section aria-labelledby="client-devices-heading">
              <h2 id="client-devices-heading" className="h5">
                Uređaji <span className="text-body-secondary fw-normal">({countLabel(devices.length, DEVICE_FORMS)})</span>
              </h2>
              {devices.length > 0 ? (
                <DevicesTable
                  devices={devices}
                  sort={sort}
                  onSort={(field) => setSort((current) => nextSort(current, field))}
                  caption={`Uređaji klijenta ${client.name}`}
                />
              ) : (
                <p className="text-body-secondary">Klijent nema uređaja.</p>
              )}
            </section>
          </>
        )}
      </RequestState>
    </>
  )
}

export default ClientDetailPage
