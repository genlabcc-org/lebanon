import { useId, useState } from 'react'
import { ACCEPTED, addUploads } from '../../data/uploads'
import { Upload } from '../ui/Icons'
import './UploadBox.css'

/** Choose or drop files. With several projects, the client picks which one. */
export default function UploadBox({ projects, from }) {
  const inputId = useId()
  const [projectId, setProjectId] = useState(projects[0].id)
  const [dragging, setDragging] = useState(false)
  const [result, setResult] = useState(null)

  const upload = (files) => {
    if (files.length > 0) setResult(addUploads(files, { projectId, from }))
  }

  return (
    <section className="panel">
      <div className="panel__head">
        <h2>Upload documents</h2>
        {projects.length > 1 && (
          <select
            className="upload__project"
            aria-label="Project for this upload"
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
          >
            {projects.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        )}
      </div>

      <input
        id={inputId}
        className="upload__input"
        type="file"
        multiple
        accept={ACCEPTED.map((extension) => `.${extension}`).join(',')}
        onChange={(event) => {
          upload([...event.target.files])
          event.target.value = '' // lets the same file be chosen again
        }}
      />
      <label
        htmlFor={inputId}
        className={`upload__drop ${dragging ? 'is-dragging' : ''}`}
        onDragOver={(event) => {
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          upload([...event.dataTransfer.files])
        }}
      >
        <Upload size={22} />
        <span>
          <strong>Choose files</strong> or drop them here
        </span>
        <small>PDF, photos, Word, Excel or DWG, up to 20 MB each</small>
      </label>

      <div className="upload__result" role="status">
        {result?.count > 0 && (
          <p>
            {result.count} {result.count === 1 ? 'file' : 'files'} added.
          </p>
        )}
        {result?.errors.map((error) => (
          <p key={error}>{error}</p>
        ))}
      </div>
      <p className="upload__note">
        Preview only: files stay in this browser tab and disappear when you refresh.
      </p>
    </section>
  )
}
