// /app/not-found.js
import Link from 'next/link'
import { RiArrowRightLine } from 'react-icons/ri'

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center"
      style={{ backgroundColor: '#393190', paddingTop: '5rem' }}
    >
      <div className="container-wide py-20">
        <div
          className="font-bold mb-4"
          style={{ fontSize: '8rem', color: 'rgba(255,255,255,0.06)', lineHeight: 1, fontFamily: 'var(--font-mono)' }}
        >
          404
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Page Not Found</h1>
        <p className="text-base mb-8" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '440px' }}>
          The page you're looking for doesn't exist or has been moved. Navigate back to the homepage.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/" className="btn-primary">
            Back to Home <RiArrowRightLine size={18} />
          </Link>
          <Link href="/contact" className="btn-outline-light">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  )
}
