import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation } from 'react-router'
import { Search } from '../ui/Icons'
import './PanelHeader.css'

/** The header on every admin and client page: title on the left, search on the right.
    On phones the search is an icon; tapping it swaps the title for the search bar. */
export default function PanelHeader({ title, text, children }) {
  // Remembers which page the search was opened on, so moving to another page closes it
  const { pathname } = useLocation()
  const [openedOn, setOpenedOn] = useState(null)
  const searching = openedOn === pathname
  const searchRef = useRef(null)

  const openSearch = () => {
    // Show the field first: phones only open the keyboard if it is focused right away
    flushSync(() => setOpenedOn(pathname))
    searchRef.current.querySelector('input').focus()
  }

  const closeIfEmpty = (event) => {
    const leaving = !event.currentTarget.contains(event.relatedTarget)
    if (leaving && event.currentTarget.querySelector('input').value === '') setOpenedOn(null)
  }

  return (
    <header className={`panel-header ${searching ? 'is-searching' : ''}`}>
      <div className="panel-header__title">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      <button type="button" className="panel-header__open" aria-label="Search" onClick={openSearch}>
        <Search size={20} />
      </button>
      <div
        ref={searchRef}
        className="panel-header__search"
        onBlur={closeIfEmpty}
        onKeyDown={(event) => event.key === 'Escape' && setOpenedOn(null)}
        onClick={(event) => event.target.closest('a, .search__clear') && setOpenedOn(null)}
      >
        {children}
      </div>
    </header>
  )
}
