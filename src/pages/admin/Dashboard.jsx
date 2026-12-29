import { Link } from 'react-router'
import AppointmentRows from '../../components/admin/AppointmentRows'
import DashboardPhoto from '../../components/admin/DashboardPhoto'
import Meter from '../../components/admin/Meter'
import PanelHeader from '../../components/admin/PanelHeader'
import ProgressPanel from '../../components/admin/ProgressPanel'
import ProjectSearch from '../../components/admin/ProjectSearch'
import StatRow from '../../components/admin/StatRow'
import Status from '../../components/admin/Status'
import { BRAND } from '../../data/content'
import { CLIENTS, CONTRACTORS, formatMoneyShort, PROJECTS, SCHEDULE } from '../../data/admin'
import '../../components/admin/Dashboard.css'

const active = PROJECTS.filter(({ group }) => group !== 'completed')
const behind = active.filter(({ status }) => status === 'Behind schedule').length
const onSite = CONTRACTORS.filter(({ status }) => status === 'On site').length
const total = (key) => active.reduce((sum, project) => sum + project[key], 0)
const largestBudget = Math.max(...active.map(({ budget }) => budget))

const STATS = [
  { label: 'Active projects', value: active.length, note: `${behind} behind schedule` },
  { label: 'Contract value', value: formatMoneyShort(total('price')), note: 'active projects' },
  { label: 'Spent so far', value: formatMoneyShort(total('spent')), note: `of ${formatMoneyShort(total('budget'))}` },
  { label: 'Contractors on site', value: onSite, note: `of ${CONTRACTORS.length}` },
]

export default function Dashboard() {
  return (
    <>
      <title>{`Dashboard · ${BRAND} Admin`}</title>

      <PanelHeader title="Dashboard" text="Everything happening across your projects">
        <ProjectSearch projects={PROJECTS} base="/admin/projects" />
      </PanelHeader>

      <DashboardPhoto projects={active} base="/admin/projects" />

      <StatRow stats={STATS} />

      <div className="dashboard">
        <ProgressPanel title="Project progress" projects={active} base="/admin/projects" />

        <section className="panel">
          <div className="panel__head">
            <h2>Coming up</h2>
            <Link to="/admin/schedule">View schedule</Link>
          </div>
          <AppointmentRows
            appointments={SCHEDULE.slice(0, 5)}
            detail={({ person, project }) => `${person} · ${project}`}
          />
        </section>

        <section className="panel">
          <div className="panel__head">
            <div>
              <h2>Budget and spending</h2>
              <p className="dashboard__hint">Bar length shows the budget, the yellow part is spent</p>
            </div>
          </div>
          <ul>
            {active.map(({ id, name, budget, spent }) => (
              <li key={id}>
                <Link to={`/admin/projects/${id}/prices`} className="budget">
                  <span className="progress__name">{name}</span>
                  <Meter value={(spent / budget) * 100} width={(budget / largestBudget) * 100} />
                  <span className="progress__value">
                    {formatMoneyShort(spent)} of {formatMoneyShort(budget)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel">
          <div className="panel__head">
            <h2>Newest clients</h2>
            <Link to="/admin/clients">View clients</Link>
          </div>
          <ul>
            {CLIENTS.slice(0, 4).map(({ id, name, project, status }) => (
              <li key={id} className="dashboard__row">
                <span>
                  <strong>{name}</strong>
                  {project}
                </span>
                <Status>{status}</Status>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
