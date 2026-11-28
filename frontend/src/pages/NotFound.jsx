
import { Link } from 'react-router-dom'
import { ArrowLeft, Home } from 'lucide-react'

function NotFound() {
  return (
    <section className="not-found-section">
      <div className="container not-found-content">
        <span className="section-tag">PAGE NOT FOUND</span>

        <h1>404</h1>

        <h2>Oops! This page doesn't exist.</h2>

        <p>
          The page you're looking for may have been moved,
          deleted or the address may be incorrect.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn-primary">
            <Home size={18} /> Back to Homepage
          </Link>

          <button
            className="btn-secondary"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={18} /> Go Back
          </button>
        </div>
      </div>
    </section>
  )
}

export default NotFound
