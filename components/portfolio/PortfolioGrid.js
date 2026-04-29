'use client'
// /components/portfolio/PortfolioGrid.js
import { useState } from 'react'
import { portfolio } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const categories = ['All', ...Array.from(new Set(portfolio.map((p) => p.category)))]

export default function PortfolioGrid() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? portfolio : portfolio.filter((p) => p.category === active)

  return (
    <section className="bg-white" style={{ padding: '4rem 0 6rem' }}>
      <div className="container-wide">

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-12 pb-6" style={{ borderBottom: '1px solid #bfdbfe' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: active === cat ? '#1d4ed8' : 'transparent',
                color: active === cat ? '#ffffff' : '#64748b',
                border: `1px solid ${active === cat ? '#1d4ed8' : '#bfdbfe'}`,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group rounded-2xl border overflow-hidden transition-shadow duration-300 hover:shadow-xl"
                style={{ borderColor: '#bfdbfe' }}
              >
                {/* Image */}
                <div className="relative overflow-hidden" style={{ height: '260px' }}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.7) 0%, transparent 55%)' }}
                  />

                  {/* Category pill */}
                  <div className="absolute top-4 left-4">
                    <span className="tag-dark text-xs">{item.category}</span>
                  </div>

                  {/* Video badge */}
                  {item.videoId && (
                    <div className="absolute top-4 right-4">
                      <div
                        className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                        style={{ background: 'rgba(14,165,233,0.8)' }}
                      >
                        <Play size={10} className="fill-white" /> Video
                      </div>
                    </div>
                  )}

                  {/* Tags on image bottom */}
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag-dark text-[10px]">{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-base font-bold mb-2" style={{ color: '#1e3a8a' }}>{item.title}</h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: '#64748b' }}>{item.description}</p>

                  {/* Specs */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mb-5">
                    {item.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full shrink-0" style={{ background: '#0ea5e9' }} />
                        <span className="text-xs" style={{ color: '#1d4ed8', fontFamily: 'var(--font-mono)' }}>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <div className="mt-16 pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6" style={{ borderTop: '1px solid #bfdbfe' }}>
          <div>
            <h3 className="text-xl font-bold mb-2" style={{ color: '#1e3a8a' }}>Have a Custom Requirement?</h3>
            <p className="text-sm" style={{ color: '#64748b' }}>
              Send your drawing and specifications — we'll quote within 24 hours.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0 flex items-center gap-2">
            Send Your Drawing <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  )
}
