import { useState, useRef, useEffect } from 'react'
import { getGroupedTimezones, formatTimezoneLabel } from '../utils/timezone'

export default function TimezoneSelector({ value, onChange, id }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const containerRef = useRef(null)
  const searchRef = useRef(null)
  const listRef = useRef(null)

  const { common, groups } = getGroupedTimezones()

  useEffect(() => {
    if (open && searchRef.current) {
      searchRef.current.focus()
    }
  }, [open])

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
        setSearch('')
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  const filtered = search.trim()
    ? Object.values(groups).flat().filter(tz =>
        tz.label.toLowerCase().includes(search.toLowerCase()) ||
        tz.value.toLowerCase().includes(search.toLowerCase())
      )
    : null

  const handleSelect = (tz) => {
    onChange(tz)
    setOpen(false)
    setSearch('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false)
      setSearch('')
    }
  }

  return (
    <div className="tz-selector" ref={containerRef} onKeyDown={handleKeyDown}>
      <button
        type="button"
        id={id}
        className="tz-selector__trigger"
        onClick={() => setOpen(!open)}
        aria-label="Select your timezone"
        aria-expanded={open}
      >
        <span className="tz-selector__value">
          {value ? formatTimezoneLabel(value) : 'Select timezone...'}
        </span>
        <span className={`tz-selector__chevron${open ? ' tz-selector__chevron--open' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="tz-selector__dropdown">
          <div className="tz-selector__search-wrap">
            <input
              ref={searchRef}
              className="tz-selector__search"
              type="text"
              placeholder="Search timezones..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="tz-selector__list" ref={listRef}>
            {filtered ? (
              filtered.length === 0 ? (
                <div className="tz-selector__empty">No matching timezones found</div>
              ) : (
                filtered.map(tz => (
                  <button
                    key={tz.value}
                    type="button"
                    className={`tz-selector__item${tz.value === value ? ' tz-selector__item--selected' : ''}`}
                    onClick={() => handleSelect(tz.value)}
                  >
                    {tz.label}
                  </button>
                ))
              )
            ) : (
              <>
                <div className="tz-selector__group-label">Common</div>
                {common.map(tz => (
                  <button
                    key={tz.value}
                    type="button"
                    className={`tz-selector__item${tz.value === value ? ' tz-selector__item--selected' : ''}`}
                    onClick={() => handleSelect(tz.value)}
                  >
                    {tz.label}
                  </button>
                ))}
                {Object.entries(groups).map(([region, tzList]) => (
                  <div key={region}>
                    <div className="tz-selector__group-label">{region}</div>
                    {tzList.map(tz => (
                      <button
                        key={tz.value}
                        type="button"
                        className={`tz-selector__item${tz.value === value ? ' tz-selector__item--selected' : ''}`}
                        onClick={() => handleSelect(tz.value)}
                      >
                        {tz.label}
                      </button>
                    ))}
                  </div>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
