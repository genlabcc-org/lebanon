import PanelHeader from '../../components/admin/PanelHeader'
import PaymentsPanel from '../../components/admin/project/PaymentsPanel'
import ProjectSearch from '../../components/admin/ProjectSearch'
import StatRow from '../../components/admin/StatRow'
import { BRAND } from '../../data/content'
import { formatMoneyShort } from '../../data/admin'
import { CLIENT_PROJECTS } from '../../data/client'

const total = (key) => CLIENT_PROJECTS.reduce((sum, project) => sum + project[key], 0)
const next = CLIENT_PROJECTS.flatMap(({ payments }) => payments).find(({ status }) => status === 'Next')

export default function ClientPayments() {
  return (
    <>
      <title>{`Payments · ${BRAND} Client`}</title>
      <PanelHeader title="Payments" text="What you have paid and what comes next">
        <ProjectSearch projects={CLIENT_PROJECTS} base="/client/projects" />
      </PanelHeader>
      <StatRow
        stats={[
          { label: 'Total price', value: formatMoneyShort(total('price')) },
          { label: 'Paid so far', value: formatMoneyShort(total('paid')) },
          { label: 'Left to pay', value: formatMoneyShort(total('price') - total('paid')) },
          next
            ? { label: 'Next payment', value: formatMoneyShort(next.amount), note: next.when.toLowerCase() }
            : { label: 'Next payment', value: 'None' },
        ]}
      />
      {CLIENT_PROJECTS.map(({ id, name, payments }) => (
        <PaymentsPanel key={id} title={name} payments={payments} />
      ))}
    </>
  )
}
