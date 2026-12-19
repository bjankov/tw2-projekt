import { useCallback, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useListQuery } from '../hooks/useListQuery'
import { useDebounce } from '../hooks/useDebounce'
import { fetchClients, selectClientList } from '../store/clientsSlice'
import { requestView } from '../logic/requestView'
import { currentPage, pageRange } from '../logic/pagination'
import { CLIENT_LIST_OPTIONS } from '../constants/clients'
import { PAGE_SIZE_OPTIONS, SEARCH_DELAY_MS } from '../constants/list'
import RequestState from '../components/RequestState'
import ClientsTable from '../components/ClientsTable'
import SearchBox from '../components/SearchBox'
import SelectField from '../components/SelectField'
import Pagination from '../components/Pagination'

const ClientsPage = () => {
  const dispatch = useAppDispatch()
  const { status, result, error } = useAppSelector(selectClientList)
  const { query, setSearch, setSort, setPage, setPerPage } = useListQuery(CLIENT_LIST_OPTIONS)

  const search = useDebounce(query.search, SEARCH_DELAY_MS)
  const { sortBy, sortDir, page, perPage } = query

  const load = useCallback(() => {
    dispatch(fetchClients({ search, sortBy, sortDir, page, perPage, filters: {} }))
  }, [dispatch, search, sortBy, sortDir, page, perPage])

  useEffect(load, [load])

  const clients = result?.data ?? []
  const summary = result && {
    ...pageRange(result, perPage),
    total: result.items,
    page: currentPage(result),
    pages: result.pages,
  }

  return (
    <>
      <h1 className="h3 mb-3">Klijenti</h1>

      <div className="row g-2 mb-3">
        <div className="col-12 col-md-8">
          <SearchBox
            label="Pretraga"
            placeholder="Ime, e-pošta, telefon…"
            value={query.search}
            onChange={setSearch}
          />
        </div>
        <div className="col-5 col-md-4">
          <SelectField
            label="Po stranici"
            value={String(perPage)}
            options={PAGE_SIZE_OPTIONS}
            onChange={(value) => setPerPage(Number(value))}
          />
        </div>
      </div>

      <RequestState
        view={requestView(status, clients.length)}
        error={error}
        emptyMessage="Nema klijenata koji odgovaraju upitu."
        onRetry={load}
      >
        <ClientsTable clients={clients} sort={query} onSort={setSort} />
        {summary && (
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <p className="text-body-secondary small mb-0">
              Prikazano {summary.from}–{summary.to} od {summary.total}
            </p>
            <Pagination page={summary.page} pages={summary.pages} onPageChange={setPage} />
          </div>
        )}
      </RequestState>
    </>
  )
}

export default ClientsPage
