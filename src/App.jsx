import { lazy, Suspense, useLayoutEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router'
import Home from './pages/Home'
import Login from './pages/Login'

// Loaded only when opened, so website visitors never download them
const Admin = lazy(() => import('./pages/admin/Admin'))
const Client = lazy(() => import('./pages/client/Client'))

/** New pages open at the top. Back/forward and #section links stay with the browser,
    and links with state={{ keepScroll: true }} (such as tabs) stay where they are. */
function ScrollToTop() {
  const { pathname, state } = useLocation()
  const keep = state?.keepScroll
  const isPop = useNavigationType() === 'POP'

  useLayoutEffect(() => {
    if (!isPop && !keep) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, isPop, keep])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/client/*" element={<Client />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
