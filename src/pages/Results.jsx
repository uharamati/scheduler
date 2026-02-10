import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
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

function Skeleton() {
  return (
    <div className="page-container page-container--wide page-fade">
      <div className="skeleton skeleton--title" style={{ marginBottom: 12 }} />
      <div className="skeleton skeleton--text" style={{ marginBottom: 32, width: '30%' }} />
      <div className="skeleton skeleton--row" style={{ marginBottom: 12 }} />
      <div className="skeleton skeleton--row" style={{ marginBottom: 12 }} />
      <div className="skeleton skeleton--row" style={{ marginBottom: 12 }} />
      <div className="skeleton skeleton--row" />
    </div>
  )
}

export default function Results() {
  const { id } = useParams()
  const [poll, setPoll] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [copied, setCopied] = useState(false)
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

  const handleCopy = async () => {
    const url = `${window.location.origin}/poll/${id}`
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Fallback
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (loading) return <Skeleton />
  if (notFound) {
    return (
      <div className="page-container page-fade text-center" style={{ paddingTop: 64 }}>
        <div style={{ fontSize: 64, color: 'var(--text-muted)', marginBottom: 16 }}>?</div>
        <h1>Poll not found</h1>
        <p className="subtitle" style={{ marginBottom: 24 }}>This link may be invalid or the poll may have been removed.</p>
        <Link to="/" className="btn btn--text">Create a new poll</Link>
      </div>
    )
  }

  const voteCounts = {}
  poll.timeSlots.forEach(s => { voteCounts[s.id] = 0 })
  poll.responses.forEach(r => {
    r.selectedSlotIds.forEach(sid => { voteCounts[sid] = (voteCounts[sid] || 0) + 1 })
  })
  const maxVotes = Math.max(0, ...Object.values(voteCounts))

  const bestSlots = maxVotes > 0
    ? poll.timeSlots.filter(s => voteCounts[s.id] === maxVotes)
    : []

  const orgTz = poll.organizerTimezone || 'UTC'

  return (
    <div className="page-container page-container--wide page-fade">
      <h1>{poll.title}</h1>
      {poll.description && <p className="subtitle">{poll.description}</p>}
      <div style={{ marginTop: 12, marginBottom: 16 }}>
        <span className="badge badge--blue">
          {poll.responses.length} participant{poll.responses.length !== 1 ? 's' : ''}
        </span>
      </div>

      <TimezoneInfoBanner timezone={displayTz} onChange={handleTzChange} />

      {bestSlots.length > 0 && (
        <div className="best-time-card">
          <span className="best-time-card__icon">✓</span>
          <div className="best-time-card__text">
            Best time:{' '}
            <strong>
              {bestSlots.map((s, i) => {
                const converted = convertTime(s.date, s.startTime, orgTz, displayTz)
                const convertedEnd = convertTime(s.date, addMinutes(s.startTime, poll.duration), orgTz, displayTz)
                return (
                  <span key={s.id}>
                    {i > 0 && ' or '}
                    {formatDate(converted.date)} — {formatTime(converted.time)} to {formatTime(convertedEnd.time)}
                  </span>
                )
              })}
            </strong>
            <br />
            <span className="best-time-card__count">
              ({maxVotes} out of {poll.responses.length} available)
            </span>
          </div>
        </div>
      )}

      {poll.responses.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state__icon">📅</div>
            <div className="empty-state__title">No responses yet</div>
            <div className="empty-state__text">Share the link to start collecting availability.</div>
            <button className="btn btn--primary" onClick={handleCopy}>
              {copied ? '✓ Copied!' : 'Share Link'}
            </button>
          </div>
        </div>
      ) : (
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
      )}

      <div className="action-bar">
        <button className="btn btn--secondary" onClick={handleCopy}>
          {copied ? '✓ Copied!' : 'Share Link'}
        </button>
        <Link to={`/poll/${id}`} className="btn btn--primary">
          Add Your Response
        </Link>
      </div>
    </div>
  )
}
