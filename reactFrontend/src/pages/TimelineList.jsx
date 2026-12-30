import SortBar from '../components/SortBar.jsx'
import TimelineBlockItem from '../components/TimelineBlockItem.jsx'
import TimelineStackItem from '../components/TimelineStackItem.jsx'
import { useStoredState } from '../hooks/useStoredState.js'
import { useTimelines } from '../hooks/useTimelines.js'
import { parseDate } from '../utils/dates.js'
import '../css/timelineList.css'

const byNewest = (a, b) => (parseDate(b.lastDate) ?? 0) - (parseDate(a.lastDate) ?? 0)

const COMPARE = {
  newest: byNewest,
  // Alphabetical, with the newest first inside each category. Timelines
  // without a category go last.
  category: (a, b) => {
    if (a.category === b.category) return byNewest(a, b)
    if (!a.category) return 1
    if (!b.category) return -1
    return a.category.localeCompare(b.category)
  },
  length: (a, b) => (b.storyCount ?? 0) - (a.storyCount ?? 0),
}

/** Every timeline, as a stack of wide rows or as a grid of blocks. */
export function TimelineList() {
  const { timelines, loading, error } = useTimelines()
  const [view, setView] = useStoredState('redstring:view', 'stack')
  const [sort, setSort] = useStoredState('redstring:sort', 'newest')

  const isBlocks = view === 'blocks'
  const Item = isBlocks ? TimelineBlockItem : TimelineStackItem
  const sorted = [...timelines].sort(COMPARE[sort] ?? COMPARE.newest)

  return (
    <main className="timeline-list-page">
      <h1 className="visually-hidden">Your Stories</h1>
      <SortBar sort={sort} onSortChange={setSort} view={view} onViewChange={setView} />

      {loading && <p className="page-status" role="status">Loading timelines...</p>}
      {error && <p className="page-status" role="alert">Could not load timelines: {error}</p>}
      {!loading && !error && sorted.length === 0 && (
        <p className="page-status">No timelines yet. Run the pipeline to add some.</p>
      )}

      <ul className={isBlocks ? 'timeline-blocks' : 'timeline-stack'}>
        {sorted.map((timeline) => (
          <li key={timeline.id}>
            <Item timeline={timeline} />
          </li>
        ))}
      </ul>
    </main>
  )
}

export default TimelineList
