import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import TimelineMeta from './TimelineMeta.jsx'
import { placeholderColor } from '../utils/placeholders.js'
import { titleClass } from '../utils/titles.js'
import '../css/extruded.css'

// Back to front, so the newest story's photo ends up on top
const PHOTO_POSITIONS = [2, 1, 0]

/**
 * One card of the blocks view: a pile of three photos on a 3D block.
 * @param {object} props
 * @param {object} props.timeline a timeline from useTimelines
 */
export function TimelineBlockItem({ timeline }) {
  return (
    <Link to={`/timelines/${timeline.id}`} className="block-item extruded-link">
      <article className="block-item-pile">
        <div className="block-item-photos" aria-hidden="true">
          {PHOTO_POSITIONS.map((position) => (
            <Photo
              key={position}
              image={timeline.images?.[position]}
              color={placeholderColor(timeline.id, position)}
            />
          ))}
        </div>
        <div className="block-item-front extruded">
          <h2 className={titleClass('block-item-title', timeline.title)}>{timeline.title}</h2>
          <TimelineMeta timeline={timeline} />
        </div>
      </article>
    </Link>
  )
}

export default TimelineBlockItem
