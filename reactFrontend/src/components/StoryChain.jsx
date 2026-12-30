/**
 * A chain of stories joined by red string. It slides up into place once, when
 * the Home page opens.
 * @param {object} props
 * @param {"featured" | "left" | "right" | "back"} props.place where it sits in
 *   the hero. All but "featured" are faded background decoration.
 * @param {{ headline: string, text: string, color: string }[]} props.stories
 */
export function StoryChain({ place, stories }) {
  return (
    <ol className={`chain chain-${place}`} aria-hidden={place !== 'featured'}>
      {stories.map(({ headline, text, color }) => (
        <li key={headline} className="chain-story">
          <div className="chain-photo" style={{ backgroundColor: color }} />
          <h2 className="chain-headline">{headline}</h2>
          <p className="chain-text">{text}</p>
        </li>
      ))}
    </ol>
  )
}

export default StoryChain
