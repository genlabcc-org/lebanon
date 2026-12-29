import Meter from '../Meter'
import StatRow from '../StatRow'
import Status from '../Status'
import Table from '../Table'

const COLUMNS = [
  { key: 'name', label: 'Phase' },
  { key: 'dates', label: 'Planned', render: ({ from, to }) => (from === to ? from : `${from} – ${to}`) },
  { key: 'bar', label: 'Progress', render: ({ done }) => <Meter value={done} /> },
  { key: 'done', label: 'Done', numeric: true, render: ({ done }) => `${done}%` },
  { key: 'status', label: 'Status', render: ({ status }) => <Status>{status}</Status> },
]

export default function ProjectProgress({ project }) {
  const { phases, progress, stage, handover } = project
  const finished = phases.filter(({ status }) => status === 'Done').length

  return (
    <>
      <StatRow
        stats={[
          { label: 'Overall progress', value: `${progress}%` },
          { label: 'Phases finished', value: finished, note: `of ${phases.length}` },
          { label: 'Current phase', value: stage },
          { label: 'Handover', value: handover },
        ]}
      />
      <section className="panel">
        <h2>Phases</h2>
        <Table columns={COLUMNS} rows={phases} />
      </section>
    </>
  )
}
