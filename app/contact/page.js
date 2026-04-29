// /app/contact/page.js
import { siteSEO } from '@/utils/seoConfig'
import ContactForm from '@/components/contact/ContactForm'

export const metadata = {
  title: 'Contact',
  description:
    'Contact Allied Industries (Nashik) — MIDC Ambad, Nashik. Send your drawings for CNC machining, tyre mold, shaft, or precision component requirements. Quote within 24 hours.',
  openGraph: {
    title: 'Contact Allied Industries Nashik — Get a Quote',
    description: 'Send your engineering drawings and get a precision machining quote within 24 hours.',
    url: `${siteSEO.baseUrl}/contact`,
  },
}

export default function ContactPage() {
  return (
    <>
      {/* Page hero */}
      <div className="bg-gradient-blue" style={{ paddingTop: '5rem' }}>
        <div className="container-wide py-16">
          <span className="section-label" style={{ color: '#60a5fa' }}>Contact</span>
          <span className="accent-line mt-3" />
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ lineHeight: 1.1 }}>
            Let's Work Together
          </h1>
          <p className="text-lg max-w-lg" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Send your drawing, describe your requirements, and we'll respond with a quote and lead time within 24 hours.
          </p>
        </div>
      </div>

      <ContactForm />
    </>
  )
}
