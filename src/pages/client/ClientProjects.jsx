import DetailList from '../../components/admin/DetailList'
import PaymentsPanel from '../../components/admin/project/PaymentsPanel'
import ProjectDocuments from '../../components/admin/project/ProjectDocuments'
import ProjectOverview from '../../components/admin/project/ProjectOverview'
import ProjectPage from '../../components/admin/project/ProjectPage'
import ProjectProgress from '../../components/admin/project/ProjectProgress'
import StatRow from '../../components/admin/StatRow'
import Table from '../../components/admin/Table'
import UploadBox from '../../components/client/UploadBox'
import { formatMoneyShort, MANAGERS } from '../../data/admin'
import { CLIENT, CLIENT_PROJECTS, CLIENT_SCHEDULE } from '../../data/client'

/* Clients see the price and their payments, never the build budget or costs. */

function Overview({ project, base }) {
  const { price, paid, started, handover } = project
  return (
    <ProjectOverview
      project={project}
      base={base}
      schedule={CLIENT_SCHEDULE}
      stats={[
        { label: 'Contract price', value: formatMoneyShort(price) },
        { label: 'Paid so far', value: formatMoneyShort(paid), note: `${Math.round((paid / price) * 100)}%` },
        { label: 'Started', value: started },
        { label: 'Handover', value: handover },
      ]}
    />
  )
}

function Documents({ project }) {
  return (
    <>
      <UploadBox projects={[project]} from={CLIENT.name} />
      <ProjectDocuments project={project} owner={CLIENT.name} />
    </>
  )
}

function Payments({ project: { price, paid, payments } }) {
  const next = payments.find(({ status }) => status === 'Next')
  return (
    <>
      <StatRow
        stats={[
          { label: 'Contract price', value: formatMoneyShort(price) },
          { label: 'Paid so far', value: formatMoneyShort(paid) },
          { label: 'Left to pay', value: formatMoneyShort(price - paid) },
          next
            ? { label: 'Next payment', value: formatMoneyShort(next.amount), note: next.when.toLowerCase() }
            : { label: 'Next payment', value: 'None' },
        ]}
      />
      <PaymentsPanel title="Payments" payments={payments} />
    </>
  )
}

const VISIT_COLUMNS = [
  { key: 'type', label: 'Appointment' },
  { key: 'date', label: 'Date' },
  { key: 'time', label: 'Time' },
]

function People({ project }) {
  const { email, phone } = MANAGERS[project.manager]
  const visits = CLIENT_SCHEDULE.filter((item) => item.project === project.name)
  return (
    <>
      <section className="panel">
        <h2>Your contact</h2>
        <DetailList
          details={[
            ['Project manager', project.manager],
            ['Email', <a href={`mailto:${email}`}>{email}</a>],
            ['Phone', <a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a>],
            ['Type', project.type],
            ['Size', `${project.area} m²`],
            ['Address', project.place],
          ]}
        />
      </section>
      <section className="panel">
        <h2>Your appointments</h2>
        {visits.length > 0 ? <Table columns={VISIT_COLUMNS} rows={visits} /> : <p>Nothing scheduled.</p>}
      </section>
    </>
  )
}

const TABS = {
  overview: { label: 'Overview', View: Overview },
  progress: { label: 'Progress', View: ProjectProgress },
  documents: { label: 'Documents', View: Documents },
  payments: { label: 'Payments', View: Payments },
  people: { label: 'Contact', View: People },
}

export default function ClientProjects() {
  return (
    <ProjectPage
      title="My Projects"
      projects={CLIENT_PROJECTS}
      tabs={TABS}
      base="/client/projects"
      area="Client"
    />
  )
}
