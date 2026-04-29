// /components/blog/BlogList.js
import Link from 'next/link'
import { blogPosts } from '@/lib/data'
import { RiArrowRightLine, RiTimeLine, RiCalendarLine } from 'react-icons/ri'

export default function BlogList() {
  const [featured, ...rest] = blogPosts

  return (
    <section className="py-24" style={{ backgroundColor: '#ffffff' }}>
      <div className="container-wide">

        {/* Featured post */}
        <Link
          href={`/blog/${featured.slug}`}
          className="group block mb-16"
          style={{ textDecoration: 'none' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0" style={{ border: '1px solid rgba(144,151,181,0.2)' }}>
            {/* Image placeholder — REPLACE WITH ACTUAL BLOG IMAGE */}
            <div style={{ height: '360px', backgroundColor: '#393190', position: 'relative', overflow: 'hidden' }}>
              <div className="img-placeholder h-full">
                {/* REPLACE WITH ACTUAL IMAGE: {featured.title} */}
              </div>
              <div
                className="absolute top-4 left-4 px-3 py-1"
                style={{ backgroundColor: '#fb5440' }}
              >
                <span className="text-xs font-bold uppercase tracking-widest text-white">Featured</span>
              </div>
            </div>

            <div className="p-10 flex flex-col justify-center" style={{ borderLeft: '1px solid rgba(144,151,181,0.2)' }}>
              <span className="tag-accent mb-4 inline-block">{featured.category}</span>
              <h2 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-[#fb5440] transition-colors" style={{ color: '#393190' }}>
                {featured.title}
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: '#9097b5' }}>{featured.excerpt}</p>
              <div className="flex items-center gap-6 text-xs mb-8" style={{ color: '#9097b5' }}>
                <span className="flex items-center gap-1.5"><RiCalendarLine size={13} /> {featured.date}</span>
                <span className="flex items-center gap-1.5"><RiTimeLine size={13} /> {featured.readTime}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#fb5440' }}>
                Read Article <RiArrowRightLine size={16} />
              </div>
            </div>
          </div>
        </Link>

        {/* Rest of posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {rest.map((post, i) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
              style={{
                textDecoration: 'none',
                borderBottom: '1px solid rgba(144,151,181,0.2)',
                borderRight: i % 2 === 0 ? '1px solid rgba(144,151,181,0.2)' : 'none',
              }}
            >
              {/* Image placeholder — REPLACE WITH ACTUAL BLOG THUMBNAIL */}
              <div style={{ height: '220px', backgroundColor: '#36108a', position: 'relative', overflow: 'hidden' }}>
                <div className="img-placeholder h-full">
                  {/* REPLACE WITH ACTUAL IMAGE: {post.title} */}
                </div>
              </div>
              <div className="p-8">
                <span className="tag-accent mb-4 inline-block">{post.category}</span>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#fb5440] transition-colors" style={{ color: '#393190' }}>
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#9097b5' }}>{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs" style={{ color: '#9097b5' }}>
                  <span className="flex items-center gap-1.5"><RiCalendarLine size={13} /> {post.date}</span>
                  <span className="flex items-center gap-2 font-semibold" style={{ color: '#fb5440' }}>
                    Read <RiArrowRightLine size={14} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
