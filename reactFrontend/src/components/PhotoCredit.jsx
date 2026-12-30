/**
 * "File photo: Jane Doe, CC BY-SA 4.0". The licenses require it wherever the
 * photo is shown in full.
 * @param {object} props
 * @param {{ page_url: string, credit: string, license: string, license_url: string | null }} props.image
 */
export function PhotoCredit({ image }) {
  return (
    <figcaption className="story-credit">
      File photo: <a href={image.page_url} target="_blank" rel="noreferrer">{image.credit}</a>
      {', '}
      {image.license_url ? (
        <a href={image.license_url} target="_blank" rel="noreferrer">{image.license}</a>
      ) : (
        image.license
      )}
      , cropped
    </figcaption>
  )
}

export default PhotoCredit
