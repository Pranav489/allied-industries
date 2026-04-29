// /components/layout/Logo.js
import Image from 'next/image'
import Link from 'next/link'
import { company } from '@/lib/data'

export default function Logo({ scrolled = false }) {
  return (
    <Link href="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
      <div
        className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0"
        style={{ background: scrolled ? '#f0f9ff' : 'rgba(255,255,255,0.15)', padding: '2px' }}
      >
        <Image
          src={company.logo}
          alt="Allied Industries Logo"
          fill
          sizes="40px"
          className="object-contain rounded-md"
          priority
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className="text-[15px] font-bold tracking-tight transition-colors duration-300"
          style={{ color: scrolled ? '#1e3a8a' : '#ffffff' }}
        >
          Allied Industries
        </span>
        <span
          className="text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors duration-300"
          style={{ color: scrolled ? '#0ea5e9' : 'rgba(255,255,255,0.65)' }}
        >
          Nashik · Est. {company.founded}
        </span>
      </div>
    </Link>
  )
}
