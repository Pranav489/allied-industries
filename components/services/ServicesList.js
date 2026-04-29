// /components/services/ServicesList.js
import { services } from '@/lib/data'
import Link from 'next/link'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function ServicesList() {
  return (
    <section className="py-0">
      {services.map((service, index) => {
        const isEven = index % 2 === 0
        return (
          <div
            key={service.id}
            id={service.id}
            style={{ backgroundColor: isEven ? '#ffffff' : '#f8faff', borderBottom: '1px solid #bfdbfe' }}
          >
            <div className="container-wide py-20">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                {/* Content */}
                <AnimatedSection preset={isEven ? 'fadeLeft' : 'fadeRight'} className={isEven ? '' : 'lg:order-2'}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="tag-accent">Service {String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <span className="accent-line" />
                  <h2 className="text-2xl md:text-3xl font-black mb-4" style={{ color: '#1e3a8a' }}>
                    {service.title}
                  </h2>
                  <p className="text-base leading-relaxed mb-8" style={{ color: '#64748b' }}>
                    {service.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: '#1e3a8a' }}>
                      Key Capabilities
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2">
                          <CheckCircle size={14} className="mt-0.5 shrink-0" style={{ color: '#0ea5e9' }} />
                          <span className="text-sm" style={{ color: '#334155', fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>
                            {cap}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Product tags */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {service.products.map((p) => (
                      <span key={p} className="tag">{p}</span>
                    ))}
                  </div>

                  <Link href="/contact" className="btn-primary inline-flex items-center gap-2 text-sm">
                    Request Quote <ArrowRight size={15} />
                  </Link>
                </AnimatedSection>

                {/* Visual */}
                <AnimatedSection preset={isEven ? 'fadeRight' : 'fadeLeft'} className={isEven ? '' : 'lg:order-1'}>
                  <div className="relative rounded-2xl overflow-hidden" style={{ height: '380px' }}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(30,58,138,0.7) 0%, transparent 55%)' }}
                    />
                    <div className="absolute bottom-5 left-5">
                      <span
                        className="inline-block px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white rounded-lg"
                        style={{ background: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)' }}
                      >
                        {service.title}
                      </span>
                    </div>
                  </div>
                </AnimatedSection>

              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
