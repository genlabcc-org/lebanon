/* These need someone's attention, so they get the stronger colours */
const TONES = {
  'Behind schedule': 'status--dark',
  'In progress': 'status--accent',
  'On site': 'status--accent',
  'New enquiry': 'status--accent',
  Next: 'status--accent',
}

export default function Status({ children }) {
  return <span className={`status ${TONES[children] ?? ''}`}>{children}</span>
}
