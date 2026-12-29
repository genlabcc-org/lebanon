import { useSearchParams } from 'react-router'
import PanelHeader from './PanelHeader'
import SearchBox from './SearchBox'
import Table from './Table'

/** A searchable list page. The search text lives in the address (?q=), so other
    pages can link straight to a filtered list. */
export default function DataTable({ title, noun, columns, rows }) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const term = query.trim().toLowerCase()
  const found = rows.filter((row) =>
    columns.some(({ key }) => String(row[key]).toLowerCase().includes(term)),
  )

  return (
    <>
      <PanelHeader
        title={title}
        text={`${found.length} ${found.length === 1 ? noun : `${noun}s`}`}
      >
        <SearchBox
          label={`Search ${title.toLowerCase()}`}
          value={query}
          onChange={(value) => setParams(value ? { q: value } : {}, { replace: true })}
        />
      </PanelHeader>

      <div className="panel">
        {found.length > 0 ? (
          <Table columns={columns} rows={found} />
        ) : (
          <p>Nothing matches “{query}”.</p>
        )}
      </div>
    </>
  )
}
