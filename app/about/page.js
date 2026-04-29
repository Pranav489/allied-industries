// /app/about/page.js
import { siteSEO } from '@/utils/seoConfig'
import CompanyStory from '@/components/about/CompanyStory'
import Vision from '@/components/about/Vision'
import Infrastructure from '@/components/about/Infrastructure'
import Timeline from '@/components/about/Timeline'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'About Us',
  description:
    'Allied Industries (Nashik) was founded in 2004 by Mr. Sateesh Pol. Learn about our 20-year journey in precision CNC machining, 5-axis manufacturing, and global exports.',
  openGraph: {
    title: 'About Allied Industries (Nashik)',
    description: 'Founded 2004 by Mr. Sateesh Pol. 20 years of precision engineering. Exporting to UK, France, Canada, USA.',
    url: `${siteSEO.baseUrl}/about`,
  },
}

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <div className="bg-gradient-blue" style={{ paddingTop: '5rem' }}>
        <div className="container-wide py-20">
          <span className="section-label" style={{ color: '#60a5fa' }}>About</span>
          <span className="accent-line mt-3" />
          <h1 className="text-4xl md:text-5xl font-black text-white mb-5" style={{ lineHeight: 1.1 }}>
            Allied Industries (Nashik)
          </h1>
          <p className="text-lg max-w-xl" style={{ color: 'rgba(255,255,255,0.65)' }}>
            A precision engineering partnership founded in 2004, built on CNC accuracy and global export credibility.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <Link href="/services" className="btn-primary flex items-center gap-2 text-sm">
              Our Services <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-outline-light text-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <CompanyStory />
      <Vision />
      <Infrastructure />
      <Timeline />
    </>
  )
}
