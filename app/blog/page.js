// /app/blog/page.js
import { siteSEO } from '@/utils/seoConfig'
import BlogList from '@/components/blog/BlogList'
import SectionHeader from '@/components/ui/SectionHeader'

export const metadata = {
  title: 'Blog',
  description:
    'Precision engineering insights — CNC machining tolerances, EDM tyre mold manufacturing, global export quality, and more from Allied Industries Nashik.',
  openGraph: {
    title: 'Blog — Allied Industries Nashik',
    description: 'Precision engineering insights from the Allied Industries team.',
    url: `${siteSEO.baseUrl}/blog`,
  },
}

export default function BlogPage() {
  return (
    <>
      {/* Page hero */}
      <div style={{ backgroundColor: '#393190', paddingTop: '5rem' }}>
        <div className="container-wide py-20">
          <span className="section-label mb-3 block">Blog</span>
          <span className="accent-line" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-5" style={{ lineHeight: 1.1 }}>
            Precision Engineering Insights
          </h1>
          <p className="text-lg max-w-xl" style={{ color: 'rgba(255,255,255,0.65)' }}>
            Technical articles on CNC machining, EDM processes, tyre mold manufacturing, and global industrial exports from the Allied Industries team.
          </p>
        </div>
      </div>

      <BlogList />
    </>
  )
}
