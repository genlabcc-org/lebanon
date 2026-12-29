import { Link } from 'react-router'
import Meter from './Meter'

export default function ProgressPanel({ title, projects, base }) {
  return (
    <section className="panel">
      <div className="panel__head">
        <h2>{title}</h2>
        <Link to={base}>View projects</Link>
      </div>
      <ul>
        {projects.map(({ id, name, stage, progress, image }) => (
          <li key={id}>
            <Link to={`${base}/${id}`} className="progress">
              <img src={image} alt="" />
              <span className="progress__name">{name}</span>
              <span className="progress__stage">{stage}</span>
              <Meter value={progress} />
              <span className="progress__value">{progress}%</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
