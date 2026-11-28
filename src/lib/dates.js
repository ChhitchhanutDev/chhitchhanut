// Timeline dates in the JSON data are "YYYY", "YYYY-MM" or "YYYY-MM-DD".
// Everything date-related (period labels, "ongoing", sorting) is derived from
// `start` / `end` so the site never goes stale. Omit `end` for "Present".

const parts = (value) => String(value).split('-').map(Number)

/** Start of the given period, in local time (avoids UTC month shifts). */
const startOf = (value) => {
  const [y, m = 1, d = 1] = parts(value)
  return new Date(y, m - 1, d)
}

/** Last moment of the given period, e.g. "2024" → Dec 31 2024 23:59:59. */
const endOf = (value) => {
  const [y, m, d] = parts(value)
  if (d) return new Date(y, m - 1, d, 23, 59, 59)
  if (m) return new Date(y, m, 0, 23, 59, 59)
  return new Date(y, 11, 31, 23, 59, 59)
}

const monthYear = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
const label = (value) => (parts(value).length > 1 ? monthYear.format(startOf(value)) : String(parts(value)[0]))

export const startYear = (entry) => startOf(entry.start).getFullYear()

export const isCurrent = (entry, now = new Date()) => !entry.end || endOf(entry.end) >= now

/** "Aug 2026 — Dec 2026", "2025 — Present", "2022 — 2024". */
export const formatPeriod = (entry) => `${label(entry.start)} — ${entry.end ? label(entry.end) : 'Present'}`

/** Percentage of the way through an entry (null when it has no end date). */
export function progressThrough(entry, now = new Date()) {
  if (!entry?.start || !entry?.end) return null
  const start = startOf(entry.start).getTime()
  const end = endOf(entry.end).getTime()
  const pct = ((now.getTime() - start) / (end - start)) * 100
  return Math.round(Math.max(0, Math.min(100, pct)))
}
