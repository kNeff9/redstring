import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import FollowButton from '../components/FollowButton.jsx'
import StoryEntry from '../components/StoryEntry.jsx'
import { fetchAPI } from '../services/client.js'
import { placeholderColor } from '../utils/placeholders.js'
import { titleClass } from '../utils/titles.js'
import '../css/extruded.css'
import '../css/timeline.css'

/** One timeline: its stories in order, hanging off the 3D red string. */
export function Timeline() {
  const { timelineId } = useParams()
  const [title, setTitle] = useState('')
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadTimeline() {
      try {
        setLoading(true)
        // The stories endpoint does not return the title, so it comes from the list
        const [timelines, data] = await Promise.all([
          fetchAPI('/timelines'),
          fetchAPI(`/timelines/${timelineId}`),
        ])
        if (isMounted) {
          setTitle(timelines.find(({ id }) => id === timelineId)?.title ?? '')
          setStories(Array.isArray(data) ? data : [])
        }
      } catch (err) {
        if (isMounted) setError(err.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadTimeline()

    return () => {
      isMounted = false
    }
  }, [timelineId])

  // The API sends the newest story first. The string runs from the first
  // story down to the latest one, as in the design.
  const oldestFirst = stories
    .map((story, position) => ({ ...story, color: placeholderColor(timelineId, position) }))
    .reverse()

  return (
    <main className="timeline-page">
      <div className="timeline-header">
        <Link to="/stories" className="timeline-back" aria-label="Back to timelines">
          <svg viewBox="0 0 27 39" fill="none" stroke="currentColor" strokeWidth="3.8" aria-hidden="true">
            <path d="M26 1.5 3 19.5 26 37.5" />
          </svg>
        </Link>
        <h1 className={titleClass('timeline-title', title)}>{title}</h1>
        <FollowButton key={timelineId} timelineId={timelineId} />
      </div>

      {loading && <p className="page-status" role="status">Loading stories...</p>}
      {error && <p className="page-status" role="alert">Could not load this timeline: {error}</p>}
      {!loading && !error && stories.length === 0 && (
        <p className="page-status">No stories found for this timeline.</p>
      )}

      {!loading && !error && stories.length > 0 && (
        <div className="string">
          <span className="string-spine extruded" aria-hidden="true" />
          <ol className="string-stories">
            {oldestFirst.map((story) => (
              <li key={story.id}>
                <StoryEntry story={story} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </main>
  )
}

export default Timeline
