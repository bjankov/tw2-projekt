import { useCallback, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { fetchDevices, selectDeviceList } from '../store/devicesSlice'
import { requestView } from '../logic/requestView'
import { DEFAULT_LIST_QUERY } from '../constants/list'
import RequestState from '../components/RequestState'
import DevicesTable from '../components/DevicesTable'

const DevicesPage = () => {
  const dispatch = useAppDispatch()
  const { status, page, error } = useAppSelector(selectDeviceList)

  const load = useCallback(() => {
    dispatch(fetchDevices(DEFAULT_LIST_QUERY))
  }, [dispatch])

  useEffect(load, [load])

  const devices = page?.data ?? []

  return (
    <>
      <h1 className="h3 mb-3">Uređaji</h1>
      <RequestState
        view={requestView(status, devices.length)}
        error={error}
        emptyMessage="Nema uređaja za prikaz."
        onRetry={load}
      >
        <DevicesTable devices={devices} />
        <p className="text-body-secondary small">
          Prikazano {devices.length} od {page?.items ?? 0} uređaja
        </p>
      </RequestState>
    </>
  )
}

export default DevicesPage
