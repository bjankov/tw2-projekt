import type { ReactNode } from 'react'
import type { RequestError } from '../types/api'
import type { RequestView } from '../logic/requestView'
import ErrorAlert from './ErrorAlert'

interface RequestStateProps {
  view: RequestView
  error: RequestError | null
  emptyMessage: string
  onRetry?: () => void
  children: ReactNode
}

const RequestState = ({ view, error, emptyMessage, onRetry, children }: RequestStateProps) => {
  switch (view) {
    case 'idle':
      return <p className="text-body-secondary">Podaci još nisu učitani.</p>
    case 'loading':
      return (
        <div className="d-flex align-items-center gap-2 py-4" role="status">
          <span className="spinner-border spinner-border-sm" aria-hidden="true" />
          <span>Učitavanje…</span>
        </div>
      )
    case 'error':
      return error && <ErrorAlert error={error} onRetry={onRetry} />
    case 'empty':
      return <div className="alert alert-secondary">{emptyMessage}</div>
    case 'refreshing':
    case 'success':
      // Same wrapper in both cases, so React keeps the content mounted and focus stays where it was.
      return (
        <div aria-busy={view === 'refreshing'} className={view === 'refreshing' ? 'opacity-50' : undefined}>
          {children}
        </div>
      )
  }
}

export default RequestState
