import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { LogOut } from '../ui/Icons'
import Logo from '../ui/Logo'
import './PanelMenu.css'

/** Side menu on desktop, top bar on tablets, floating pill on phones.
    pages: [{ label, to, Icon, end? }]. user: { name, role, avatar, signOut }. */
export default function PanelMenu({ pages, user }) {
  const [open, setOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const onPointer = (event) => !profileRef.current.contains(event.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header className="menu">
      <Logo home />

      <nav className="menu__nav" aria-label="Main">
        {pages.map(({ label, to, Icon, end }) => (
          <NavLink key={to} to={to} end={end} className="menu__link">
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="menu__user">
        <img src={user.avatar} alt="" />
        <span>
          <strong>{user.name}</strong>
          {user.role}
        </span>
        <Link to={user.signOut} aria-label="Sign out" title="Sign out">
          <LogOut size={18} />
        </Link>
      </div>

      {/* Phones only: the photo in the pill opens a small profile card */}
      <div className="menu__profile" ref={profileRef}>
        <button
          type="button"
          aria-label="Profile"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <img src={user.avatar} alt="" />
        </button>
        {open && (
          <div className="menu__card">
            <p>
              <strong>{user.name}</strong>
              {user.role}
            </p>
            <Link to="/">Back to website</Link>
            <Link to={user.signOut}>
              Sign out <LogOut size={18} />
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}
