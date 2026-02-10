import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ShareLink() {
  const { id } = useParams()
  const [copied, setCopied] = useState(false)
  const [poll, setPoll] = useState(null)
  const pollUrl = `${window.location.origin}/poll/${id}`

  useEffect(() => {
    fetch(`/api/polls/${id}`)
      .then(res => res.json())
      .then(data => setPoll(data))
      .catch(err => console.error('Failed to fetch poll:', err))
  }, [id])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pollUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: select the text
      const input = document.querySelector('.link-card__url')
      if (input) {
        input.select()
        document.execCommand('copy')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    }
  }

  return (
    <div className="page-container page-fade text-center">
      <div className="success-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>

      <h1>Your poll is ready!</h1>
      <p className="subtitle" style={{ marginBottom: 32 }}>
        {poll ? poll.title : 'Share this link with participants'}
      </p>

      <div className="link-card">
        <input
          className="link-card__url"
          value={pollUrl}
          readOnly
          onClick={(e) => e.target.select()}
          aria-label="Poll URL"
        />
        <button
          className="btn btn--primary"
          onClick={handleCopy}
          style={copied ? { background: 'var(--success)' } : {}}
        >
          {copied ? '✓ Copied!' : 'Copy Link'}
        </button>
      </div>

      <div style={{ marginTop: 24 }}>
        <Link to={`/poll/${id}`} className="btn btn--text">
          View Poll
        </Link>
      </div>
    </div>
  )
}
