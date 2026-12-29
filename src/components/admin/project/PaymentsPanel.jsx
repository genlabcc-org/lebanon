import { formatMoney } from '../../../data/admin'
import Status from '../Status'
import Table from '../Table'

const COLUMNS = [
  { key: 'name', label: 'Payment' },
  { key: 'when', label: 'Due' },
  { key: 'status', label: 'Status', render: ({ status }) => <Status>{status}</Status> },
  { key: 'amount', label: 'Amount', numeric: true, render: ({ amount }) => formatMoney(amount) },
]

export default function PaymentsPanel({ title, payments }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      <Table columns={COLUMNS} rows={payments} />
    </section>
  )
}
