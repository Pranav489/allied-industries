// /components/home/WhyChooseUs.js
import { whyChooseUs } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { Target, Globe, Building2, Award, FileCheck, Clock } from 'lucide-react'
import Link from 'next/link'

const iconMap = { Target, Globe, Building2, Award, FileCheck, Clock }

export default function WhyChooseUs() {
  return (
    <section className="bg-pale" style={{ padding: '6rem 0' }}>
      <div className="container-wide">

        <AnimatedSection preset="fadeUp" className="text-center mb-16">
          <span className="accent-line mx-auto" />
          <span className="section-label">Why Allied Industries</span>
          <h2 className="text-3xl lg:text-4xl font-black mt-3 mb-4" style={{ color: '#1e3a8a' }}>
            Engineered for <span className="text-gradient">Global Standards</span>
          </h2>
          <p className="text-base max-w-2xl mx-auto" style={{ color: '#64748b' }}>
            Two decades of precision manufacturing, four export markets, and a commitment to micron-level accuracy that our clients count on.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] ?? Target
            return (
              <StaggerItem key={item.title}>
                <div className="feature-item h-full flex-col">
                  <div className="flex items-start gap-4 w-full">
                    <div
                      className="p-3 rounded-xl flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)', color: 'white' }}
                    >
                      <Icon size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <h3 className="text-sm font-bold" style={{ color: '#1e3a8a' }}>{item.title}</h3>
                        <span
                          className="text-xs font-black tabular-nums px-2 py-0.5 rounded-full"
                          style={{ background: 'rgba(29,78,216,0.1)', color: '#1d4ed8' }}
                        >
                          {item.stat}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: '#64748b' }}>{item.desc}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        <AnimatedSection preset="fadeUp" delay={0.2} className="text-center mt-12">
          <Link href="/about" className="btn-outline">
            Learn Our Story
          </Link>
        </AnimatedSection>

      </div>
    </section>
  )
}
