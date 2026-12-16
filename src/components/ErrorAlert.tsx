import type { RequestError } from '../types/api'
import { canRetry } from '../logic/errors'

interface ErrorAlertProps {
  error: RequestError
  onRetry?: () => void
}

const ErrorAlert = ({ error, onRetry }: ErrorAlertProps) => (
  <div className="alert alert-danger d-flex flex-wrap align-items-center gap-2" role="alert">
    <span className="me-auto">{error.message}</span>
    {onRetry && canRetry(error) && (
      <button type="button" className="btn btn-sm btn-outline-danger" onClick={onRetry}>
        Pokušaj ponovno
      </button>
    )}
  </div>
)

export default ErrorAlert
