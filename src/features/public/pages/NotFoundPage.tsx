import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-[960px] px-4 py-16 text-center md:px-6">
      <h1 className="mb-4 font-heading text-4xl font-bold text-primary-dark">404</h1>
      <p className="mb-6 text-lg text-text-secondary">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center rounded bg-primary px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        Return to Home
      </Link>
    </div>
  )
}

