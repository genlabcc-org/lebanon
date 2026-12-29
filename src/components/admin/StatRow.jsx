import './StatRow.css'

/** Headline numbers. Each: { label, value, note }. */
export default function StatRow({ stats }) {
  return (
    <dl className="stat-row">
      {stats.map(({ label, value, note }) => (
        <div key={label} className="panel">
          <dt>{label}</dt>
          <dd>
            {value}
            {note && <span className="stat-row__note">{note}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}
