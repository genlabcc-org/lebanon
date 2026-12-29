import { Navigate, Route, Routes } from 'react-router'
import PanelShell from '../../components/admin/PanelShell'
import { Briefcase, FileIcon, HomeIcon, Wallet } from '../../components/ui/Icons'
import { CLIENT, CLIENT_AVATAR } from '../../data/client'
import ClientDashboard from './ClientDashboard'
import ClientDocuments from './ClientDocuments'
import ClientPayments from './ClientPayments'
import ClientProjects from './ClientProjects'

const PAGES = [
  { label: 'Dashboard', to: '/client', Icon: HomeIcon, end: true },
  { label: 'My Projects', to: '/client/projects', Icon: Briefcase },
  { label: 'Documents', to: '/client/documents', Icon: FileIcon },
  { label: 'Payments', to: '/client/payments', Icon: Wallet },
]

const USER = { name: CLIENT.name, role: 'Client', avatar: CLIENT_AVATAR, signOut: '/login' }

/* TODO: these pages are open to anyone. Before real data goes in, the server must
   check who is signed in and send only that client's own projects. */
export default function Client() {
  return (
    <PanelShell pages={PAGES} user={USER}>
      <Routes>
        <Route index element={<ClientDashboard />} />
        <Route path="projects/:id?/:tab?" element={<ClientProjects />} />
        <Route path="documents" element={<ClientDocuments />} />
        <Route path="payments" element={<ClientPayments />} />
        <Route path="*" element={<Navigate to="/client" replace />} />
      </Routes>
    </PanelShell>
  )
}
