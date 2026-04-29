// /components/home/Capabilities.js
import Link from 'next/link'
import Image from 'next/image'
import { services } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { ArrowRight } from 'lucide-react'

export default function Capabilities() {
  return (
    <section className="bg-white" style={{ padding: '6rem 0' }}>
      <div className="container-wide">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <AnimatedSection preset="fadeLeft">
            <span className="section-label">What We Do</span>
            <span className="accent-line mt-3" />
            <h2 className="text-3xl lg:text-4xl font-black mt-1" style={{ color: '#1e3a8a' }}>
              Manufacturing <span style={{ color: '#1d4ed8' }}>Capabilities</span>
            </h2>
            <p className="text-base mt-3 max-w-lg" style={{ color: '#64748b' }}>
              Seven precision disciplines under one roof — from CNC turning to 5-axis machining and EDM tyre molds. No outsourcing, full accountability.
            </p>
          </AnimatedSection>
          <AnimatedSection preset="fadeRight" className="shrink-0">
            <Link href="/services" className="btn-outline flex items-center gap-2">
              All Services <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <Link
                href={`/services#${service.id}`}
                className="service-card group flex flex-col h-full"
                style={{ textDecoration: 'none' }}
              >
                {/* Image thumbnail */}
                <div className="relative w-full rounded-lg overflow-hidden mb-5" style={{ height: '160px' }}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(30,58,138,0.6) 0%, transparent 60%)' }}
                  />
                </div>

                <h3 className="text-base font-bold mb-2 transition-colors group-hover:text-primary" style={{ color: '#1e3a8a' }}>
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed flex-1 mb-4" style={{ color: '#64748b' }}>
                  {service.shortDesc}
                </p>

                {/* Capability pills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.capabilities.slice(0, 3).map((cap) => (
                    <span key={cap} className="tag text-[10px]">{cap.split(':')[0]}</span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest" style={{ color: '#1d4ed8' }}>
                  Explore <ArrowRight size={13} />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  )
}
