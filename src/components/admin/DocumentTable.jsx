import { useState } from 'react'
import { BRAND } from '../../data/content'
import { removeUpload } from '../../data/uploads'
import SearchBox from './SearchBox'
import Table from './Table'
import './DocumentTable.css'

/** Searchable list of documents and uploads. Pass `owner` to let that person
    remove their own uploads; `showProject` adds a project column. When the page
    header already has the search, pass its text as `query`. */
export default function DocumentTable({ title, documents, owner, query, showProject = false }) {
  const [ownQuery, setOwnQuery] = useState('')
  const text = query ?? ownQuery
  const term = text.trim().toLowerCase()
  const found = documents
    .map((doc) => ({ from: BRAND, ...doc }))
    .filter(({ name, type, from, project = '' }) =>
      `${name} ${type} ${from} ${project}`.toLowerCase().includes(term),
    )

  const columns = [
    { key: 'name', label: 'Document' },
    ...(showProject ? [{ key: 'project', label: 'Project' }] : []),
    { key: 'type', label: 'Type' },
    { key: 'from', label: 'From' },
    { key: 'added', label: 'Added' },
    { key: 'size', label: 'Size' },
    {
      key: 'file',
      label: 'File',
      render: ({ id, name, url, from }) =>
        url ? (
          <span className="document-actions">
            <a href={url} download={name} aria-label={`Download ${name}`}>
              Download
            </a>
            {from === owner && (
              <button type="button" aria-label={`Remove ${name}`} onClick={() => removeUpload(id)}>
                Remove
              </button>
            )}
          </span>
        ) : (
          'Sample'
        ),
    },
  ]

  return (
    <section className="panel">
      <div className="panel__head">
        <h2>
          {title} ({found.length})
        </h2>
        {query === undefined && (
          <SearchBox label="Search documents" value={ownQuery} onChange={setOwnQuery} />
        )}
      </div>
      {found.length > 0 ? (
        <Table columns={columns} rows={found} />
      ) : (
        <p>Nothing matches “{text}”.</p>
      )}
    </section>
  )
}
