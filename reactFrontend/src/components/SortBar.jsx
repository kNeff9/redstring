import ViewSwitch from './ViewSwitch.jsx'
import '../css/sortBar.css'

const OPTIONS = [
  { value: 'newest', label: 'Newest' },
  // Timelines have no category in the database yet
  { value: 'category', label: 'Category', disabled: true },
  { value: 'length', label: 'Length' },
]

/**
 * @param {object} props
 * @param {string} props.sort current sort: "newest" or "length"
 * @param {(sort: string) => void} props.onSortChange
 * @param {string} props.view current view: "stack" or "blocks"
 * @param {(view: string) => void} props.onViewChange
 */
export function SortBar({ sort, onSortChange, view, onViewChange }) {
  function handleSortClick(event) {
    onSortChange(event.currentTarget.value)
  }

  return (
    <div className="sort-bar">
      <span className="sort-bar-label" id="sort-label">Sort By</span>
      <div className="sort-bar-track" role="group" aria-labelledby="sort-label">
        {OPTIONS.map(({ value, label, disabled }) => (
          <button
            key={value}
            type="button"
            className="sort-option"
            value={value}
            aria-pressed={sort === value}
            disabled={disabled}
            title={disabled ? 'Coming once timelines have categories' : undefined}
            onClick={handleSortClick}
          >
            {label}
          </button>
        ))}
      </div>
      <ViewSwitch view={view} onViewChange={onViewChange} />
    </div>
  )
}

export default SortBar
