import { formatRange } from '../utils/dates.js'

/**
 * "29 Stories | 2025 - Present"
 * @param {object} props
 * @param {object} props.timeline a timeline from useTimelines
 */
export function TimelineMeta({ timeline }) {
  const { storyCount, firstDate, lastDate } = timeline
  if (storyCount === undefined) return null

  const range = formatRange(firstDate, lastDate)

  return (
    <p className="timeline-meta">
      <span>{storyCount} {storyCount === 1 ? 'Story' : 'Stories'}</span>
      {range && <span className="timeline-meta-range">{range}</span>}
    </p>
  )
}

export default TimelineMeta
