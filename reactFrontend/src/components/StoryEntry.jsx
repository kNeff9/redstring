import { formatDate } from '../utils/dates.js'

/**
 * One story on the red string. Stories have no headline yet, so the date
 * takes its place.
 * @param {object} props
 * @param {{ content: string, date: string, color: string }} props.story
 */
export function StoryEntry({ story }) {
  return (
    <article className="story">
      <span className="story-branch" aria-hidden="true" />
      <h2 className="story-heading">
        <time dateTime={story.date}>{formatDate(story.date)}</time>
      </h2>
      <div className="story-body">
        <div className="story-photo" style={{ backgroundColor: story.color }} aria-hidden="true" />
        <p className="story-text">{story.content}</p>
      </div>
    </article>
  )
}

export default StoryEntry
