// /components/home/FeaturedPortfolio.js
import Image from 'next/image'
import Link from 'next/link'
import { portfolio } from '@/lib/data'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import { ArrowRight, Play } from 'lucide-react'

export default function FeaturedPortfolio() {
  const featured = portfolio.slice(0, 4)

  return (
    <section className="bg-white" style={{ padding: '6rem 0' }}>
      <div className="container-wide">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <AnimatedSection preset="fadeLeft">
            <span className="section-label">Our Work</span>
            <span className="accent-line mt-3" />
            <h2 className="text-3xl lg:text-4xl font-black mt-1" style={{ color: '#1e3a8a' }}>
              Featured <span style={{ color: '#1d4ed8' }}>Portfolio</span>
            </h2>
            <p className="text-base mt-3 max-w-lg" style={{ color: '#64748b' }}>
              A selection of precision components and tyre molds manufactured at Allied Industries for global OEM clients.
            </p>
          </AnimatedSection>
          <AnimatedSection preset="fadeRight" className="shrink-0">
            <Link href="/portfolio" className="btn-outline flex items-center gap-2">
              Full Portfolio <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((item) => (
            <StaggerItem key={item.id}>
              <div className="group relative rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.85) 0%, rgba(10,22,40,0.2) 50%, transparent 100%)' }}
                />

                {/* Video badge */}
                {item.videoId && (
                  <div className="absolute top-4 right-4">
                    <div
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white"
                      style={{ background: 'rgba(14,165,233,0.8)', backdropFilter: 'blur(4px)' }}
                    >
                      <Play size={11} className="fill-white" /> Video
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-dark text-[10px]">{tag}</span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm line-clamp-2 mb-4" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.specs.slice(0, 2).map((spec) => (
                      <span key={spec} className="text-xs px-2 py-0.5 rounded-full font-mono" style={{ background: 'rgba(96,165,250,0.15)', color: '#60a5fa', border: '1px solid rgba(96,165,250,0.25)' }}>
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection preset="fadeUp" delay={0.15} className="text-center mt-12">
          <Link href="/portfolio" className="btn-primary flex items-center gap-2 mx-auto w-fit">
            View All Products <ArrowRight size={16} />
          </Link>
        </AnimatedSection>

      </div>
    </section>
  )
}
