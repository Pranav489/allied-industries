// /components/home/ExportStrip.js
import { exportMarkets, industries } from '@/lib/data'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ExportStrip() {
  return (
    <section style={{ backgroundColor: '#1e3a8a' }}>

      {/* Export markets */}
      <div className="container-wide py-10" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <AnimatedSection preset="fadeUp">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="shrink-0 text-center md:text-left">
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#60a5fa' }}>
                Export Markets
              </span>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>Supplying since 2008</p>
            </div>

            <div className="flex-1 h-px hidden md:block" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />

            <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12">
              {exportMarkets.map((market) => (
                <div key={market.code} className="flex flex-col items-center gap-2">
                  <span style={{ fontSize: '2rem', lineHeight: 1 }}>{market.flag}</span>
                  <div className="text-center">
                    <div className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>
                      {market.country}
                    </div>
                    <div className="text-[10px]" style={{ color: 'rgba(255,255,255,0.35)' }}>Since {market.since}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Industries served */}
      <div className="container-wide py-8">
        <AnimatedSection preset="fadeUp" delay={0.1}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <span className="shrink-0 text-xs font-bold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Industries Served
            </span>
            <div className="flex-1 h-px hidden md:block" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }} />
            <div className="flex flex-wrap gap-2">
              {industries.map((ind) => (
                <span
                  key={ind.name}
                  className="tag-dark text-xs"
                >
                  {ind.name}
                </span>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

    </section>
  )
}
