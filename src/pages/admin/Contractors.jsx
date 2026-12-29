import DataTable from '../../components/admin/DataTable'
import Status from '../../components/admin/Status'
import { BRAND } from '../../data/content'
import { CONTRACTORS } from '../../data/admin'

const COLUMNS = [
  { key: 'name', label: 'Company' },
  { key: 'trade', label: 'Trade' },
  { key: 'contact', label: 'Contact' },
  { key: 'project', label: 'Project' },
  { key: 'status', label: 'Status', render: ({ status }) => <Status>{status}</Status> },
]

export default function Contractors() {
  return (
    <>
      <title>{`Contractors · ${BRAND} Admin`}</title>
      <DataTable title="Contractors" noun="contractor" columns={COLUMNS} rows={CONTRACTORS} />
    </>
  )
}
