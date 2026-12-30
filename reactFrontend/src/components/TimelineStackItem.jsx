import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import TimelineMeta from './TimelineMeta.jsx'
import { placeholderColor } from '../utils/placeholders.js'
import { titleClass } from '../utils/titles.js'
import '../css/extruded.css'

const PHOTO_COUNT = 4

/**
 * One wide 3D row of the stack view.
 * @param {object} props
 * @param {object} props.timeline a timeline from useTimelines
 */
export function TimelineStackItem({ timeline }) {
  return (
    <Link to={`/timelines/${timeline.id}`} className="stack-item extruded-link">
      <article className="stack-item-front extruded">
        <div className="stack-item-text">
          <h2 className={titleClass('stack-item-title', timeline.title)}>{timeline.title}</h2>
          <TimelineMeta timeline={timeline} />
        </div>
        <div className="stack-item-photos" aria-hidden="true">
          {Array.from({ length: PHOTO_COUNT }, (_, index) => (
            <Photo
              key={index}
              image={timeline.images?.[index]}
              color={placeholderColor(timeline.id, index)}
            />
          ))}
        </div>
      </article>
    </Link>
  )
}

export default TimelineStackItem
