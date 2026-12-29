import { useState } from 'react'
import { BRAND, CONTACT } from '../../data/content'
import Button from '../ui/Button'
import { Facebook, Instagram, LinkedIn, Mail, Phone, Pin, Twitter } from '../ui/Icons'
import Logo from '../ui/Logo'
import './Footer.css'

const SOCIALS = [
  { label: 'Instagram', Icon: Instagram, href: 'https://www.instagram.com/' },
  { label: 'Facebook', Icon: Facebook, href: 'https://www.facebook.com/' },
  { label: 'LinkedIn', Icon: LinkedIn, href: 'https://www.linkedin.com/' },
  { label: 'Twitter', Icon: Twitter, href: 'https://x.com/' },
]

const LINKS = [
  { label: 'About us', href: '#about' },
  { label: 'Our team', href: '#team' },
  { label: 'Blogs', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const [notice, setNotice] = useState('')

  // TODO: send the address to a mailing-list service
  const onSubmit = (event) => {
    event.preventDefault()
    setNotice('Sign-up is not connected yet.')
  }

  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <Logo />
          <p className="text-small">
            Designing and building custom homes in every corner of Lebanon.
          </p>
          <ul className="footer__socials">
            {SOCIALS.map(({ label, Icon, href }) => (
              <li key={label}>
                <a href={href} aria-label={label} target="_blank" rel="noreferrer">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer__links text-small" aria-label="Footer">
          <h2 className="footer__title">Quick Links</h2>
          <ul>
            {LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <address className="footer__contact text-small">
          <h2 className="footer__title">Contact</h2>
          <ul>
            <li>
              <Pin size={20} />
              <span>{CONTACT.address}</span>
            </li>
            <li>
              <Mail size={20} />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <Phone size={20} />
              <a href={`tel:${CONTACT.phone.replaceAll(' ', '')}`}>{CONTACT.phone}</a>
            </li>
          </ul>
        </address>

        <form className="footer__form" onSubmit={onSubmit}>
          <h2 className="text-h3">Stay Informed</h2>
          <div className="footer__field">
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              aria-label="Email address"
              placeholder="Enter your email here"
            />
            <Button type="submit">Submit</Button>
          </div>
          <p className="text-small" role="status">
            {notice || 'Building advice, project news and design ideas, sent to your inbox.'}
          </p>
        </form>
      </div>

      <div className="footer__bottom text-small">
        <p>
          © {new Date().getFullYear()} {BRAND} Custom Homes. All rights reserved.
        </p>
        <a href="#privacy">Privacy Policy</a>
      </div>
    </footer>
  )
}
