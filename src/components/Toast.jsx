import { useEffect } from 'react'

export default function Toast({ message, type = 'error', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className="toast-container">
      <div className={`toast toast--${type}`} role="status" aria-live="polite">
        {message}
        <button className="toast__close" onClick={onClose} aria-label="Close notification">
          &times;
        </button>
      </div>
    </div>
  )
}
