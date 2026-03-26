import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main style={{ padding: '3rem 2rem' }}>
      <h1>404 — Page Not Found 😕</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to='/' style={{ color: '#1A56DB' }}>← Go back home</Link>
    </main>
  )
}
