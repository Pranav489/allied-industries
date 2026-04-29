// /components/about/CompanyStory.js
import { company } from '@/lib/data'
import AnimatedSection from '@/components/ui/AnimatedSection'
import Image from 'next/image'

const facts = [
  { label: 'Founded', value: String(company.founded), mono: false },
  { label: 'Structure', value: company.legalStructure, mono: false },
  { label: 'Location', value: 'MIDC Ambad, Nashik', mono: false },
  { label: 'GST', value: company.gst, mono: true },
  { label: 'IEC', value: company.iec, mono: true },
  { label: 'Team', value: `${company.employees} Members`, mono: false },
]

export default function CompanyStory() {
  return (
    <section className="bg-white" style={{ padding: '6rem 0' }}>
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Story */}
          <AnimatedSection preset="fadeLeft">
            <span className="section-label">Our Story</span>
            <span className="accent-line mt-3" />
            <h2 className="text-3xl md:text-4xl font-black mb-8" style={{ color: '#1e3a8a' }}>
              Built on Precision.<br />Driven by Excellence.
            </h2>

            <div className="flex flex-col gap-5 text-base leading-relaxed" style={{ color: '#64748b' }}>
              <p>
                Allied Industries was founded in{' '}
                <strong style={{ color: '#1e3a8a' }}>{company.founded}</strong> by{' '}
                <strong style={{ color: '#1e3a8a' }}>{company.founder}</strong> in the MIDC Ambad industrial area of Nashik, Maharashtra. Starting with a clear focus on precision CNC machining, the company grew by combining disciplined manufacturing with a genuine commitment to dimensional accuracy.
              </p>
              <p>
                The early years established a reputation for consistent quality on turned and VMC-machined components serving the local pump and compressor industry. That reputation opened doors — by 2008, Allied Industries had secured its first international supply agreement with a UK-based mechanical seal manufacturer.
              </p>
              <p>
                Each subsequent decade brought new capability investments: 5-axis machining in 2012, EDM for tyre mold manufacturing in 2015, and expanded VTL capacity for giant OTR segments in 2022. Today, Allied Industries supplies precision components to industrial OEMs across the UK, France, Canada, and the USA.
              </p>
              <p>
                The company remains a partnership firm with {company.employees} skilled team members — lean by design, precise by necessity.
              </p>
            </div>

            {/* Fact grid */}
            <div className="grid grid-cols-2 gap-px mt-10 rounded-xl overflow-hidden" style={{ background: '#bfdbfe' }}>
              {facts.map((f) => (
                <div key={f.label} className="p-4 bg-pale">
                  <div className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: '#64748b' }}>{f.label}</div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: '#1e3a8a', fontFamily: f.mono ? 'var(--font-mono)' : 'inherit' }}
                  >
                    {f.value}
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Right — Images */}
          <div className="flex flex-col gap-5">
            <AnimatedSection preset="fadeRight">
              <div className="relative rounded-2xl overflow-hidden" style={{ height: '340px' }}>
                <Image
                  src="https://5.imimg.com/data5/SELLER/Default/2023/9/345065276/OR/PL/AU/1246724/5-axis-machining-services-500x500.jpeg"
                  alt="Allied Industries machining facility"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 px-6 py-4 rounded-b-2xl"
                  style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.9), transparent)' }}
                >
                  <div className="text-xs uppercase tracking-widest font-bold mb-0.5" style={{ color: '#0ea5e9' }}>Founder</div>
                  <div className="text-white font-bold">{company.founder}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    Established {company.founded} · MIDC Ambad, Nashik
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection preset="fadeRight" delay={0.1}>
              <div className="relative rounded-2xl overflow-hidden" style={{ height: '200px' }}>
                <Image
                  src="https://5.imimg.com/data5/SELLER/Default/2023/9/347649996/FR/DL/KA/1246724/vmc-machined-components-500x500.jpeg"
                  alt="CNC machining in operation"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 rounded-2xl" style={{ background: 'rgba(30,58,138,0.25)' }} />
              </div>
            </AnimatedSection>
          </div>

        </div>
      </div>
    </section>
  )
}
