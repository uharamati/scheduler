import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Toast from '../components/Toast'
import TimezoneSelector from '../components/TimezoneSelector'
import { detectTimezone } from '../utils/timezone'

const DURATION_OPTIONS = [
  { value: 15, label: '15 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 45, label: '45 minutes' },
  { value: 60, label: '1 hour' },
  { value: 90, label: '1.5 hours' },
  { value: 120, label: '2 hours' },
]

const emptyDateGroup = () => ({ date: '', times: [''] })

export default function CreatePoll() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [duration, setDuration] = useState(60)
  const [timezone, setTimezone] = useState(detectTimezone)
  const [dateGroups, setDateGroups] = useState([emptyDateGroup()])
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const updateDate = (groupIndex, value) => {
    setDateGroups(prev => prev.map((g, i) => i === groupIndex ? { ...g, date: value } : g))
    clearGroupError(groupIndex)
  }

  const updateTime = (groupIndex, timeIndex, value) => {
    setDateGroups(prev => prev.map((g, i) =>
      i === groupIndex ? { ...g, times: g.times.map((t, j) => j === timeIndex ? value : t) } : g
    ))
    clearGroupError(groupIndex)
  }

  const addTimeToGroup = (groupIndex) => {
    setDateGroups(prev => prev.map((g, i) =>
      i === groupIndex ? { ...g, times: [...g.times, ''] } : g
    ))
  }

  const removeTime = (groupIndex, timeIndex) => {
    setDateGroups(prev => prev.map((g, i) => {
      if (i !== groupIndex) return g
      if (g.times.length <= 1) return g
      return { ...g, times: g.times.filter((_, j) => j !== timeIndex) }
    }))
  }

  const addDateGroup = () => setDateGroups(prev => [...prev, emptyDateGroup()])

  const removeDateGroup = (groupIndex) => {
    setDateGroups(prev => prev.filter((_, i) => i !== groupIndex))
  }

  const clearGroupError = (groupIndex) => {
    if (errors.groups?.[groupIndex]) {
      setErrors(prev => {
        const newGroups = { ...prev.groups }
        delete newGroups[groupIndex]
        return { ...prev, groups: newGroups }
      })
    }
  }

  const validate = () => {
    const errs = {}
    if (!title.trim()) errs.title = 'Please enter a meeting title'

    const groupErrors = {}
    let hasValidSlot = false

    dateGroups.forEach((group, gi) => {
      const gErr = {}
      if (!group.date) gErr.date = true

      const timeErrors = {}
      group.times.forEach((time, ti) => {
        if (!time) timeErrors[ti] = true
        if (group.date && time) hasValidSlot = true
      })
      if (Object.keys(timeErrors).length) gErr.times = timeErrors
      if (Object.keys(gErr).length) groupErrors[gi] = gErr
    })

    if (!hasValidSlot) {
      errs.slotsGeneral = 'At least one time slot must have a date and start time'
      dateGroups.forEach((group, gi) => {
        const gErr = {}
        if (!group.date) gErr.date = true
        const timeErrors = {}
        group.times.forEach((time, ti) => {
          if (!time) timeErrors[ti] = true
        })
        if (Object.keys(timeErrors).length) gErr.times = timeErrors
        if (Object.keys(gErr).length) groupErrors[gi] = gErr
      })
    }

    if (Object.keys(groupErrors).length) errs.groups = groupErrors
    setErrors(errs)
    return !errs.title && hasValidSlot && Object.keys(groupErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      // Flatten date groups into time slots
      const timeSlots = []
      dateGroups.forEach(group => {
        group.times.forEach(time => {
          if (group.date && time) {
            timeSlots.push({ date: group.date, startTime: time })
          }
        })
      })

      const res = await fetch('/api/polls', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), description: description.trim() || undefined, duration, organizerTimezone: timezone, timeSlots }),
      })

      if (!res.ok) throw new Error('Failed to create poll')

      const data = await res.json()
      navigate(`/poll/${data.id}/created`)
    } catch {
      setToast('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="page-container page-fade">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      <h1>Schedule a Meeting</h1>
      <p className="subtitle">Pick some times, share the link, find out when everyone is free.</p>

      <form onSubmit={handleSubmit} style={{ marginTop: 32 }}>
        <div className="card">
          <div className="form-group">
            <label className="form-label" htmlFor="title">Meeting Title</label>
            <input
              id="title"
              className={`form-input${errors.title ? ' form-input--error' : ''}`}
              value={title}
              onChange={(e) => { setTitle(e.target.value); if (errors.title) setErrors(prev => ({ ...prev, title: null })) }}
              placeholder="e.g., Team Standup, Dinner with friends"
            />
            {errors.title && <div className="form-error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Description (optional)</label>
            <textarea
              id="description"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details about the meeting..."
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="duration">Meeting Length</label>
            <select
              id="duration"
              className="form-input form-input--select"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
            >
              {DURATION_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="timezone">Your Timezone</label>
            <TimezoneSelector value={timezone} onChange={setTimezone} id="timezone" />
            <div className="form-helper">All times will be stored relative to this timezone</div>
          </div>

          <hr className="divider" />

          <h3 style={{ marginBottom: 12 }}>Proposed Times</h3>
          {errors.slotsGeneral && <div className="form-error" style={{ marginBottom: 12 }}>{errors.slotsGeneral}</div>}

          {dateGroups.map((group, gi) => {
            const gErr = errors.groups?.[gi]
            return (
              <div key={gi} className="date-group-card">
                <div className="date-group-card__header">
                  <input
                    type="date"
                    className={`form-input form-input--date${gErr?.date ? ' form-input--error' : ''}`}
                    value={group.date}
                    onChange={(e) => updateDate(gi, e.target.value)}
                    aria-label={`Date for group ${gi + 1}`}
                  />
                  {dateGroups.length > 1 && (
                    <button
                      type="button"
                      className="time-slot-row__remove"
                      onClick={() => removeDateGroup(gi)}
                      aria-label="Remove this date"
                    >
                      &times;
                    </button>
                  )}
                </div>
                <div className="date-group-card__times">
                  {group.times.map((time, ti) => (
                    <div key={ti} className="date-group-card__time-row">
                      <input
                        type="time"
                        className={`form-input form-input--time${gErr?.times?.[ti] ? ' form-input--error' : ''}`}
                        value={time}
                        onChange={(e) => updateTime(gi, ti, e.target.value)}
                        aria-label={`Start time ${ti + 1} for date ${gi + 1}`}
                      />
                      {group.times.length > 1 && (
                        <button
                          type="button"
                          className="time-slot-row__remove"
                          onClick={() => removeTime(gi, ti)}
                          aria-label="Remove this time"
                        >
                          &times;
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" className="btn btn--text btn--sm" onClick={() => addTimeToGroup(gi)}>
                    + Add time
                  </button>
                </div>
              </div>
            )
          })}

          <button type="button" className="btn btn--text" onClick={addDateGroup}>
            + Add Another Date
          </button>

          <hr className="divider" />

          <button type="submit" className={`btn btn--primary btn--full${loading ? ' btn--loading' : ''}`} disabled={loading}>
            {loading ? <span className="spinner" /> : 'Create Poll'}
          </button>
        </div>
      </form>
    </div>
  )
}
