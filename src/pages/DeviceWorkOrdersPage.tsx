import { useCallback, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useRouteId } from '../hooks/useRouteId'
import { fetchDeviceWorkOrders, selectDeviceWorkOrders } from '../store/workOrdersSlice'
import { keyedView } from '../logic/requestView'
import { newestFirst } from '../logic/workOrderStats'
import RequestState from '../components/RequestState'
import WorkOrderStats from '../components/WorkOrderStats'
import WorkOrdersTable from '../components/WorkOrdersTable'

const DeviceWorkOrdersPage = () => {
  const id = useRouteId()
  const dispatch = useAppDispatch()
  const workOrders = useAppSelector(selectDeviceWorkOrders)

  const load = useCallback(() => {
    if (id !== null) dispatch(fetchDeviceWorkOrders(id))
  }, [dispatch, id])

  useEffect(load, [load])

  const orders = workOrders.result ?? []

  return (
    <section aria-labelledby="work-orders-heading">
      <h2 id="work-orders-heading" className="h5">
        Radni nalozi
      </h2>
      <RequestState
        view={keyedView(workOrders, String(id), orders.length)}
        error={workOrders.error}
        emptyMessage="Uređaj nema radnih naloga."
        onRetry={load}
      >
        <WorkOrderStats orders={orders} />
        <WorkOrdersTable orders={newestFirst(orders)} />
      </RequestState>
    </section>
  )
}

export default DeviceWorkOrdersPage
