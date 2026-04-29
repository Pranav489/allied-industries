'use client'
// /components/home/VideoSection.js
import { useState } from 'react'
import Image from 'next/image'
import { videos } from '@/lib/data'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Play, X } from 'lucide-react'

function VideoCard({ video, onPlay }) {
  return (
    <AnimatedSection preset="scaleUp">
      <div
        className="relative rounded-2xl overflow-hidden cursor-pointer group"
        style={{ aspectRatio: '16/9' }}
        onClick={() => onPlay(video.id)}
      >
        <Image
          src={video.thumb}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        <div className="absolute inset-0" style={{ background: 'rgba(10,22,40,0.45)' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
            style={{ background: 'rgba(14,165,233,0.9)', boxShadow: '0 0 32px rgba(14,165,233,0.5)' }}
          >
            <Play size={26} className="text-white ml-1" />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-semibold text-sm">{video.title}</p>
        </div>
      </div>
    </AnimatedSection>
  )
}

export default function VideoSection() {
  const [activeId, setActiveId] = useState(null)

  return (
    <section style={{ backgroundColor: '#0a1628', padding: '6rem 0' }}>
      <div className="container-wide">

        <AnimatedSection preset="fadeUp" className="text-center mb-14">
          <span className="accent-line mx-auto" />
          <span className="section-label" style={{ color: '#60a5fa' }}>Watch Us Work</span>
          <h2 className="text-3xl lg:text-4xl font-black mt-3 mb-4 text-white">
            See <span className="text-gradient">Precision in Motion</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Real footage from our shop floor — tyre mold machining and OTR segment manufacturing at Allied Industries, Nashik.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((v) => (
            <VideoCard key={v.id} video={v} onPlay={setActiveId} />
          ))}
        </div>

      </div>

      {/* Lightbox */}
      {activeId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)' }}
          onClick={() => setActiveId(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full text-white"
            style={{ background: 'rgba(255,255,255,0.1)' }}
            onClick={() => setActiveId(null)}
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <div
            className="w-full rounded-2xl overflow-hidden"
            style={{ maxWidth: '900px', aspectRatio: '16/9' }}
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${activeId}?autoplay=1&rel=0`}
              title="Allied Industries Video"
              allow="autoplay; encrypted-media; fullscreen"
              className="w-full h-full"
              style={{ border: 'none' }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
