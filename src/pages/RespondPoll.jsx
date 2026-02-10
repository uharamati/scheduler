import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import Toast from '../components/Toast'
import TimezoneInfoBanner from '../components/TimezoneInfoBanner'
import { detectTimezone, convertTime, getSavedTimezone, saveTimezone } from '../utils/timezone'

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatTime(timeStr) {
  const [h, m] = timeStr.split(':')
  const hour = parseInt(h)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const h12 = hour % 12 || 12
  return `${h12}:${m} ${ampm}`
}

function addMinutes(timeStr, minutes) {
  const [h, m] = timeStr.split(':').map(Number)
  const total = h * 60 + m + minutes
  const newH = String(Math.floor(total / 60) % 24).padStart(2, '0')
  const newM = String(total % 60).padStart(2, '0')
  return `${newH}:${newM}`
}

// Group slots by converted date
function groupSlotsByDate(slots, duration, orgTz, displayTz) {
  const groups = []
  const groupMap = {}

  slots.forEach(slot => {
    const converted = convertTime(slot.date, slot.startTime, orgTz, displayTz)
    const convertedEnd = convertTime(slot.date, addMinutes(slot.startTime, duration), orgTz, displayTz)
    const dateKey = converted.date

    if (!groupMap[dateKey]) {
      groupMap[dateKey] = { date: dateKey, slots: [] }
      groups.push(groupMap[dateKey])
    }
    groupMap[dateKey].slots.push({
      ...slot,
      convertedTime: converted.time,
      convertedEndTime: convertedEnd.time,
    })
  })

  return groups
}

function Skeleton() {
  return (
    <div className="page-container page-fade">
      <div className="skeleton skeleton--title" style={{ marginBottom: 12 }} />
      <div className="skeleton skeleton--text" style={{ marginBottom: 32, width: '40%' }} />
      <div className="card">
        <div className="skeleton skeleton--row" style={{ marginBottom: 12 }} />
        <div className="skeleton skeleton--row" style={{ marginBottom: 12 }} />
        <div className="skeleton skeleton--row" />
      </div>
    </div>
  )
}

function NotFound() {
  return (
    <div className="page-container page-fade text-center" style={{ paddingTop: 64 }}>
      <div style={{ fontSize: 64, color: 'var(--text-muted)', marginBottom: 16 }}>?</div>
      <h1>Poll not found</h1>
      <p className="subtitle" style={{ marginBottom: 24 }}>This link may be invalid or the poll may have been removed.</p>
      <Link to="/" className="btn btn--text">Create a new poll</Link>
    </div>
  )
}

