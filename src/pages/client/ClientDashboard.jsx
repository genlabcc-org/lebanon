import { Link } from 'react-router'
import AppointmentRows from '../../components/admin/AppointmentRows'
import DashboardPhoto from '../../components/admin/DashboardPhoto'
import PanelHeader from '../../components/admin/PanelHeader'
import ProgressPanel from '../../components/admin/ProgressPanel'
import ProjectSearch from '../../components/admin/ProjectSearch'
import StatRow from '../../components/admin/StatRow'
import UploadBox from '../../components/client/UploadBox'
import { BRAND } from '../../data/content'
import { formatMoneyShort } from '../../data/admin'
import { CLIENT, CLIENT_PROJECTS, CLIENT_SCHEDULE } from '../../data/client'
import { useUploads } from '../../data/uploads'
import '../../components/admin/Dashboard.css'

const total = (key) => CLIENT_PROJECTS.reduce((sum, project) => sum + project[key], 0)
const inBuild = CLIENT_PROJECTS.filter(({ group }) => group !== 'completed')
const nextPayment = inBuild.flatMap(({ payments }) => payments).find(({ status }) => status === 'Next')

const STATS = [
  { label: 'My projects', value: CLIENT_PROJECTS.length, note: `${inBuild.length} in build` },
  { label: 'Paid so far', value: formatMoneyShort(total('paid')), note: `of ${formatMoneyShort(total('price'))}` },
  nextPayment
    ? { label: 'Next payment', value: formatMoneyShort(nextPayment.amount), note: nextPayment.when.toLowerCase() }
    : { label: 'Next payment', value: 'None' },
  { label: 'Next handover', value: inBuild[0]?.handover ?? 'Done' },
]

export default function ClientDashboard() {
  const uploads = useUploads()
  const documents = [
    ...uploads.filter(({ from }) => from === CLIENT.name),
    ...CLIENT_PROJECTS[0].documents,
  ].slice(0, 4)

  return (
    <>
      <title>{`Dashboard · ${BRAND} Client`}</title>

      <PanelHeader
        title={`Welcome back, ${CLIENT.name.split(' ')[0]}`}
        text="Here is how your build is going"
      >
        <ProjectSearch projects={CLIENT_PROJECTS} base="/client/projects" />
      </PanelHeader>

      <DashboardPhoto projects={CLIENT_PROJECTS} base="/client/projects" />
      <StatRow stats={STATS} />

      <div className="dashboard">
        <ProgressPanel title="My projects" projects={CLIENT_PROJECTS} base="/client/projects" />

        <section className="panel">
          <div className="panel__head">
            <h2>Coming up</h2>
          </div>
          <AppointmentRows appointments={CLIENT_SCHEDULE} detail={({ project }) => project} />
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2>Latest documents</h2>
            <Link to="/client/documents">View documents</Link>
          </div>
          <ul>
            {documents.map(({ id, name, type, from, added }) => (
              <li key={id} className="dashboard__row">
                <span>
                  <strong>{name}</strong>
                  {type} · from {from ? 'you' : BRAND}
                </span>
                <span className="dashboard__when">{added}</span>
              </li>
            ))}
          </ul>
        </section>

        <UploadBox projects={CLIENT_PROJECTS} from={CLIENT.name} />
      </div>
    </>
  )
}
