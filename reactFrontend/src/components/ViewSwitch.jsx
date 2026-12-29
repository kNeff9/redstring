const VIEWS = [
  { value: 'blocks', label: 'Show as blocks', cells: 4 },
  { value: 'stack', label: 'Show as a stack', cells: 2 },
]

/**
 * Switches between the two layouts. As in the Figma file, the lit icon is the
 * layout you can switch to, and the dim one is the layout you are looking at.
 * @param {object} props
 * @param {string} props.view current view: "stack" or "blocks"
 * @param {(view: string) => void} props.onViewChange
 */
export function ViewSwitch({ view, onViewChange }) {
  function handleClick(event) {
    onViewChange(event.currentTarget.value)
  }

  return (
    <div className="view-switch" role="group" aria-label="Layout">
      {VIEWS.map(({ value, label, cells }) => (
        <button
          key={value}
          type="button"
          className="view-option"
          value={value}
          aria-label={label}
          title={label}
          aria-pressed={view === value}
          onClick={handleClick}
        >
          <span className={`view-icon view-icon-${value}`} aria-hidden="true">
            {Array.from({ length: cells }, (_, index) => <i key={index} />)}
          </span>
        </button>
      ))}
    </div>
  )
}

export default ViewSwitch
