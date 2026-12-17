import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import type { DeviceInput } from '../types/device'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useClientOptions } from '../hooks/useClientOptions'
import { resetSave, selectDeviceDetail, selectDeviceSave, updateDevice } from '../store/devicesSlice'
import { requestView } from '../logic/requestView'
import { toDeviceFormValues } from '../logic/deviceForm'
import RequestState from '../components/RequestState'
import DeviceForm from '../components/DeviceForm'

const DeviceEditPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const device = useAppSelector(selectDeviceDetail).result
  const save = useAppSelector(selectDeviceSave)
  const { clients, options, reload } = useClientOptions()

  useEffect(() => {
    dispatch(resetSave())
  }, [dispatch])

  if (!device) return null

  const handleSubmit = async (input: DeviceInput) => {
    const result = await dispatch(updateDevice({ id: device.id, input }))
    if (updateDevice.fulfilled.match(result)) navigate(`/devices/${device.id}`)
  }

  return (
    <section aria-labelledby="edit-heading">
      <h2 id="edit-heading" className="h5 mb-3">
        Uređivanje uređaja
      </h2>
      <RequestState
        view={requestView(clients.status, options.length)}
        error={clients.error}
        emptyMessage="Nema klijenata za odabir."
        onRetry={reload}
      >
        <DeviceForm
          key={device.id}
          initialValues={toDeviceFormValues(device)}
          clientOptions={options}
          saving={save.status === 'loading'}
          error={save.error}
          submitLabel="Spremi promjene"
          cancelTo={`/devices/${device.id}`}
          onSubmit={handleSubmit}
        />
      </RequestState>
    </section>
  )
}

export default DeviceEditPage
