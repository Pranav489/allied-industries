// /components/about/Vision.js
import { vision } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { Target, Globe, Zap, Shield } from 'lucide-react'

const iconMap = { Target, Globe, Zap, Shield }

export default function Vision() {
  return (
    <section className="bg-gradient-blue" style={{ padding: '6rem 0' }}>
      <div className="container-wide">

        {/* Mission / Vision split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 mb-16 rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
          <AnimatedSection
            preset="fadeLeft"
            className="p-10 lg:p-14"
            style={{ borderRight: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }}
          >
            <span className="section-label" style={{ color: '#60a5fa' }}>Mission</span>
            <span className="accent-line mt-3" />
            <p className="text-xl md:text-2xl font-semibold leading-relaxed mt-4" style={{ color: 'rgba(255,255,255,0.9)' }}>
              {vision.mission}
            </p>
          </AnimatedSection>
          <AnimatedSection
            preset="fadeRight"
            className="p-10 lg:p-14"
            style={{ background: 'rgba(255,255,255,0.02)' }}
          >
            <span className="section-label" style={{ color: '#60a5fa' }}>Vision</span>
            <span className="accent-line mt-3" />
            <p className="text-xl md:text-2xl font-semibold leading-relaxed mt-4" style={{ color: 'rgba(255,255,255,0.9)' }}>
              {vision.visionStatement}
            </p>
          </AnimatedSection>
        </div>

        {/* Values */}
        <AnimatedSection preset="fadeUp" className="text-center mb-12">
          <span className="section-label" style={{ color: '#60a5fa' }}>Core Values</span>
          <h2 className="text-2xl md:text-3xl font-black text-white mt-2">What We Stand For</h2>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {vision.values.map((val, i) => {
            const Icon = iconMap[val.icon] ?? Target
            return (
              <StaggerItem key={val.title}>
                <div
                  className="p-7 rounded-2xl h-full"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)' }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                  <span
                    className="text-4xl font-black block mb-2"
                    style={{ color: 'rgba(255,255,255,0.06)', fontFamily: 'var(--font-mono)' }}
                  >
                    0{i + 1}
                  </span>
                  <h4 className="text-sm font-bold mb-2 text-white">{val.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{val.desc}</p>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

      </div>
    </section>
  )
}
