import { useState, useEffect } from 'react'
import TimezoneSelector from './TimezoneSelector'

export default function TimezoneModal({ currentTimezone, onApply, onClose }) {
  const [selected, setSelected] = useState(currentTimezone)

  useEffect(() => {
    function handleEsc(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [onClose])

  return (
    <div className="tz-modal-overlay" onClick={onClose}>
      <div
        className="tz-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="tz-modal-title"
      >
        <button
          type="button"
          className="tz-modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 id="tz-modal-title" className="tz-modal__title">Select Display Timezone</h2>
        <div className="tz-modal__body">
          <TimezoneSelector value={selected} onChange={setSelected} id="tz-modal-select" />
        </div>
        <div className="tz-modal__actions">
          <button type="button" className="btn btn--secondary" onClick={onClose}>Cancel</button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => { onApply(selected); onClose() }}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
