// /components/layout/Footer.js
import Link from 'next/link'
import { company, navLinks, services } from '@/lib/data'
import { Mail, Phone, MapPin, Linkedin, ArrowRight, ExternalLink } from 'lucide-react'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: '#0a1628', color: 'rgba(255,255,255,0.65)' }}>

      {/* Export credibility strip */}
      <div style={{ backgroundColor: '#061020', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="container-wide py-4 flex flex-col sm:flex-row items-center justify-between gap-3 flex-wrap">
          <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Exporting to
          </span>
          <div className="flex items-center gap-6 flex-wrap justify-center">
            {['🇬🇧 United Kingdom', '🇫🇷 France', '🇨🇦 Canada', '🇺🇸 USA'].map((m) => (
              <span key={m} className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.75)' }}>{m}</span>
            ))}
          </div>
          <span className="text-xs font-medium" style={{ color: '#0ea5e9' }}>IEC · {company.iec}</span>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Logo scrolled={false} />
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Precision CNC machining, 5-axis components, VMC/VTL job work, and EDM tyre mold manufacturing from MIDC Ambad, Nashik. ISO-grade quality. Export-ready.
            </p>
            <div className="flex flex-col gap-2 text-xs mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>
              <span>GST: {company.gst}</span>
              <span>IEC: {company.iec}</span>
              <span>Legal: {company.legalStructure} Firm</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={company.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all hover:bg-blue-600"
                style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.55)' }}
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={company.social.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg transition-all"
                style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.55)' }}
                aria-label="Website"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-white">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm flex items-center gap-2 group transition-colors"
                    style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                  >
                    <ArrowRight size={13} style={{ color: '#0ea5e9' }} />
                    <span className="group-hover:text-white transition-colors">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-white">Services</h4>
            <ul className="flex flex-col gap-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-sm flex items-center gap-2 group transition-colors"
                    style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                  >
                    <ArrowRight size={13} style={{ color: '#0ea5e9' }} />
                    <span className="group-hover:text-white transition-colors">{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-white">Contact Us</h4>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0" style={{ color: '#0ea5e9' }} />
                <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                  {company.address.full}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="shrink-0" style={{ color: '#0ea5e9' }} />
                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                >
                  {company.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="shrink-0" style={{ color: '#0ea5e9' }} />
                <a
                  href={`mailto:${company.contact.email}`}
                  className="text-sm transition-colors hover:text-white"
                  style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                >
                  {company.contact.email}
                </a>
              </li>
              <li className="pt-1">
                <Link href="/contact" className="btn-primary text-sm py-2.5 px-5 w-full justify-center">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {year} Allied Industries (Nashik). All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.22)' }}>
            MIDC Ambad, Nashik — Precision Engineering since {company.founded}
          </p>
        </div>
      </div>
    </footer>
  )
}
