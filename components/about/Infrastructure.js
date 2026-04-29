// /components/about/Infrastructure.js
import { infrastructure, machineList } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { CheckCircle } from 'lucide-react'

const qualitySteps = [
  'Incoming raw material inspection — hardness, dimensions, MTR review',
  'In-process gauging at each critical machining stage',
  'CMM final inspection — full dimensional report issued per batch',
  'Material Test Report (MTR) archived and traceable per lot',
  'Drawing revision control — ISO-compliant document management',
]

export default function Infrastructure() {
  return (
    <section className="bg-pale" style={{ padding: '6rem 0' }}>
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* Left — Metrics + Quality */}
          <div>
            <AnimatedSection preset="fadeLeft">
              <span className="section-label">Infrastructure</span>
              <span className="accent-line mt-3" />
              <h2 className="text-3xl font-black mb-8" style={{ color: '#1e3a8a' }}>
                Facility &amp; Capabilities
              </h2>
            </AnimatedSection>

            <StaggerContainer className="grid grid-cols-2 gap-px rounded-xl overflow-hidden mb-10" style={{ background: '#bfdbfe' }}>
              {infrastructure.map((item) => (
                <StaggerItem key={item.label}>
                  <div className="p-8 bg-white">
                    <div
                      className="text-2xl font-black mb-1"
                      style={{ color: '#1d4ed8', fontFamily: 'var(--font-mono)' }}
                    >
                      {item.value}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#64748b' }}>
                      {item.label}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <AnimatedSection preset="fadeLeft" delay={0.15}>
              <div className="rounded-2xl p-7" style={{ background: '#0a1628' }}>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-5 text-white">Quality Process</h4>
                <ul className="flex flex-col gap-3">
                  {qualitySteps.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.65)' }}>
                      <CheckCircle size={15} className="mt-0.5 shrink-0" style={{ color: '#0ea5e9' }} />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>

          {/* Right — Machine list */}
          <div>
            <AnimatedSection preset="fadeRight">
              <span className="section-label">Machine Park</span>
              <span className="accent-line mt-3" />
              <h2 className="text-3xl font-black mb-8" style={{ color: '#1e3a8a' }}>
                Equipment Highlights
              </h2>
            </AnimatedSection>

            <StaggerContainer>
              {machineList.map((machine, i) => (
                <StaggerItem key={machine.name}>
                  <div
                    className="flex justify-between items-start py-5"
                    style={{ borderBottom: i < machineList.length - 1 ? '1px solid #bfdbfe' : 'none' }}
                  >
                    <div>
                      <div className="font-bold text-sm mb-0.5" style={{ color: '#1e3a8a' }}>{machine.name}</div>
                      <div className="text-xs" style={{ color: '#64748b' }}>{machine.detail}</div>
                    </div>
                    <span
                      className="text-xs font-black ml-4 shrink-0 tabular-nums"
                      style={{ color: '#1d4ed8', fontFamily: 'var(--font-mono)' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

        </div>
      </div>
    </section>
  )
}
