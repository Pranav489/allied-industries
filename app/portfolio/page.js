// /app/portfolio/page.js
import { siteSEO } from '@/utils/seoConfig'
import PortfolioGrid from '@/components/portfolio/PortfolioGrid'

export const metadata = {
  title: 'Portfolio',
  description:
    'Precision components portfolio — tyre molds, stainless steel shafts, flange shafts, aluminum machined parts, CNC turned batches, and industrial couplings from Allied Industries Nashik.',
  openGraph: {
    title: 'Product Portfolio — Allied Industries Nashik',
    description: 'Tyre molds, precision shafts, CNC turned components, aluminum parts and more.',
    url: `${siteSEO.baseUrl}/portfolio`,
  },
}

export default function PortfolioPage() {
  return (
    <>
      {/* Page hero */}
      <div className="bg-gradient-blue" style={{ paddingTop: '5rem' }}>
        <div className="container-wide py-20">
          <span className="section-label" style={{ color: '#60a5fa' }}>Portfolio</span>
          <span className="accent-line mt-3" />
          <h1 className="text-4xl md:text-5xl font-black text-white mb-5" style={{ lineHeight: 1.1 }}>
            What We Manufacture
          </h1>
          <p className="text-lg max-w-xl" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Tyre molds, precision shafts, CNC turned batches, aluminum components, couplings and flanges — all manufactured to engineering-grade accuracy with CMM verification.
          </p>
        </div>
      </div>

      <PortfolioGrid />
    </>
  )
}
