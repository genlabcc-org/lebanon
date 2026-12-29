import { useSyncExternalStore } from 'react'

/* Uploaded files, shared by the client and admin areas.
   TODO: send them to a server. For now they stay in this browser tab's memory
   and are gone after a refresh. */
let uploads = []
const listeners = new Set()

function setUploads(next) {
  uploads = next
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const useUploads = () => useSyncExternalStore(subscribe, () => uploads)

export const ACCEPTED = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx', 'xls', 'xlsx', 'dwg']
const MAX_MB = 20

const today = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' })
const extensionOf = (name) => name.split('.').pop().toLowerCase()
const formatSize = (bytes) =>
  bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${(bytes / 1e6).toFixed(1)} MB`

/** Adds the files that pass the checks. Returns one message per rejected file. */
export function addUploads(files, { projectId, from }) {
  const errors = []
  const added = []

  for (const file of files) {
    if (!ACCEPTED.includes(extensionOf(file.name))) {
      errors.push(`${file.name}: this file type isn’t accepted.`)
    } else if (file.size > MAX_MB * 1e6) {
      errors.push(`${file.name}: larger than ${MAX_MB} MB.`)
    } else {
      added.push({
        id: crypto.randomUUID(),
        projectId,
        from,
        name: file.name,
        type: extensionOf(file.name).toUpperCase(),
        size: formatSize(file.size),
        added: today.format(new Date()),
        url: URL.createObjectURL(file),
      })
    }
  }

  if (added.length > 0) setUploads([...added, ...uploads])
  return { errors, count: added.length }
}

export function removeUpload(id) {
  URL.revokeObjectURL(uploads.find((upload) => upload.id === id).url)
  setUploads(uploads.filter((upload) => upload.id !== id))
}
