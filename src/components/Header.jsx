import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header style={{
      height: 56,
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <Link to="/" style={{
        fontSize: 20,
        fontWeight: 700,
        color: 'var(--text)',
        textDecoration: 'none',
      }}>
        Scheduler
      </Link>
    </header>
  )
}
