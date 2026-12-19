import { useCallback, useEffect, useState } from 'react'
import { Link, Outlet, useMatch, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useRouteId } from '../hooks/useRouteId'
import {
  deleteDevice,
  fetchDevice,
  resetRemoval,
  selectDeviceDetail,
  selectDeviceRemoval,
} from '../store/devicesSlice'
import { selectDeviceWorkOrders } from '../store/workOrdersSlice'
import { selectSession } from '../store/authSlice'
import { keyedView } from '../logic/requestView'
import { countLabel } from '../logic/plural'
import type { NoticeState } from '../logic/notice'
import RequestState from '../components/RequestState'
import DeviceSummary from '../components/DeviceSummary'
import ConfirmDialog from '../components/ConfirmDialog'
import ErrorAlert from '../components/ErrorAlert'
import NotFoundPage from './NotFoundPage'

const WORK_ORDER_FORMS = ['radni nalog', 'radna naloga', 'radnih naloga'] as const

const DeviceDetailPage = () => {
  const id = useRouteId()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const detail = useAppSelector(selectDeviceDetail)
  const removal = useAppSelector(selectDeviceRemoval)
  const workOrders = useAppSelector(selectDeviceWorkOrders)
  const session = useAppSelector(selectSession)
  const editing = useMatch('/devices/:id/edit') !== null
  const [confirming, setConfirming] = useState(false)

  const load = useCallback(() => {
    if (id !== null) dispatch(fetchDevice(id))
  }, [dispatch, id])

  useEffect(load, [load])

  if (id === null) return <NotFoundPage />

  const device = detail.result
  const removing = removal.status === 'loading' && removal.key === String(id)
  const removalError = removal.key === String(id) ? removal.error : null
  const orderCount =
    workOrders.key === String(id) && workOrders.status === 'succeeded' ? (workOrders.result?.length ?? 0) : null

  const openConfirm = () => {
    dispatch(resetRemoval())
    setConfirming(true)
  }

  const handleDelete = async () => {
    if (!device || removing) return
    const action = await dispatch(deleteDevice(id))
    if (deleteDevice.fulfilled.match(action)) {
      const state: NoticeState = { notice: `Uređaj ${device.brand} ${device.model} je obrisan.` }
      navigate('/devices', { replace: true, state })
    }
  }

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
                <div className="d-flex gap-2">
                  <Link to="edit" className="btn btn-outline-primary btn-sm">
                    Uredi
                  </Link>
                  {session && (
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={openConfirm}>
                      Obriši
                    </button>
                  )}
                </div>
              )}
            </div>
            <DeviceSummary device={device} />
            <div className="mt-4">
              <Outlet />
            </div>
            <ConfirmDialog
              open={confirming}
              title="Obrisati uređaj?"
              confirmLabel="Obriši"
              pendingLabel="Brisanje…"
              pending={removing}
              onConfirm={handleDelete}
              onCancel={() => setConfirming(false)}
            >
              <p className="mb-2">
                Uređaj <strong>{device.brand} {device.model}</strong> ({device.serialNumber}) bit će trajno
                obrisan.
              </p>
              <p className="mb-0">
                {orderCount === null
                  ? 'Zajedno s njim brišu se i svi njegovi radni nalozi.'
                  : orderCount === 0
                    ? 'Uređaj nema radnih naloga.'
                    : `Zajedno s njim briše se i ${countLabel(orderCount, WORK_ORDER_FORMS)}.`}
              </p>
              {removalError && (
                <div className="mt-3">
                  <ErrorAlert error={removalError} />
                </div>
              )}
            </ConfirmDialog>
          </>
        )}
      </RequestState>
    </>
  )
}

export default DeviceDetailPage
