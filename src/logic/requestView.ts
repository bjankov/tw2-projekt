import type { RequestStatus } from '../types/api'

export type RequestView = 'idle' | 'loading' | 'empty' | 'error' | 'success'

export const requestView = (status: RequestStatus, itemCount: number): RequestView => {
  switch (status) {
    case 'idle':
      return 'idle'
    case 'loading':
      return 'loading'
    case 'failed':
      return 'error'
    case 'succeeded':
      return itemCount === 0 ? 'empty' : 'success'
  }
}
