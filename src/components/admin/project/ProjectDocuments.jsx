import { useUploads } from '../../../data/uploads'
import DocumentTable from '../DocumentTable'

export default function ProjectDocuments({ project, owner }) {
  const uploads = useUploads().filter(({ projectId }) => projectId === project.id)
  return (
    <DocumentTable
      title="Documents"
      documents={[...uploads, ...project.documents]}
      owner={owner}
    />
  )
}
