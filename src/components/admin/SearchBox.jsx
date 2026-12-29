import { Close, Search } from '../ui/Icons'

export default function SearchBox({ label, value, onChange, ...props }) {
  return (
    <div className="search">
      <input
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        {...props}
      />
      <Search size={16} />
      <button
        type="button"
        className="search__clear"
        aria-label="Clear search"
        onMouseDown={(event) => event.preventDefault()} // keeps the field focused until the click
        onClick={() => onChange('')}
      >
        <Close size={18} />
      </button>
    </div>
  )
}
