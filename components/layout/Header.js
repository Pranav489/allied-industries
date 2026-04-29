'use client'
// /components/layout/Header.js
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '@/lib/data'
import Logo from './Logo'
import { Menu, X, Phone } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? '#ffffff' : 'transparent',
        borderBottom: scrolled ? '1px solid #bfdbfe' : 'none',
        boxShadow: scrolled ? '0 2px 24px rgba(29,78,216,0.08)' : 'none',
      }}
    >
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">

          <Logo scrolled={scrolled} />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="nav-link text-sm font-medium transition-colors duration-200"
                  style={{
                    color: active
                      ? '#0ea5e9'
                      : scrolled ? '#334155' : 'rgba(255,255,255,0.85)',
                    borderBottom: active ? '2px solid #0ea5e9' : '2px solid transparent',
                    paddingBottom: '3px',
                  }}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+918047851805"
              className="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
              style={{ color: scrolled ? '#1d4ed8' : 'rgba(255,255,255,0.75)', textDecoration: 'none' }}
            >
              <Phone size={14} />
              <span className="hidden lg:inline">+91 80478 51805</span>
            </a>
            <Link href="/contact" className="btn-primary text-sm py-2 px-5">
              Get a Quote
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            style={{
              color: scrolled ? '#1e3a8a' : '#ffffff',
              background: scrolled ? '#f0f9ff' : 'rgba(255,255,255,0.1)',
            }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden"
            style={{ backgroundColor: '#0a1628', borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            <nav className="container-wide py-5 flex flex-col gap-1">
              {navLinks.map((link) => {
                const active = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block py-3 text-sm font-medium"
                    style={{
                      color: active ? '#0ea5e9' : 'rgba(255,255,255,0.8)',
                      borderBottom: '1px solid rgba(255,255,255,0.07)',
                      textDecoration: 'none',
                    }}
                  >
                    {link.label}
                  </Link>
                )
              })}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href="tel:+918047851805"
                  className="flex items-center gap-2 text-sm"
                  style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none' }}
                >
                  <Phone size={14} />
                  +91 80478 51805
                </a>
                <Link href="/contact" className="btn-primary text-sm justify-center">
                  Get a Quote
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
