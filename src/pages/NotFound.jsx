import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page-container not-found-page">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This page isn&apos;t in the index.</h1>
      <p>The address may have changed, or the page may no longer be available.</p>
      <div className="not-found-actions">
        <Link className="button button-primary" to="/">
          <ArrowLeft size={15} aria-hidden="true" /> Back home
        </Link>
        <Link className="text-link" to="/projects">
          Browse projects <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default NotFound
