import { formatMoney, formatMoneyShort } from '../../../data/admin'
import Meter from '../Meter'
import StatRow from '../StatRow'
import Table from '../Table'
import PaymentsPanel from './PaymentsPanel'

const left = ({ budget, spent }) =>
  spent > budget ? `${formatMoney(spent - budget)} over` : formatMoney(budget - spent)

const COSTS = [
  { key: 'name', label: 'Phase' },
  { key: 'bar', label: 'Budget used', render: ({ budget, spent }) => <Meter value={(spent / budget) * 100} /> },
  { key: 'budget', label: 'Budget', numeric: true, render: ({ budget }) => formatMoney(budget) },
  { key: 'spent', label: 'Spent', numeric: true, render: ({ spent }) => formatMoney(spent) },
  { key: 'left', label: 'Left', numeric: true, render: left },
]

export default function ProjectPrices({ project }) {
  const { price, paid, budget, spent, phases, payments } = project
  return (
    <>
      <StatRow
        stats={[
          { label: 'Contract price', value: formatMoneyShort(price) },
          { label: 'Paid by client', value: formatMoneyShort(paid), note: `${Math.round((paid / price) * 100)}%` },
          { label: 'Build budget', value: formatMoneyShort(budget) },
          { label: 'Spent so far', value: formatMoneyShort(spent), note: `${Math.round((spent / budget) * 100)}%` },
        ]}
      />
      <section className="panel">
        <h2>Costs by phase</h2>
        <Table columns={COSTS} rows={phases} />
      </section>
      <PaymentsPanel title="Client payments" payments={payments} />
    </>
  )
}
