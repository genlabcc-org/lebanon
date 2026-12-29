import DataTable from '../../components/admin/DataTable'
import Status from '../../components/admin/Status'
import { BRAND } from '../../data/content'
import { CLIENTS } from '../../data/admin'

const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'project', label: 'Project' },
  { key: 'status', label: 'Status', render: ({ status }) => <Status>{status}</Status> },
  { key: 'added', label: 'Added' },
]

export default function Clients() {
  return (
    <>
      <title>{`Clients · ${BRAND} Admin`}</title>
      <DataTable title="Clients" noun="client" columns={COLUMNS} rows={CLIENTS} />
    </>
  )
}
