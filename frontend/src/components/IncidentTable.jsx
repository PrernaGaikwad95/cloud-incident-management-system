const fmt = (d) =>
  new Date(d).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export default function IncidentTable({ incidents, onEdit, onDelete }) {
  if (incidents.length === 0) {
    return (
      <div className="empty">
        <div className="empty-icon">🗂️</div>
        <h3>No incidents found</h3>
        <p>Try changing your filters or click “New Incident” to add one.</p>
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Incident</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Assigned To</th>
            <th>Created</th>
            <th className="right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((i) => (
            <tr key={i._id}>
              <td>
                <div className="cell-title">{i.title}</div>
                <div className="cell-desc" title={i.description}>{i.description}</div>
              </td>
              <td><span className={`badge sev-${i.severity}`}>{i.severity}</span></td>
              <td><span className={`badge st-${i.status}`}>{i.status}</span></td>
              <td>{i.assignedTo}</td>
              <td className="muted">{fmt(i.createdAt)}</td>
              <td className="right">
                <button className="btn btn-ghost btn-sm" onClick={() => onEdit(i)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => onDelete(i)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
