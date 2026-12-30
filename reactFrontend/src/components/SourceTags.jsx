/**
 * Links to the articles behind a story, one tag per outlet.
 * @param {object} props
 * @param {{ outlet: string, url: string, title: string | null }[]} props.sources
 */
export function SourceTags({ sources }) {
  const onePerOutlet = sources.filter(
    ({ outlet }, index) => sources.findIndex((source) => source.outlet === outlet) === index,
  )
  if (onePerOutlet.length === 0) return null

  return (
    <ul className="story-sources" aria-label="Sources">
      {onePerOutlet.map(({ outlet, url, title }) => (
        <li key={outlet}>
          <a className="story-source" href={url} title={title ?? undefined} target="_blank" rel="noreferrer">
            {outlet}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SourceTags
