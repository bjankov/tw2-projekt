import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useListQuery } from '../hooks/useListQuery'
import { useDebounce } from '../hooks/useDebounce'
import { fetchDevices, selectDeviceList } from '../store/devicesSlice'
import { requestView } from '../logic/requestView'
import { noticeFrom } from '../logic/notice'
import { currentPage, pageRange } from '../logic/pagination'
import { DEVICE_LIST_OPTIONS, DEVICE_TYPE_OPTIONS } from '../constants/devices'
import { PAGE_SIZE_OPTIONS, SEARCH_DELAY_MS } from '../constants/list'
import RequestState from '../components/RequestState'
import DevicesTable from '../components/DevicesTable'
import SearchBox from '../components/SearchBox'
import SelectField from '../components/SelectField'
import Pagination from '../components/Pagination'

const DevicesPage = () => {
  const dispatch = useAppDispatch()
  const location = useLocation()
  const navigate = useNavigate()
  const [notice, setNotice] = useState(() => ({ text: noticeFrom(location.state), search: location.search }))
  const { status, result, error } = useAppSelector(selectDeviceList)
  const { query, setSearch, setSort, setPage, setPerPage, setFilter } =
    useListQuery(DEVICE_LIST_OPTIONS)

  const search = useDebounce(query.search, SEARCH_DELAY_MS)
  const { sortBy, sortDir, page, perPage } = query
  const type = query.filters.type ?? ''

  const load = useCallback(() => {
    dispatch(
      fetchDevices({ search, sortBy, sortDir, page, perPage, filters: type ? { type } : {} }),
    )
  }, [dispatch, search, sortBy, sortDir, page, perPage, type])

  useEffect(load, [load])

  // The notice is shown once: drop it from history so a reload doesn't bring it back.
  useEffect(() => {
    if (noticeFrom(location.state) !== null) {
      navigate({ search: location.search }, { replace: true, state: null })
    }
  }, [location.state, location.search, navigate])

  // Forget it as soon as the list changes, so Back doesn't show it again.
  if (notice.text !== null && notice.search !== location.search) {
    setNotice({ text: null, search: location.search })
  }

  const devices = result?.data ?? []
  const summary = result && {
    ...pageRange(result, perPage),
    total: result.items,
    page: currentPage(result),
    pages: result.pages,
  }

  return (
    <>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <h1 className="h3 mb-0 me-auto">Uređaji</h1>
        <Link to="/devices/new" className="btn btn-primary btn-sm">
          Novi uređaj
        </Link>
      </div>

      {notice.text && (
        <div className="alert alert-success" role="status">
          {notice.text}
        </div>
      )}

      <div className="row g-2 mb-3">
        <div className="col-12 col-md-6">
          <SearchBox
            label="Pretraga"
            placeholder="Serijski broj, proizvođač, model…"
            value={query.search}
            onChange={setSearch}
          />
        </div>
        <div className="col-7 col-md-4">
          <SelectField
            label="Vrsta uređaja"
            value={type}
            options={DEVICE_TYPE_OPTIONS}
            emptyLabel="Sve vrste"
            onChange={(value) => setFilter('type', value)}
          />
        </div>
        <div className="col-5 col-md-2">
          <SelectField
            label="Po stranici"
            value={String(perPage)}
            options={PAGE_SIZE_OPTIONS}
            onChange={(value) => setPerPage(Number(value))}
          />
        </div>
      </div>

      <RequestState
        view={requestView(status, devices.length)}
        error={error}
        emptyMessage="Nema uređaja koji odgovaraju upitu."
        onRetry={load}
      >
        <DevicesTable devices={devices} sort={query} onSort={setSort} />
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

export default DevicesPage
