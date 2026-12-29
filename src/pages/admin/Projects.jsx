import ProjectDocuments from '../../components/admin/project/ProjectDocuments'
import ProjectOverview from '../../components/admin/project/ProjectOverview'
import ProjectPage from '../../components/admin/project/ProjectPage'
import ProjectPeople from '../../components/admin/project/ProjectPeople'
import ProjectPrices from '../../components/admin/project/ProjectPrices'
import ProjectProgress from '../../components/admin/project/ProjectProgress'
import { PROJECTS } from '../../data/admin'

const TABS = {
  overview: { label: 'Overview', View: ProjectOverview },
  progress: { label: 'Progress', View: ProjectProgress },
  documents: { label: 'Documents', View: ProjectDocuments },
  prices: { label: 'Prices', View: ProjectPrices },
  people: { label: 'People', View: ProjectPeople },
}

export default function Projects() {
  return (
    <ProjectPage
      title="Projects"
      projects={PROJECTS}
      tabs={TABS}
      base="/admin/projects"
      area="Admin"
    />
  )
}
