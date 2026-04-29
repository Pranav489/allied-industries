// /components/home/Stats.js
import { stats, materials } from '@/lib/data'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'

export default function Stats() {
  return (
    <section style={{ backgroundColor: '#0a1628' }}>
      <div className="container-wide py-20">

        {/* Headline stats grid */}
        <StaggerContainer
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px rounded-2xl overflow-hidden mb-24"
          style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          {stats.map((s, i) => (
            <StaggerItem key={i}>
              <div className="flex flex-col items-center text-center py-10 px-4" style={{ background: '#0a1628' }}>
                <div
                  className="text-3xl lg:text-4xl font-black mb-2 tabular-nums"
                  style={{
                    fontFamily: s.mono ? 'var(--font-mono)' : 'inherit',
                    background: 'linear-gradient(135deg, #60a5fa 0%, #0ea5e9 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {s.value % 1 !== 0 ? (
                    <AnimatedCounter value={s.value} suffix={s.suffix} decimals={1} duration={2} />
                  ) : (
                    <AnimatedCounter value={s.value} suffix={s.suffix} duration={2} />
                  )}
                </div>
                <div className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
                  {s.label}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Materials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimatedSection preset="fadeLeft">
            <span className="section-label" style={{ color: '#60a5fa' }}>Material Grades</span>
            <span className="accent-line mt-3" />
            <h2 className="text-3xl font-black mb-4 text-white">
              Machining Across <span className="text-gradient">Critical Grades</span>
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
              From structural steels to pharmaceutical-grade stainless — we machine the materials your application demands, with full Mill Test Report traceability.
            </p>
          </AnimatedSection>

          <AnimatedSection preset="fadeRight">
            {materials.map((mat, i) => (
              <div
                key={mat.name}
                className="flex items-center justify-between py-4"
                style={{ borderBottom: i < materials.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: mat.color }} />
                  <span className="font-semibold text-white">{mat.name}</span>
                </div>
                <span className="text-sm font-mono" style={{ color: '#60a5fa', fontFamily: 'var(--font-mono)' }}>
                  {mat.spec}
                </span>
              </div>
            ))}
          </AnimatedSection>
        </div>

      </div>
    </section>
  )
}
