import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import type { DeviceInput } from '../types/device'
import { useAppDispatch, useAppSelector } from '../hooks/storeHooks'
import { useClientOptions } from '../hooks/useClientOptions'
import { createDevice, resetSave, selectDeviceSave } from '../store/devicesSlice'
import { requestView } from '../logic/requestView'
import { EMPTY_DEVICE_FORM } from '../logic/deviceForm'
import RequestState from '../components/RequestState'
import DeviceForm from '../components/DeviceForm'

const DeviceCreatePage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const save = useAppSelector(selectDeviceSave)
  const { clients, options, reload } = useClientOptions()

  useEffect(() => {
    dispatch(resetSave())
  }, [dispatch])

  const handleSubmit = async (input: DeviceInput) => {
    const result = await dispatch(createDevice(input))
    if (createDevice.fulfilled.match(result)) navigate(`/devices/${result.payload.id}`)
  }

  return (
    <>
      <h1 className="h3 mb-3">Novi uređaj</h1>
      <RequestState
        view={requestView(clients.status, options.length)}
        error={clients.error}
        emptyMessage="Nema klijenata. Uređaj se ne može dodati bez klijenta."
        onRetry={reload}
      >
        <DeviceForm
          initialValues={EMPTY_DEVICE_FORM}
          clientOptions={options}
          saving={save.status === 'loading'}
          error={save.error}
          submitLabel="Dodaj uređaj"
          cancelTo="/devices"
          onSubmit={handleSubmit}
        />
      </RequestState>
    </>
  )
}

export default DeviceCreatePage
