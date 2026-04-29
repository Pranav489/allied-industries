'use client'
// /components/home/HeroSlider.js
import { useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { heroSlides } from '@/lib/data'
import { ArrowRight, ChevronLeft, ChevronRight, Play } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

function VideoSlide({ videoId }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&enablejsapi=1`}
        title="Background video"
        allow="autoplay; encrypted-media"
        className="absolute pointer-events-none"
        style={{
          top: '50%',
          left: '50%',
          width: '177.78vh',
          minWidth: '100%',
          height: '56.25vw',
          minHeight: '100%',
          transform: 'translate(-50%, -50%)',
          border: 'none',
        }}
      />
    </div>
  )
}

function ImageSlide({ src, alt }) {
  return (
    <div className="absolute inset-0">
      <Image src={src} alt={alt} fill className="object-cover" sizes="100vw" priority />
    </div>
  )
}

const textVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
}

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prevRef = useRef(null)
  const nextRef = useRef(null)

  const slide = heroSlides[activeIndex]

  return (
    <section className="relative w-full overflow-hidden h-[70svh] min-h-[448px] md:h-[100svh] md:min-h-[640px]">

      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 9000, disableOnInteraction: false }}
        loop
        speed={1200}
        navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
        pagination={{ clickable: true }}
        onBeforeInit={(swiper) => {
          swiper.params.navigation.prevEl = prevRef.current
          swiper.params.navigation.nextEl = nextRef.current
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full h-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id} className="relative">
            {/* Media background */}
            {slide.type === 'video' ? (
              <VideoSlide videoId={slide.videoId} />
            ) : (
              <ImageSlide src={slide.image} alt={slide.title} />
            )}

            {/* Cinematic overlays */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.55) 55%, rgba(10,22,40,0.2) 100%)' }}
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.75) 0%, transparent 50%)' }}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Animated text overlay — re-renders on slide change */}
      <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
        <div className="container-wide w-full">
          <div style={{ maxWidth: '720px' }}>
            <AnimatePresence mode="wait">
              <motion.div key={activeIndex} className="flex flex-col gap-3 sm:gap-4 pointer-events-auto">

                {/* Badge */}
                <motion.div custom={0} variants={textVariants} initial="hidden" animate="visible">
                  <span className="tag-dark text-xs">{slide.badge}</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  custom={1}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black leading-none text-white"
                  style={{ fontFamily: 'var(--font-display, var(--font-sans))', letterSpacing: '-0.02em' }}
                >
                  {slide.title}{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #60a5fa 0%, #0ea5e9 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {slide.titleAccent}
                  </span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  custom={2}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-sm sm:text-base lg:text-lg leading-relaxed"
                  style={{ color: 'rgba(255,255,255,0.75)', maxWidth: '560px' }}
                >
                  {slide.subtitle}
                </motion.p>

                {/* Stat pill */}
                {slide.stat && (
                  <motion.div custom={3} variants={textVariants} initial="hidden" animate="visible">
                    <div
                      className="inline-flex items-center gap-3 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl"
                      style={{ background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.35)' }}
                    >
                      <span className="text-xl sm:text-2xl font-black text-white font-mono">{slide.stat.value}</span>
                      <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.6)' }}>
                        {slide.stat.label}
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* CTAs */}
                <motion.div
                  custom={4}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-wrap gap-2 sm:gap-3 pt-1 sm:pt-2"
                >
                  <Link href={slide.cta1.href} className="btn-primary flex items-center gap-1 sm:gap-2 text-sm sm:text-base px-3 py-1.5 sm:px-4 sm:py-2">
                    {slide.cta1.label}
                    <ArrowRight size={16} />
                  </Link>
                  <Link href={slide.cta2.href} className="btn-outline-light flex items-center gap-1 sm:gap-2 text-sm sm:text-base px-3 py-1.5 sm:px-4 sm:py-2">
                    {slide.cta2.label}
                  </Link>
                </motion.div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Custom nav arrows - hidden on mobile */}
      <button
        ref={prevRef}
        className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full transition-all"
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: 'white',
          backdropFilter: 'blur(8px)',
        }}
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        ref={nextRef}
        className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full transition-all"
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: 'white',
          backdropFilter: 'blur(8px)',
        }}
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Slide counter */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-10 lg:right-10 z-20 flex items-center gap-2">
        <span className="text-white font-bold text-xs sm:text-sm tabular-nums">{String(activeIndex + 1).padStart(2, '0')}</span>
        <div className="w-8 sm:w-12 h-px" style={{ background: 'rgba(255,255,255,0.3)' }}>
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${((activeIndex + 1) / heroSlides.length) * 100}%`, background: '#0ea5e9' }}
          />
        </div>
        <span className="text-xs sm:text-sm tabular-nums" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {String(heroSlides.length).padStart(2, '0')}
        </span>
      </div>

      {/* Scroll hint - hidden on mobile */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1.5 animate-bounce">
        <div className="w-px h-8" style={{ background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.4))' }} />
        <span className="text-[10px] font-semibold tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Scroll
        </span>
      </div>

    </section>
  )
}