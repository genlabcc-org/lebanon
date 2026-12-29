import DataTable from '../../components/admin/DataTable'
import { BRAND } from '../../data/content'
import { SCHEDULE } from '../../data/admin'

const COLUMNS = [
  { key: 'type', label: 'Appointment' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
  { key: 'person', label: 'With' },
  { key: 'project', label: 'Project' },
]

export default function Schedule() {
  return (
    <>
      <title>{`Schedule · ${BRAND} Admin`}</title>
      <DataTable title="Schedule" noun="appointment" columns={COLUMNS} rows={SCHEDULE} />
    </>
  )
}
