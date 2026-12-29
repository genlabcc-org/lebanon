import { Link, useParams } from 'react-router'
import { BRAND } from '../../../data/content'
import PanelHeader from '../PanelHeader'
import ProjectList from '../ProjectList'
import ProjectSearch from '../ProjectSearch'
import Status from '../Status'
import ProjectPhoto from './ProjectPhoto'
import './ProjectPage.css'

/** The project list beside one project's tabs. Both live in the address, such as
    /admin/projects/ehden/prices. tabs: { overview: { label, View }, ... } */
export default function ProjectPage({ title, projects, tabs, base, area }) {
  const params = useParams()
  const project = projects.find(({ id }) => id === params.id) ?? projects[0]
  const tab = Object.hasOwn(tabs, params.tab ?? '') ? params.tab : 'overview'
  const { label, View } = tabs[tab]
  const projectBase = `${base}/${project.id}`

  return (
    <>
      <title>{`${project.name}, ${label} · ${BRAND} ${area}`}</title>
      <PanelHeader title={title} text={`${projects.length} projects`}>
        <ProjectSearch projects={projects} base={base} />
      </PanelHeader>

      <div className="projects-page">
        <ProjectList projects={projects} base={base} selectedId={project.id} tab={tab} />

        <div className="projects-page__details">
          <ProjectPhoto project={project} />

          <header className="panel project-header">
            <div className="project-header__title">
              <div>
                <h2>{project.name}</h2>
                <p>{project.place}</p>
              </div>
              <Status>{project.status}</Status>
            </div>
            <nav className="project-tabs" aria-label="Project">
              {Object.entries(tabs).map(([key, item]) => (
                <Link
                  key={key}
                  to={key === 'overview' ? projectBase : `${projectBase}/${key}`}
                  state={{ keepScroll: true }}
                  aria-current={key === tab ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>

          <View key={project.id} project={project} base={projectBase} />
        </div>
      </div>
    </>
  )
}
