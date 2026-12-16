import type { Remote, RequestError } from '../types/api'

export const initialRemote = <T>(): Remote<T> => ({
  status: 'idle',
  result: null,
  error: null,
  requestId: null,
  key: null,
})

export const remotePending = <T>(remote: Remote<T>, requestId: string, key: string | null = null): Remote<T> => ({
  ...remote,
  status: 'loading',
  error: null,
  requestId,
  key,
})

export const remoteFulfilled = <T>(remote: Remote<T>, requestId: string, result: T): Remote<T> =>
  requestId === remote.requestId ? { ...remote, status: 'succeeded', result } : remote

export const remoteRejected = <T>(remote: Remote<T>, requestId: string, error: RequestError): Remote<T> =>
  requestId === remote.requestId ? { ...remote, status: 'failed', error } : remote
