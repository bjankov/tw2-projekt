import { useCallback, useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './storeHooks'
import { fetchClientOptions, selectClientOptions } from '../store/clientsSlice'

export const useClientOptions = () => {
  const dispatch = useAppDispatch()
  const clients = useAppSelector(selectClientOptions)

  const load = useCallback(() => {
    dispatch(fetchClientOptions())
  }, [dispatch])

  useEffect(load, [load])

  const options = (clients.result ?? []).map(({ id, name }) => ({ value: String(id), label: name }))

  return { clients, options, reload: load }
}
