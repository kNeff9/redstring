import { useState, useEffect } from 'react'
import { fetchAPI } from '../services/client.js'

// The stack view shows the most photos: the four newest stories
const PHOTO_COUNT = 4

// GET /timelines has no story details, so the count, dates and photos come from
// each timeline's own stories (newest first).
async function loadSummary(timeline) {
  try {
    const stories = await fetchAPI(`/timelines/${timeline.id}`)
    if (!Array.isArray(stories)) return { ...timeline, storyCount: 0 }
    return {
      ...timeline,
      storyCount: stories.length,
      images: stories.slice(0, PHOTO_COUNT).map(({ image }) => image),
      firstDate: stories.at(-1)?.date,
      lastDate: stories[0]?.date,
    }
  } catch {
    // One failing timeline should not hide the rest: show it without a count.
    return timeline
  }
}

/** Loads every timeline with its story count, first and last story dates, and photos. */
export function useTimelines() {
  const [timelines, setTimelines] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function loadTimelines() {
      try {
        const data = await fetchAPI('/timelines')
        const summaries = await Promise.all(data.map(loadSummary))
        if (isMounted) setTimelines(summaries)
      } catch (err) {
        if (isMounted) setError(err.message)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadTimelines()

    return () => {
      isMounted = false
    }
  }, [])

  return { timelines, loading, error }
}
