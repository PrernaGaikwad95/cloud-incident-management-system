import { useState } from 'react'

const SEVERITIES = ['Low', 'Medium', 'High', 'Critical']
const STATUSES = ['Open', 'Investigating', 'Resolved']

const EMPTY = {
  title: '',
  description: '',
  severity: 'Medium',
  status: 'Open',
  assignedTo: '',
  resolutionNotes: '',
}

// `incident` = existing incident when editing, null when adding.
export default function IncidentForm({ incident, onSave, onClose }) {
  const [form, setForm] = useState(
    incident
      ? {
          title: incident.title,
          description: incident.description,
          severity: incident.severity,
          status: incident.status,
          assignedTo: incident.assignedTo === 'Unassigned' ? '' : incident.assignedTo,
          resolutionNotes: incident.resolutionNotes || '',
        }
      : EMPTY
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required.')
      return
    }
    setSaving(true)
    setError('')
    try {
      await onSave({
        ...form,
        assignedTo: form.assignedTo.trim() || 'Unassigned',
      })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <form className="modal" onMouseDown={(e) => e.stopPropagation()} onSubmit={submit}>
        <div className="modal-head">
          <h2>{incident ? 'Edit Incident' : 'New Incident'}</h2>
          <button type="button" className="close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="modal-body">
          {error && <div className="alert">{error}</div>}

          <label>
            Title *
            <input name="title" value={form.title} onChange={set} maxLength={200}
              placeholder="e.g. Database latency spike in us-east-1" autoFocus />
          </label>

          <label>
            Description *
            <textarea name="description" rows={3} value={form.description} onChange={set}
              placeholder="What happened? What is the impact?" />
          </label>

          <div className="row">
            <label>
              Severity
              <select name="severity" value={form.severity} onChange={set}>
                {SEVERITIES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label>
              Status
              <select name="status" value={form.status} onChange={set}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
          </div>

          <label>
            Assigned To
            <input name="assignedTo" value={form.assignedTo} onChange={set} placeholder="Unassigned" />
          </label>

          <label>
            Resolution Notes
            <textarea name="resolutionNotes" rows={2} value={form.resolutionNotes} onChange={set}
              placeholder="Fill in when the incident is resolved" />
          </label>
        </div>

        <div className="modal-foot">
          <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : incident ? 'Save Changes' : 'Create Incident'}
          </button>
        </div>
      </form>
    </div>
  )
}
