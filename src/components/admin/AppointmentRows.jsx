/** Appointments as short rows. detail: the second line of each row. */
export default function AppointmentRows({ appointments, detail }) {
  if (appointments.length === 0) return <p>Nothing scheduled.</p>
  return (
    <ul>
      {appointments.map((item) => (
        <li key={item.id} className="dashboard__row">
          <span>
            <strong>{item.type}</strong>
            {detail(item)}
          </span>
          <span className="dashboard__when">
            <strong>{item.time}</strong>
            {item.date.split(',')[0]}
          </span>
        </li>
      ))}
    </ul>
  )
}
