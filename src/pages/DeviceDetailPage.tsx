import { useCallback, useEffect } from 'react'
import { Link, Outlet, useMatch } from 'react-router'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useRouteId } from '../hooks/useRouteId'
import { fetchDevice, selectDeviceDetail } from '../store/devicesSlice'
import { keyedView } from '../logic/requestView'
import RequestState from '../components/RequestState'
import DeviceSummary from '../components/DeviceSummary'
import NotFoundPage from './NotFoundPage'

const DeviceDetailPage = () => {
  const id = useRouteId()
  const dispatch = useAppDispatch()
  const detail = useAppSelector(selectDeviceDetail)
  const editing = useMatch('/devices/:id/edit') !== null

  const load = useCallback(() => {
    if (id !== null) dispatch(fetchDevice(id))
  }, [dispatch, id])

  useEffect(load, [load])

  if (id === null) return <NotFoundPage />

  const device = detail.result

  return (
    <>
      <nav aria-label="Putanja" className="mb-2">
        <Link to="/devices">← Uređaji</Link>
      </nav>
      <RequestState
        view={keyedView(detail, String(id), device ? 1 : 0)}
        error={detail.error}
        emptyMessage="Uređaj nije pronađen."
        onRetry={load}
      >
        {device && (
          <>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
              <h1 className="h3 mb-0 me-auto">
                {device.brand} {device.model}
              </h1>
              {!editing && (
                <Link to="edit" className="btn btn-outline-primary btn-sm">
                  Uredi
                </Link>
              )}
            </div>
            <DeviceSummary device={device} />
            <div className="mt-4">
              <Outlet />
            </div>
          </>
        )}
      </RequestState>
    </>
  )
}

export default DeviceDetailPage
