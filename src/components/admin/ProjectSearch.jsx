import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import SearchBox from './SearchBox'
import './ProjectSearch.css'

/** Finds projects while typing. Enter opens the first match, Escape clears. */
export default function ProjectSearch({ projects, base }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const term = query.trim().toLowerCase()
  const found = projects.filter(({ name, place, stage, status, manager }) =>
    `${name} ${place} ${stage} ${status} ${manager}`.toLowerCase().includes(term),
  )

  const close = () => {
    setQuery('')
    setOpen(false)
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') close()
    if (event.key === 'Enter' && term && found.length > 0) {
      navigate(`${base}/${found[0].id}`)
      event.target.blur()
      close()
    }
  }

  return (
    <div
      className="project-search"
      onFocus={() => setOpen(true)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
    >
      <SearchBox
        label="Search projects"
        value={query}
        onChange={setQuery}
        onKeyDown={onKeyDown}
        autoComplete="off"
      />
      {open && term && (
        // Safari would close the list on press, before the click reaches a project
        <div className="project-search__results" onMouseDown={(event) => event.preventDefault()}>
          <p role="status">
            {found.length === 0
              ? `No projects match “${query}”.`
              : `${found.length} ${found.length === 1 ? 'project' : 'projects'}`}
          </p>
          <ul>
            {found.map(({ id, name, place, image, progress }) => (
              <li key={id}>
                <Link to={`${base}/${id}`} onClick={close}>
                  <img src={image} alt="" />
                  <span>
                    <strong>{name}</strong>
                    {place}
                  </span>
                  {progress}%
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
