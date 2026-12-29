import { Navigate, Route, Routes } from 'react-router'
import PanelShell from '../../components/admin/PanelShell'
import { Briefcase, Calendar, HardHat, HomeIcon, Users } from '../../components/ui/Icons'
import { ADMIN_AVATAR } from '../../data/admin'
import Clients from './Clients'
import Contractors from './Contractors'
import Dashboard from './Dashboard'
import Projects from './Projects'
import Schedule from './Schedule'

const PAGES = [
  { label: 'Dashboard', to: '/admin', Icon: HomeIcon, end: true },
  { label: 'Projects', to: '/admin/projects', Icon: Briefcase },
  { label: 'Clients', to: '/admin/clients', Icon: Users },
  { label: 'Contractors', to: '/admin/contractors', Icon: HardHat },
  { label: 'Schedule', to: '/admin/schedule', Icon: Calendar },
]

const USER = {
  name: 'Daniel Khoury',
  role: 'Admin',
  avatar: ADMIN_AVATAR,
  signOut: '/login?as=admin',
}

/* TODO: these pages are open to anyone. Before real data goes in, the server must
   check that the visitor is a signed-in admin. */
export default function Admin() {
  return (
    <PanelShell pages={PAGES} user={USER}>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="projects/:id?/:tab?" element={<Projects />} />
        <Route path="clients" element={<Clients />} />
        <Route path="contractors" element={<Contractors />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </PanelShell>
  )
}
