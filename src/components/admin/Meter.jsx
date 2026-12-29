import './Meter.css'

/** A thin bar filled to `value` %. The number must also be shown as text nearby. */
export default function Meter({ value, width = 100 }) {
  return (
    <span className="meter" style={{ width: `${width}%` }} aria-hidden="true">
      <span style={{ width: `${Math.min(value, 100)}%` }} />
    </span>
  )
}
