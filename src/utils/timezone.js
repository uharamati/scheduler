// Common timezones pinned at top of selector
const COMMON_TIMEZONES = [
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Europe/Berlin',
  'Asia/Tokyo',
  'Asia/Singapore',
  'Asia/Shanghai',
  'Australia/Sydney',
  'Pacific/Auckland',
]

// Get all supported IANA timezones grouped by region
let _cachedTimezones = null
export function getGroupedTimezones() {
  if (_cachedTimezones) return _cachedTimezones

  const all = Intl.supportedValuesOf('timeZone')
  const groups = {}
  const common = []

  for (const tz of all) {
    if (COMMON_TIMEZONES.includes(tz)) {
      common.push({ value: tz, label: formatTimezoneLabel(tz) })
    }
    const region = tz.split('/')[0]
    if (!groups[region]) groups[region] = []
    groups[region].push({ value: tz, label: formatTimezoneLabel(tz) })
  }

  _cachedTimezones = { common, groups }
  return _cachedTimezones
}

// Format: "New York (UTC-5)" from "America/New_York"
export function formatTimezoneLabel(tz) {
  const city = tz.split('/').pop().replace(/_/g, ' ')
  const offset = getUTCOffsetString(tz)
  return `${city} (${offset})`
}

// Get "UTC-5" or "UTC+5:30" string
export function getUTCOffsetString(tz) {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    timeZoneName: 'shortOffset',
  })
  const parts = formatter.formatToParts(now)
  const tzPart = parts.find(p => p.type === 'timeZoneName')
  return tzPart?.value || 'UTC'
}

// Get short abbreviation: "EST", "PST", "GMT", etc.
export function getTimezoneAbbr(tz) {
  const now = new Date()
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    timeZoneName: 'short',
  })
  const parts = formatter.formatToParts(now)
  const tzPart = parts.find(p => p.type === 'timeZoneName')
  return tzPart?.value || 'UTC'
}

// Detect user's local timezone
export function detectTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  } catch {
    return 'UTC'
  }
}

// Convert a date+time from one timezone to another
// date: "2026-01-15", time: "14:00", fromTz: "America/New_York", toTz: "Europe/London"
// Returns { date: "2026-01-15", time: "19:00" }
export function convertTime(date, time, fromTz, toTz) {
  if (fromTz === toTz) return { date, time }

  // Build a datetime string in the source timezone
  const [year, month, day] = date.split('-').map(Number)
  const [hours, minutes] = time.split(':').map(Number)

  // Create a date object representing the given local time in fromTz
  // We use a trick: format the same instant in both timezones to find the offset difference
  const tempDate = new Date(Date.UTC(year, month - 1, day, hours, minutes))

  // Get the offset for fromTz at this approximate time
  const fromOffset = getTimezoneOffsetMinutes(tempDate, fromTz)
  const toOffset = getTimezoneOffsetMinutes(tempDate, toTz)

  // Adjust: the actual UTC time = local time - offset
  // We need: newLocal = UTC + toOffset = (local - fromOffset) + toOffset
  const diffMinutes = toOffset - fromOffset
  const totalMinutes = hours * 60 + minutes + diffMinutes

  // Handle day shifts
  let dayShift = 0
  let adjustedMinutes = totalMinutes
  if (adjustedMinutes < 0) {
    dayShift = Math.ceil(-adjustedMinutes / (24 * 60))
    adjustedMinutes += dayShift * 24 * 60
    dayShift = -dayShift
  } else if (adjustedMinutes >= 24 * 60) {
    dayShift = Math.floor(adjustedMinutes / (24 * 60))
    adjustedMinutes -= dayShift * 24 * 60
  }

  const newH = String(Math.floor(adjustedMinutes / 60)).padStart(2, '0')
  const newM = String(adjustedMinutes % 60).padStart(2, '0')

  // Shift the date if needed
  const baseDate = new Date(year, month - 1, day)
  baseDate.setDate(baseDate.getDate() + dayShift)
  const newDate = [
    String(baseDate.getFullYear()),
    String(baseDate.getMonth() + 1).padStart(2, '0'),
    String(baseDate.getDate()).padStart(2, '0'),
  ].join('-')

  return { date: newDate, time: `${newH}:${newM}` }
}

// Get timezone offset in minutes from UTC (positive = ahead of UTC)
function getTimezoneOffsetMinutes(date, tz) {
  const utcStr = date.toLocaleString('en-US', { timeZone: 'UTC' })
  const tzStr = date.toLocaleString('en-US', { timeZone: tz })
  const utcDate = new Date(utcStr)
  const tzDate = new Date(tzStr)
  return (tzDate - utcDate) / (1000 * 60)
}

// Get saved timezone override from localStorage, or null
export function getSavedTimezone(pollId) {
  try {
    return localStorage.getItem(`tz_override_${pollId}`)
  } catch {
    return null
  }
}

// Save timezone override to localStorage
export function saveTimezone(pollId, tz) {
  try {
    localStorage.setItem(`tz_override_${pollId}`, tz)
  } catch {
    // localStorage not available
  }
}
