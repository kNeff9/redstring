import ViewSwitch from './ViewSwitch.jsx'
import '../css/sortBar.css'

const OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'category', label: 'Category' },
  { value: 'length', label: 'Length' },
]

/**
 * @param {object} props
 * @param {string} props.sort current sort: "newest", "category" or "length"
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
        {OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            className="sort-option"
            value={value}
            aria-pressed={sort === value}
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
