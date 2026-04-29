// /components/home/HomeCTA.js
import Link from 'next/link'
import { company } from '@/lib/data'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'

export default function HomeCTA() {
  return (
    <section className="bg-gradient-blue" style={{ padding: '6rem 0' }}>
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <AnimatedSection preset="fadeLeft">
            <span className="section-label" style={{ color: '#60a5fa' }}>Work With Us</span>
            <span className="accent-line mt-3" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6 text-white" style={{ lineHeight: 1.15 }}>
              Ready to Source<br />
              <span className="text-gradient">Precision Components?</span>
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.65)' }}>
              Send us your drawing and we respond with a detailed quote within 24 hours. Prototype to 10,000-piece production batches. ISO-documented. Export-ready.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-primary flex items-center gap-2">
                Send Your Drawing <ArrowRight size={16} />
              </Link>
              <Link href="/portfolio" className="btn-outline-light">
                View Portfolio
              </Link>
            </div>
          </AnimatedSection>

          {/* Right — contact card */}
          <AnimatedSection preset="fadeRight" delay={0.1}>
            <div
              className="rounded-2xl p-8"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}
            >
              <h3 className="text-base font-bold text-white mb-1">{company.contactPerson}</h3>
              <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.45)' }}>{company.contactPersonTitle} — Allied Industries</p>

              <div className="flex flex-col gap-5">
                <a
                  href={`mailto:${company.contact.email}`}
                  className="flex items-center gap-4 group"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(14,165,233,0.2)' }}>
                    <Mail size={16} style={{ color: '#0ea5e9' }} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest mb-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Email</div>
                    <div className="text-sm font-medium text-white group-hover:text-accent transition-colors">{company.contact.email}</div>
                  </div>
                </a>

                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="flex items-center gap-4 group"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(14,165,233,0.2)' }}>
                    <Phone size={16} style={{ color: '#0ea5e9' }} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest mb-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Phone</div>
                    <div className="text-sm font-medium text-white group-hover:text-accent transition-colors">{company.contact.phone}</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(14,165,233,0.2)' }}>
                    <MapPin size={16} style={{ color: '#0ea5e9' }} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest mb-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>Address</div>
                    <div className="text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>{company.address.full}</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  )
}
