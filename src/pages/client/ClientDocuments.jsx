import { useState } from 'react'
import DocumentTable from '../../components/admin/DocumentTable'
import PanelHeader from '../../components/admin/PanelHeader'
import SearchBox from '../../components/admin/SearchBox'
import UploadBox from '../../components/client/UploadBox'
import { BRAND } from '../../data/content'
import { CLIENT, CLIENT_PROJECTS } from '../../data/client'
import { useUploads } from '../../data/uploads'

const nameOf = Object.fromEntries(CLIENT_PROJECTS.map(({ id, name }) => [id, name]))
const PROJECT_DOCUMENTS = CLIENT_PROJECTS.flatMap(({ id, name, documents }) =>
  documents.map((doc) => ({ ...doc, id: `${id}-${doc.id}`, project: name })),
)

export default function ClientDocuments() {
  const [query, setQuery] = useState('')
  const uploads = useUploads()
    .filter(({ projectId }) => projectId in nameOf)
    .map((upload) => ({ ...upload, project: nameOf[upload.projectId] }))

  return (
    <>
      <title>{`Documents · ${BRAND} Client`}</title>
      <PanelHeader title="Documents" text="Contracts, drawings and everything you have shared">
        <SearchBox label="Search documents" value={query} onChange={setQuery} />
      </PanelHeader>
      <UploadBox projects={CLIENT_PROJECTS} from={CLIENT.name} />
      <DocumentTable
        title="All documents"
        documents={[...uploads, ...PROJECT_DOCUMENTS]}
        owner={CLIENT.name}
        query={query}
        showProject
      />
    </>
  )
}
