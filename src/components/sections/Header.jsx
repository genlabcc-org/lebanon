import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { NAV_LINKS } from '../../data/content'
import Button from '../ui/Button'
import { Calendar, User } from '../ui/Icons'
import Logo from '../ui/Logo'
import './Header.css'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    const onPointer = (event) => !headerRef.current.contains(event.target) && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header
      ref={headerRef}
      className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}
    >
      <div className="header__bar">
        <Logo uppercase />

        <nav className="header__nav" id="main-menu" aria-label="Main">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className="text-label" onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          {/* Phones show the icons, larger screens the words */}
          <Link to="/login" className="header__login text-label" aria-label="Login">
            <User size={20} />
            <span>Login</span>
          </Link>
          <Button href="#contact" className="header__book" aria-label="Book a Consult">
            <Calendar size={20} />
            <span>Book a Consult</span>
          </Button>
          <button
            type="button"
            className="header__toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
