import PanelMenu from './PanelMenu'
import './PanelShell.css'

/** The menu, background and page area used by both the admin and client areas. */
export default function PanelShell({ pages, user, children }) {
  return (
    <div className="admin">
      <meta name="robots" content="noindex" />
      <PanelMenu pages={pages} user={user} />
      <main className="admin__main">{children}</main>
    </div>
  )
}
