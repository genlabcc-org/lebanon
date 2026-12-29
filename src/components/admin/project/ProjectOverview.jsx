import { Link } from 'react-router'
import { formatMoneyShort, SCHEDULE } from '../../../data/admin'
import Meter from '../Meter'
import StatRow from '../StatRow'
import './ProjectOverview.css'

const adminStats = ({ price, spent, budget, started, handover }) => [
  { label: 'Contract price', value: formatMoneyShort(price) },
  { label: 'Spent so far', value: formatMoneyShort(spent), note: `of ${formatMoneyShort(budget)}` },
  { label: 'Started', value: started },
  { label: 'Handover', value: handover },
]

/** stats and schedule can be replaced, so clients see their own version. */
export default function ProjectOverview({
  project,
  base,
  stats = adminStats(project),
  schedule = SCHEDULE,
}) {
  const { name, phases, documents } = project
  const appointments = schedule.filter((item) => item.project === name)

  return (
    <>
      <StatRow stats={stats} />

      <div className="project-columns">
        <section className="panel">
          <div className="panel__head">
            <h2>Progress</h2>
            <Link to={`${base}/progress`}>View all</Link>
          </div>
          <ul>
            {phases.map((phase) => (
              <li key={phase.id} className="phase-line">
                <span>{phase.name}</span>
                <Meter value={phase.done} />
                <span className="phase-line__value">{phase.done}%</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="project-side">
          <section className="panel">
            <div className="panel__head">
              <h2>Latest documents</h2>
              <Link to={`${base}/documents`}>View all</Link>
            </div>
            <ul>
              {documents.slice(0, 3).map((doc) => (
                <li key={doc.id} className="info-line">
                  <strong>{doc.name}</strong>
                  <span>{doc.added}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="panel">
            <div className="panel__head">
              <h2>Coming up</h2>
              <Link to={`${base}/people`}>View all</Link>
            </div>
            <ul>
              {appointments.map((item) => (
                <li key={item.id} className="info-line">
                  <strong>{item.type}</strong>
                  <span>
                    {item.date.split(',')[0]}, {item.time}
                  </span>
                </li>
              ))}
            </ul>
            {appointments.length === 0 && <p>Nothing scheduled.</p>}
          </section>
        </div>
      </div>
    </>
  )
}
