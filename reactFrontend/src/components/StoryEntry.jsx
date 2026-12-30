import Photo from './Photo.jsx'
import PhotoCredit from './PhotoCredit.jsx'
import SourceTags from './SourceTags.jsx'
import { formatDate } from '../utils/dates.js'

/**
 * One story on the red string. A story saved before stories had titles shows
 * its date as the heading.
 * @param {object} props
 * @param {{ title: string | null, content: string, date: string, color: string,
 *   image: object | null, sources: object[] }} props.story
 */
export function StoryEntry({ story }) {
  const date = <time dateTime={story.date}>{formatDate(story.date)}</time>

  return (
    <article className="story">
      <span className="story-branch" aria-hidden="true" />
      <h2 className="story-heading">{story.title ?? date}</h2>
      {story.title && <p className="story-date">{date}</p>}
      <div className="story-body">
        <figure className="story-figure">
          <Photo image={story.image} color={story.color} className="story-photo" />
          {story.image && <PhotoCredit image={story.image} />}
        </figure>
        <p className="story-text">{story.content}</p>
      </div>
      <SourceTags sources={story.sources ?? []} />
    </article>
  )
}

export default StoryEntry
