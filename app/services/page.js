// /app/services/page.js
import { siteSEO } from '@/utils/seoConfig'
import ServicesList from '@/components/services/ServicesList'
import { services } from '@/lib/data'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Services',
  description:
    'CNC Turning, VMC Machining, 5-Axis CNC, VTL Job Work, EDM Tyre Molds, Precision Shaft Manufacturing, and Repairing Services — Allied Industries Nashik.',
  openGraph: {
    title: 'Precision Engineering Services — Allied Industries Nashik',
    description: 'CNC turning, 5-axis machining, VMC, VTL, EDM tyre molds and more from MIDC Ambad, Nashik.',
    url: `${siteSEO.baseUrl}/services`,
  },
}

export default function ServicesPage() {
  return (
    <>
      {/* Page hero */}
      <div className="bg-gradient-blue" style={{ paddingTop: '5rem' }}>
        <div className="container-wide py-20">
          <span className="section-label" style={{ color: '#60a5fa' }}>Services</span>
          <span className="accent-line mt-3" />
          <h1 className="text-4xl md:text-5xl font-black text-white mb-5" style={{ lineHeight: 1.1 }}>
            7 Precision Disciplines.<br />One Trusted Partner.
          </h1>
          <p className="text-lg max-w-xl mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
            From CNC turning to 5-axis machining, EDM tyre molds, and VTL job work — every capability under one roof in MIDC Ambad, Nashik.
          </p>
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="tag-dark text-xs"
                style={{ textDecoration: 'none' }}
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <ServicesList />

      {/* CTA */}
      <div className="bg-navy">
        <div className="container-wide py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            Need a Custom Precision Component?
          </h2>
          <p className="text-base mb-8 mx-auto" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: '500px' }}>
            Share your drawing and specifications. We quote within 24 hours.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
            Get a Quote <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </>
  )
}
