import './DetailList.css'

/** details: [[label, value], ...] */
export default function DetailList({ details }) {
  return (
    <dl className="detail-list">
      {details.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
