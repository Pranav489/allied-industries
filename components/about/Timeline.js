// /components/about/Timeline.js
import { milestones } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

export default function Timeline() {
  return (
    <section style={{ backgroundColor: '#0a1628', padding: '6rem 0' }}>
      <div className="container-wide">

        <AnimatedSection preset="fadeUp" className="text-center mb-16">
          <span className="section-label" style={{ color: '#60a5fa' }}>Growth</span>
          <span className="accent-line mx-auto mt-3" />
          <h2 className="text-3xl md:text-4xl font-black text-white mt-3">20 Years of Milestones</h2>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          <div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{ backgroundColor: 'rgba(255,255,255,0.08)', transform: 'translateX(-50%)' }}
          />

          <StaggerContainer className="flex flex-col gap-0">
            {milestones.map((milestone, i) => (
              <StaggerItem key={milestone.year}>
                <div className={`relative flex items-start gap-8 py-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>

                  {/* Dot */}
                  <div
                    className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full mt-1.5 z-10"
                    style={{
                      background: 'linear-gradient(135deg, #1d4ed8, #0ea5e9)',
                      transform: 'translate(-50%, 0)',
                      boxShadow: '0 0 12px rgba(14,165,233,0.5)',
                    }}
                  />

                  {/* Year (desktop alternating side) */}
                  <div className={`hidden md:flex md:w-1/2 ${i % 2 === 0 ? 'justify-end pr-14' : 'justify-start pl-14'} items-center`}>
                    <span
                      className="text-5xl font-black"
                      style={{ color: 'rgba(255,255,255,0.05)', fontFamily: 'var(--font-mono)' }}
                    >
                      {milestone.year}
                    </span>
                  </div>

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'pl-14' : 'pr-14'}`}>
                    <div
                      className="text-xs font-bold mb-1 tabular-nums"
                      style={{ color: '#0ea5e9', fontFamily: 'var(--font-mono)' }}
                    >
                      {milestone.year}
                    </div>
                    <h3 className="text-base font-bold mb-2 text-white">{milestone.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                      {milestone.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