export default function RespondPoll() {
  const { id } = useParams()
  const [poll, setPoll] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [name, setName] = useState('')
  const [selectedSlots, setSelectedSlots] = useState(new Set())
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState(null)
  const [displayTz, setDisplayTz] = useState(() => getSavedTimezone(id) || detectTimezone())

  const handleTzChange = (tz) => {
    setDisplayTz(tz)
    saveTimezone(id, tz)
  }

  useEffect(() => {
    fetch(`/api/polls/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then(data => { setPoll(data); setLoading(false) })
      .catch(() => { setNotFound(true); setLoading(false) })
  }, [id])

  const toggleSlot = (slotId) => {
    setSelectedSlots(prev => {
      const next = new Set(prev)
      if (next.has(slotId)) next.delete(slotId)
      else next.add(slotId)
      return next
    })
  }

  const voteCounts = {}
  if (poll) {
    poll.timeSlots.forEach(s => { voteCounts[s.id] = 0 })
    poll.responses.forEach(r => {
      r.selectedSlotIds.forEach(sid => { voteCounts[sid] = (voteCounts[sid] || 0) + 1 })
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (!name.trim()) errs.name = 'Please enter your name'
    if (selectedSlots.size === 0) errs.slots = 'Select at least one time slot'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSubmitting(true)
    try {
      const res = await fetch(`/api/polls/${id}/responses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ participantName: name.trim(), selectedSlotIds: [...selectedSlots] }),
      })
      if (!res.ok) throw new Error('Failed')
      setSubmitted(true)
      setShowResults(true)
      const updated = await fetch(`/api/polls/${id}`).then(r => r.json())
      setPoll(updated)
    } catch {
      setToast('Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  if (loading) return <Skeleton />
  if (notFound) return <NotFound />

  const orgTz = poll.organizerTimezone || 'UTC'
  const dateGroups = groupSlotsByDate(poll.timeSlots, poll.duration, orgTz, displayTz)

  return (
    <div className="page-container page-fade">
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <h1>{poll.title}</h1>
      {poll.description && <p className="subtitle">{poll.description}</p>}
      <div style={{ marginTop: 12, marginBottom: 16 }}>
        <span className={`badge ${poll.responses.length > 0 ? 'badge--blue' : 'badge--gray'}`}>
          {poll.responses.length > 0 ? `${poll.responses.length} response${poll.responses.length > 1 ? 's' : ''}` : 'No responses yet'}
        </span>
      </div>

      <TimezoneInfoBanner timezone={displayTz} onChange={handleTzChange} />

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <div className="card">
            <div className="form-group">
              <label className="form-label" htmlFor="name">Your Name</label>
              <input
                id="name"
                className={`form-input${errors.name ? ' form-input--error' : ''}`}
                value={name}
                onChange={(e) => { setName(e.target.value); if (errors.name) setErrors(prev => ({ ...prev, name: null })) }}
                placeholder="Enter your name"
              />
              {errors.name && <div className="form-error">{errors.name}</div>}
            </div>

            <hr className="divider" />

            <h3 style={{ marginBottom: 4 }}>Select your available times</h3>
            {errors.slots && <div className="form-error" style={{ marginBottom: 8 }}>{errors.slots}</div>}

            <div style={{ margin: '12px -16px 0', borderTop: '1px solid var(--border)' }}>
              {dateGroups.map(group => (
                <div key={group.date} className="day-group">
                  <div className="day-group__header">{formatDate(group.date)}</div>
                  {group.slots.map(slot => {
                    const checked = selectedSlots.has(slot.id)
                    const count = voteCounts[slot.id] || 0
                    return (
                      <div
                        key={slot.id}
                        className={`checkbox-row${checked ? ' checkbox-row--checked' : ''}`}
                        onClick={() => toggleSlot(slot.id)}
                        role="checkbox"
                        aria-checked={checked}
                        tabIndex={0}
                        onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleSlot(slot.id) } }}
                      >
                        <div className={`checkbox${checked ? ' checkbox--checked' : ''}`}>
                          {checked && <span className="checkbox__check">✓</span>}
                        </div>
                        <div className="checkbox-row__label">
                          {formatTime(slot.convertedTime)} to {formatTime(slot.convertedEndTime)}
                        </div>
                        <div className="checkbox-row__badge">
                          <span className={`vote-badge ${count > 0 ? 'vote-badge--active' : 'vote-badge--zero'}`}>
                            {count}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20 }}>
              <button
                type="submit"
                className={`btn btn--primary btn--full${submitting ? ' btn--loading' : ''}`}
                disabled={submitting}
              >
                {submitting ? <span className="spinner" /> : 'Submit My Availability'}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="card text-center" style={{ padding: '32px 24px' }}>
          <div className="success-icon" style={{ width: 48, height: 48 }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22 }}>
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 style={{ marginBottom: 8 }}>Thanks, {name}!</h2>
          <p className="subtitle">Your availability has been recorded.</p>
          <div style={{ marginTop: 16 }}>
            <Link to={`/poll/${id}/results`} className="btn btn--text">View full results</Link>
          </div>
        </div>
      )}

      <div style={{ marginTop: 32 }}>
        <button className="expand-toggle" onClick={() => setShowResults(!showResults)}>
          <span>Show all responses ({poll.responses.length})</span>
          <span className={`expand-toggle__chevron${showResults ? ' expand-toggle__chevron--open' : ''}`}>▼</span>
        </button>

        {showResults && (
          <ResultsInline poll={poll} displayTz={displayTz} />
        )}
      </div>
    </div>
  )
}

function ResultsInline({ poll, displayTz }) {
  if (poll.responses.length === 0) {
    return <p style={{ color: 'var(--text-secondary)', padding: '16px 0' }}>No responses yet.</p>
  }

  const orgTz = poll.organizerTimezone || 'UTC'

  const voteCounts = {}
  poll.timeSlots.forEach(s => { voteCounts[s.id] = 0 })
  poll.responses.forEach(r => {
    r.selectedSlotIds.forEach(sid => { voteCounts[sid] = (voteCounts[sid] || 0) + 1 })
  })
  const maxVotes = Math.max(...Object.values(voteCounts))

  return (
    <div className="results-table-wrap">
      <div className="results-table-scroll">
        <table className="results-table">
          <thead>
            <tr>
              <th></th>
              {poll.timeSlots.map(slot => {
                const converted = convertTime(slot.date, slot.startTime, orgTz, displayTz)
                const convertedEnd = convertTime(slot.date, addMinutes(slot.startTime, poll.duration), orgTz, displayTz)
                return (
                  <th key={slot.id} className={voteCounts[slot.id] === maxVotes && maxVotes > 0 ? 'col-highlight' : ''}>
                    <span className="slot-date">{formatDate(converted.date)}</span>
                    <span className="slot-time">
                      {formatTime(converted.time)} – {formatTime(convertedEnd.time)}
                    </span>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {poll.responses.map(r => (
              <tr key={r.id}>
                <td>{r.participantName}</td>
                {poll.timeSlots.map(slot => (
                  <td key={slot.id} className={voteCounts[slot.id] === maxVotes && maxVotes > 0 ? 'col-highlight' : ''}>
                    {r.selectedSlotIds.includes(slot.id) ? <span className="cell-check">✓</span> : <span className="cell-empty">—</span>}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="total-row">
              <td>Total</td>
              {poll.timeSlots.map(slot => (
                <td key={slot.id} className={voteCounts[slot.id] === maxVotes && maxVotes > 0 ? 'total-best' : ''}>
                  {voteCounts[slot.id]}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
