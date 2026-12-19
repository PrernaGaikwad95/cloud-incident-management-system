import { useState } from 'react'

export default function ConfirmDialog({ incident, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false)

  const go = async () => {
    setBusy(true)
    await onConfirm()
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="modal modal-sm" onMouseDown={(e) => e.stopPropagation()}>
        <div className="modal-head"><h2>Delete incident?</h2></div>
        <div className="modal-body">
          <p className="muted">
            “<strong>{incident.title}</strong>” will be permanently removed. This cannot be undone.
          </p>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger-solid" onClick={go} disabled={busy}>
            {busy ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
