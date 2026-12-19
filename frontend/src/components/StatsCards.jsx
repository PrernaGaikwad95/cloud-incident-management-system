export default function StatsCards({ incidents }) {
  const count = (fn) => incidents.filter(fn).length
  const stats = [
    { label: 'Total Incidents', value: incidents.length, tone: 'blue', icon: '📋' },
    { label: 'Open', value: count((i) => i.status === 'Open'), tone: 'red', icon: '🚨' },
    { label: 'Investigating', value: count((i) => i.status === 'Investigating'), tone: 'amber', icon: '🔍' },
    { label: 'Resolved', value: count((i) => i.status === 'Resolved'), tone: 'green', icon: '✅' },
    {
      label: 'Critical (Unresolved)',
      value: count((i) => i.severity === 'Critical' && i.status !== 'Resolved'),
      tone: 'purple',
      icon: '🔥',
    },
  ]

  return (
    <div className="stats">
      {stats.map((s) => (
        <div key={s.label} className={`stat-card tone-${s.tone}`}>
          <div className="stat-icon">{s.icon}</div>
          <div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
