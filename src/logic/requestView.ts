import type { Remote, RequestStatus } from '../types/api'

export type RequestView = 'idle' | 'loading' | 'refreshing' | 'empty' | 'error' | 'success'

export const requestView = (status: RequestStatus, itemCount: number): RequestView => {
  switch (status) {
    case 'idle':
      return 'idle'
    case 'loading':
      return itemCount > 0 ? 'refreshing' : 'loading'
    case 'failed':
      return 'error'
    case 'succeeded':
      return itemCount === 0 ? 'empty' : 'success'
  }
}

export const keyedView = (remote: Remote<unknown>, key: string, itemCount: number): RequestView =>
  remote.key === key ? requestView(remote.status, itemCount) : 'loading'
