import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import ProjectPhoto from './project/ProjectPhoto'
import './DashboardPhoto.css'

const SLIDE_MS = 5000

/** Large project photos that slide on their own, with thumbnails to pick one.
    They pause while the pointer or keyboard focus is on them. */
export default function DashboardPhoto({ projects, base }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const project = projects[index]

  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setTimeout(() => setIndex((index + 1) % projects.length), SLIDE_MS)
    return () => clearTimeout(timer)
  }, [index, paused, projects.length])

  return (
    <section
      className="dashboard-photo"
      aria-label="Project photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={(event) => event.target.matches(':focus-visible') && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <ProjectPhoto project={project}>
        <div className="dashboard-photo__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {projects.map(({ id, image }) => (
            <img key={id} src={image} alt="" />
          ))}
        </div>
      </ProjectPhoto>
      <div className="dashboard-photo__title">
        <h2>{project.name}</h2>
        <p>{project.place}</p>
      </div>
      <Link to={`${base}/${project.id}`} className="dashboard-photo__open">
        Open project
      </Link>
      <div className="dashboard-photo__thumbs">
        {projects.map(({ id, name, image }, i) => (
          <button
            key={id}
            type="button"
            aria-label={`Show ${name}`}
            aria-pressed={i === index}
            title={name}
            onClick={() => setIndex(i)}
          >
            <img src={image} alt="" />
          </button>
        ))}
      </div>
    </section>
  )
}
