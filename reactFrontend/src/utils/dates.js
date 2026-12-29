const PRESENT_WINDOW_DAYS = 90
const DAY_MS = 24 * 60 * 60 * 1000

/** Reads an API date. The server stores UTC but sends it without a time zone. */
export function parseDate(value) {
  if (!value) return null
  const hasZone = /(Z|[+-]\d{2}:?\d{2})$/.test(value)
  const parsed = new Date(hasZone ? value : `${value}Z`)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

/** "November 15, 2026" */
export function formatDate(value) {
  const date = parseDate(value)
  if (!date) return 'Undated'
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

/**
 * "2025 - Present" while a timeline is still getting stories, or
 * "2018 - 2025" once it has been quiet for PRESENT_WINDOW_DAYS.
 */
export function formatRange(firstValue, lastValue) {
  const first = parseDate(firstValue)
  const last = parseDate(lastValue)
  if (!first || !last) return ''

  const firstYear = first.getFullYear()
  const lastYear = last.getFullYear()

  if (Date.now() - last.getTime() < PRESENT_WINDOW_DAYS * DAY_MS) {
    return `${firstYear} - Present`
  }
  return firstYear === lastYear ? `${firstYear}` : `${firstYear} - ${lastYear}`
}
