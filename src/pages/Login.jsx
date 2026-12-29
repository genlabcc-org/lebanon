import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import adminImage from '../assets/images/statement.jpg'
import clientImage from '../assets/images/project-2.jpg'
import Button from '../components/ui/Button'
import GoogleLogo from '../components/ui/GoogleLogo'
import Logo from '../components/ui/Logo'
import { BRAND } from '../data/content'
import './Login.css'

const ROLES = {
  client: {
    label: 'Client login',
    title: 'Welcome back',
    text: 'Sign in to follow your build, see updates and find your documents.',
    image: clientImage,
    caption: 'Your home, every step of the way.',
  },
  admin: {
    label: 'Admin login',
    title: 'Team access',
    text: 'For staff only. Sign in to manage projects, clients and site content.',
    image: adminImage,
    caption: 'Every project, managed in one place.',
  },
}

function LoginForm({ role }) {
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')
  const navigate = useNavigate()

  // TODO: send { role, email, password } to the auth service. The server must
  // decide who is an admin; never trust the role chosen here.
  // For now nothing is checked: each login opens its sample area as a design preview.
  const onSubmit = (event) => {
    event.preventDefault()
    navigate(role === 'admin' ? '/admin' : '/client')
  }

  // TODO: start the Google sign-in flow
  const onGoogle = () => setNotice('Google login is not connected yet.')

  return (
    <form className="login__form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="you@example.com"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <div className="field__control">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            className="login__show"
            aria-pressed={showPassword}
            aria-label="Show password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>
      <Button type="submit" variant={role === 'admin' ? 'dark' : 'accent'}>
        {role === 'admin' ? 'Sign in as admin' : 'Sign in as client'}
      </Button>
      <p className="login__or text-small">or</p>
      <Button variant="outline" onClick={onGoogle}>
        <GoogleLogo size={18} />
        Continue with Google
      </Button>
      <p className="login__notice text-small" role="status">
        {notice}
      </p>
    </form>
  )
}

/** /login opens the client login, /login?as=admin the admin login. */
export default function Login() {
  const [params, setParams] = useSearchParams()
  const role = params.get('as') === 'admin' ? 'admin' : 'client'
  const { label, title, text, image, caption } = ROLES[role]

  return (
    <div className="login">
      <title>{`${label} · ${BRAND}`}</title>

      <div className="login__visual">
        <img key={image} src={image} alt="" />
        <Logo uppercase home />
        <p className="text-h3">{caption}</p>
      </div>

      <main className="login__panel">
        <div className="login__content">
          <div className="login__switch" role="group" aria-label="Choose a login">
            {Object.entries(ROLES).map(([key, item]) => (
              <button
                key={key}
                type="button"
                aria-pressed={key === role}
                onClick={() => setParams(key === 'admin' ? { as: key } : {}, { replace: true })}
              >
                {item.label}
              </button>
            ))}
          </div>

          <h1 className="text-h2">{title}</h1>
          <p className="text-small">{text}</p>

          {/* The key clears the form when switching between the two logins */}
          <LoginForm key={role} role={role} />

          <Link to="/" className="login__back text-small">
            Back to website
          </Link>
        </div>
      </main>
    </div>
  )
}
