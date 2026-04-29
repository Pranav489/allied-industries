// /components/home/Hero.js
import Link from 'next/link'
import { company } from '@/lib/data'
import { RiArrowRightLine, RiPlayCircleLine } from 'react-icons/ri'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ backgroundColor: '#393190', paddingTop: '5rem' }}
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Accent corner */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-10"
        style={{ background: 'linear-gradient(135deg, transparent 40%, #36108a 100%)' }}
      />

      {/* Red accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: '#fb5440' }} />

      <div className="container-wide relative z-10 py-20 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Text content */}
          <div>
            {/* Label */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: '#fb5440' }}>
                Est. {company.founded} · MIDC Ambad, Nashik
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" style={{ lineHeight: 1.1 }}>
              Precision<br />
              <span style={{ color: '#fb5440' }}>Engineered.</span><br />
              Globally Trusted.
            </h1>

            <p className="text-lg leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.65)', maxWidth: '520px' }}>
              CNC turning, 5-axis machining, VMC, VTL job work, and EDM tyre mold manufacturing. Serving industrial clients across UK, France, Canada, and USA since 2004.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-14">
              <Link href="/services" className="btn-primary">
                View Services <RiArrowRightLine size={18} />
              </Link>
              <Link href="/portfolio" className="btn-outline-light">
                See Portfolio
              </Link>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-0" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
              {[
                { v: '0.5µ', l: 'Precision' },
                { v: '20+', l: 'Years' },
                { v: '4+', l: 'Countries' },
              ].map((s, i) => (
                <div
                  key={s.l}
                  className="pt-6 pr-6"
                  style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.12)' : 'none' }}
                >
                  <div
                    className="text-2xl font-bold mb-1"
                    style={{ color: '#fb5440', fontFamily: 'var(--font-mono)' }}
                  >
                    {s.v}
                  </div>
                  <div className="text-xs uppercase tracking-widest font-medium" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Visual panel */}
          <div className="hidden lg:block relative">
            {/* Main image placeholder — REPLACE WITH ACTUAL SHOP/MACHINE IMAGE */}
            <div
              className="relative overflow-hidden"
              style={{ height: '520px', backgroundColor: '#2a2170' }}
            >
              <div className="img-placeholder h-full">
                {/* REPLACE WITH ACTUAL IMAGE: CNC machine / shop floor */}
              </div>

              {/* Overlay badge */}
              <div
                className="absolute bottom-6 left-6 right-6 p-5"
                style={{ backgroundColor: 'rgba(57,49,144,0.92)', borderLeft: '3px solid #fb5440' }}
              >
                <div className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: '#fb5440' }}>
                  Precision Capability
                </div>
                <div className="text-white font-bold text-lg font-mono">±0.005mm tolerance</div>
                <div className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.5)' }}>CMM verified · Every batch</div>
              </div>
            </div>

            {/* Secondary badge — export */}
            <div
              className="absolute -top-4 -right-4 p-4"
              style={{ backgroundColor: '#fb5440', minWidth: '140px' }}
            >
              <div className="text-xs uppercase tracking-widest font-semibold text-white opacity-80 mb-1">Exporting to</div>
              <div className="text-white font-bold text-sm">UK · FR · CA · US</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
    </section>
  )
}
