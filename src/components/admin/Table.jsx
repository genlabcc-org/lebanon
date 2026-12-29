import './Table.css'

/** Becomes one card per row on phones, using the labels.
    columns: [{ key, label, render?, numeric? }]. Each row needs an id. */
export default function Table({ columns, rows }) {
  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            {columns.map(({ key, label, numeric }) => (
              <th key={key} scope="col" className={numeric ? 'is-numeric' : undefined}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map(({ key, label, render, numeric }) => (
                <td key={key} data-label={label} className={numeric ? 'is-numeric' : undefined}>
                  {render ? render(row) : row[key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
