import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { getIncidents, createIncident, updateIncident, deleteIncident } from './api'
import StatsCards from './components/StatsCards'
import IncidentTable from './components/IncidentTable'
import IncidentForm from './components/IncidentForm'
import ConfirmDialog from './components/ConfirmDialog'

export default function App() {
  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [toast, setToast] = useState(null)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')

  // formTarget: undefined = closed, null = adding, object = editing
  const [formTarget, setFormTarget] = useState(undefined)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  // Bumping reloadKey re-runs the fetch effect (used by the Retry button)
  const [reloadKey, setReloadKey] = useState(0)
  const retry = () => {
    setLoading(true)
    setLoadError('')
    setReloadKey((k) => k + 1)
  }

  useEffect(() => {
    let active = true
    getIncidents()
      .then((data) => active && setIncidents(data))
      .catch((err) => {
        if (!active) return
        setLoadError(
          err.message === 'Failed to fetch'
            ? 'Cannot reach the backend. Make sure it is running on http://localhost:3000'
            : err.message
        )
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [reloadKey])

  const handleSave = async (data) => {
    if (formTarget) {
      const updated = await updateIncident(formTarget._id, data)
      setIncidents((list) => list.map((i) => (i._id === updated._id ? updated : i)))
      showToast('Incident updated')
    } else {
      const created = await createIncident(data)
      setIncidents((list) => [created, ...list])
      showToast('Incident created')
    }
    setFormTarget(undefined)
  }

  const handleDelete = async () => {
    try {
      await deleteIncident(deleteTarget._id)
      setIncidents((list) => list.filter((i) => i._id !== deleteTarget._id))
      showToast('Incident deleted')
    } catch (err) {
      showToast(err.message, 'error')
    }
    setDeleteTarget(null)
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return incidents.filter(
      (i) =>
        (statusFilter === 'All' || i.status === statusFilter) &&
        (severityFilter === 'All' || i.severity === severityFilter) &&
        (!q ||
          i.title.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.assignedTo.toLowerCase().includes(q))
    )
  }, [incidents, search, statusFilter, severityFilter])

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="logo">☁️</span>
          <div>
            <h1>Cloud Incident Management</h1>
            <p>Track, assign and resolve incidents in one place</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setFormTarget(null)}>
          + New Incident
        </button>
      </header>

      <main className="container">
        <StatsCards incidents={incidents} />

        <section className="card">
          <div className="toolbar">
            <h2>Incidents <span className="count">{filtered.length}</span></h2>
            <div className="filters">
              <input className="search" placeholder="Search incidents…"
                value={search} onChange={(e) => setSearch(e.target.value)} />
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All statuses</option>
                <option>Open</option>
                <option>Investigating</option>
                <option>Resolved</option>
              </select>
              <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
                <option value="All">All severities</option>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="state">Loading incidents…</div>
          ) : loadError ? (
            <div className="state error">
              <p>{loadError}</p>
              <button className="btn btn-primary" onClick={retry}>Retry</button>
            </div>
          ) : (
            <IncidentTable
              incidents={filtered}
              onEdit={(i) => setFormTarget(i)}
              onDelete={(i) => setDeleteTarget(i)}
            />
          )}
        </section>
      </main>

      {formTarget !== undefined && (
        <IncidentForm incident={formTarget} onSave={handleSave} onClose={() => setFormTarget(undefined)} />
      )}
      {deleteTarget && (
        <ConfirmDialog incident={deleteTarget} onConfirm={handleDelete} onClose={() => setDeleteTarget(null)} />
      )}
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </div>
  )
}
