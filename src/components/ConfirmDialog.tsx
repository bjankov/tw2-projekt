import { useEffect, useId, useRef, type ReactNode, type SyntheticEvent } from 'react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  confirmLabel: string
  pendingLabel: string
  pending: boolean
  onConfirm: () => void
  onCancel: () => void
  children: ReactNode
}

const ConfirmDialog = ({
  open,
  title,
  confirmLabel,
  pendingLabel,
  pending,
  onConfirm,
  onCancel,
  children,
}: ConfirmDialogProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const cancelRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      cancelRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Esc fires "cancel" and then "close"; while the request runs the dialog stays open.
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    if (pending) event.preventDefault()
  }

  const handleClose = () => {
    if (open) onCancel()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={handleClose}
      className="border-0 rounded-3 shadow p-0"
      style={{ width: 'min(30rem, calc(100vw - 2rem))' }}
    >
      <div className="p-3">
        <h2 id={titleId} className="h5">
          {title}
        </h2>
        <div className="mb-3">{children}</div>
        <div className="d-flex flex-wrap justify-content-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancel}
            disabled={pending}
          >
            Odustani
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={pending}>
            {pending ? pendingLabel : confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
