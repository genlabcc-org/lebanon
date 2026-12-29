import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { PROJECT_GROUPS } from '../../data/admin'
import './ProjectList.css'

/** Switching project keeps the open tab, so the same page can be compared. */
export default function ProjectList({ projects: all, base, selectedId, tab }) {
  const listRef = useRef(null)

  // On phones the list is a sideways row: keep the open project in view
  useEffect(() => {
    const list = listRef.current
    const selected = list.querySelector('[aria-current]')
    if (selected) list.scrollLeft = selected.offsetLeft - (list.clientWidth - selected.offsetWidth) / 2
  }, [selectedId])

  const groups = PROJECT_GROUPS.map((group) => ({
    ...group,
    projects: all.filter((project) => project.group === group.key),
  })).filter(({ projects }) => projects.length > 0)

  return (
    <aside ref={listRef} className="project-list" aria-label="Project list">
      {groups.map(({ key, label, projects }) => (
        <section key={key}>
          <h2>
            {label} <span>{projects.length}</span>
          </h2>
          <ul>
            {projects.map(({ id, name, place, image, progress }) => (
              <li key={id}>
                <Link
                  to={`${base}/${id}${tab === 'overview' ? '' : `/${tab}`}`}
                  className="listing"
                  aria-current={id === selectedId ? 'true' : undefined}
                >
                  <img src={image} alt="" />
                  <span className="listing__text">
                    <span className="listing__name">{name}</span>
                    <span className="listing__place">{place}</span>
                  </span>
                  <span className="listing__progress">{progress}%</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </aside>
  )
}
