import { getTimezoneAbbr } from '../utils/timezone'

export default function TimezoneBadge({ timezone, onClick }) {
  const abbr = getTimezoneAbbr(timezone)

  return (
    <span
      className={`tz-badge${onClick ? ' tz-badge--clickable' : ''}`}
      onClick={onClick}
      title={timezone}
      aria-label={`Time displayed in ${timezone}`}
    >
      {abbr}
    </span>
  )
}
