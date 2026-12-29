import { Link } from 'react-router'
import { BRAND } from '../../data/content'

/** Brand name as text until the real logo arrives: swap `name` for an <img> here.
    `home` links to the home page from other pages. */
export default function Logo({ uppercase = false, home = false }) {
  const name = uppercase ? BRAND.toUpperCase() : BRAND

  return home ? (
    <Link to="/" className="logo" aria-label={`${BRAND}, home`}>
      {name}
    </Link>
  ) : (
    <a href="#top" className="logo" aria-label={`${BRAND}, back to top`}>
      {name}
    </a>
  )
}
