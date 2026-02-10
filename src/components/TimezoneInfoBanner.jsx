import TimezoneSelector from './TimezoneSelector'

export default function TimezoneInfoBanner({ timezone, onChange }) {
  return (
    <div className="tz-bar" role="region" aria-label="Timezone selector">
      <span className="tz-bar__label">Your timezone:</span>
      <TimezoneSelector value={timezone} onChange={onChange} id="tz-bar-select" />
    </div>
  )
}
