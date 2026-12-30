import { useState } from 'react'
import '../css/photo.css'

/**
 * A story's photo. Its color shows while the photo loads, and stays when the
 * story has no photo or it can't be loaded.
 * @param {object} props
 * @param {{ url: string } | null} [props.image] image from the API
 * @param {string} props.color
 * @param {string} [props.className]
 */
export function Photo({ image, color, className = '' }) {
  const [failedUrl, setFailedUrl] = useState(null)

  function handleError() {
    setFailedUrl(image.url)
  }

  return (
    <span className={`photo ${className}`} style={{ backgroundColor: color }}>
      {image && image.url !== failedUrl && (
        <img src={image.url} alt="" loading="lazy" decoding="async" onError={handleError} />
      )}
    </span>
  )
}

export default Photo
