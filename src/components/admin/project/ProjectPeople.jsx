import { CLIENTS, CONTRACTORS, SCHEDULE } from '../../../data/admin'
import DetailList from '../DetailList'
import Status from '../Status'
import Table from '../Table'

const CONTRACTOR_COLUMNS = [
  { key: 'name', label: 'Company' },
  { key: 'trade', label: 'Trade' },
  { key: 'contact', label: 'Contact' },
  { key: 'status', label: 'Status', render: ({ status }) => <Status>{status}</Status> },
]

const SCHEDULE_COLUMNS = [
  { key: 'type', label: 'Appointment' },
  { key: 'person', label: 'With' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
]

export default function ProjectPeople({ project }) {
  const ofProject = (rows) => rows.filter((row) => row.project === project.name)
  const client = CLIENTS.find(({ projects }) => projects.includes(project.name))
  const contractors = ofProject(CONTRACTORS)
  const appointments = ofProject(SCHEDULE)

  const details = [
    ['Client', client.name],
    ['Email', client.email],
    ['Phone', client.phone],
    ['Project manager', project.manager],
    ['Type', project.type],
    ['Size', `${project.area} m²`],
  ]

  return (
    <>
      <section className="panel">
        <h2>Client and project</h2>
        <DetailList details={details} />
      </section>
      <section className="panel">
        <h2>Contractors</h2>
        {contractors.length > 0 ? (
          <Table columns={CONTRACTOR_COLUMNS} rows={contractors} />
        ) : (
          <p>No contractors on this project right now.</p>
        )}
      </section>
      <section className="panel">
        <h2>Schedule</h2>
        {appointments.length > 0 ? (
          <Table columns={SCHEDULE_COLUMNS} rows={appointments} />
        ) : (
          <p>Nothing scheduled.</p>
        )}
      </section>
    </>
  )
}
