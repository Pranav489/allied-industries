// /components/blog/BlogPost.js
import Link from 'next/link'
import { RiArrowLeftLine, RiCalendarLine, RiTimeLine, RiArrowRightLine } from 'react-icons/ri'

export default function BlogPost({ post, related = [] }) {
  const paragraphs = post.content.split('\n\n')

  return (
    <article>
      {/* Hero */}
      <div style={{ backgroundColor: '#393190', paddingTop: '5rem' }}>
        <div className="container-wide py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm mb-8"
            style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none' }}
          >
            <RiArrowLeftLine size={16} /> Back to Blog
          </Link>

          <div className="max-w-3xl">
            <span className="tag-accent mb-5 inline-block">{post.category}</span>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white"
              style={{ lineHeight: 1.15 }}
            >
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>
              <span className="flex items-center gap-2"><RiCalendarLine size={15} /> {post.date}</span>
              <span className="flex items-center gap-2"><RiTimeLine size={15} /> {post.readTime}</span>
              <span>{post.author}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="py-16" style={{ backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div className="max-w-3xl">
            {/* Excerpt */}
            <p
              className="text-lg leading-relaxed mb-10 pb-10"
              style={{
                color: '#5469a6',
                borderBottom: '1px solid rgba(144,151,181,0.2)',
                fontWeight: 500,
              }}
            >
              {post.excerpt}
            </p>

            {/* Body */}
            <div className="prose-content">
              {paragraphs.map((para, i) => {
                if (para.startsWith('## ')) {
                  return (
                    <h2
                      key={i}
                      className="text-2xl font-bold mt-10 mb-4"
                      style={{ color: '#393190' }}
                    >
                      {para.replace('## ', '')}
                    </h2>
                  )
                }
                if (para.startsWith('**') && para.endsWith('**')) {
                  return (
                    <h4
                      key={i}
                      className="text-base font-bold mt-6 mb-2"
                      style={{ color: '#393190' }}
                    >
                      {para.replace(/\*\*/g, '')}
                    </h4>
                  )
                }
                if (/^\d+\./.test(para.split('\n')[0])) {
                  const lines = para.split('\n').filter(Boolean)
                  return (
                    <ol key={i} className="pl-5 flex flex-col gap-2 my-4" style={{ listStyleType: 'decimal' }}>
                      {lines.map((line, j) => (
                        <li key={j} className="text-base leading-relaxed" style={{ color: '#9097b5' }}>
                          {line.replace(/^\d+\.\s/, '')}
                        </li>
                      ))}
                    </ol>
                  )
                }
                if (para.includes('**')) {
                  const parts = para.split(/\*\*(.+?)\*\*/g)
                  return (
                    <p key={i} className="text-base leading-relaxed my-4" style={{ color: '#9097b5' }}>
                      {parts.map((part, j) =>
                        j % 2 === 1
                          ? <strong key={j} style={{ color: '#393190', fontWeight: 600 }}>{part}</strong>
                          : part
                      )}
                    </p>
                  )
                }
                return (
                  <p key={i} className="text-base leading-relaxed my-4" style={{ color: '#9097b5' }}>
                    {para}
                  </p>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <div className="py-16" style={{ backgroundColor: '#f8f8fb', borderTop: '1px solid rgba(144,151,181,0.2)' }}>
          <div className="container-wide">
            <h3 className="text-xl font-bold mb-8" style={{ color: '#393190' }}>More Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {related.map((r, i) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group block p-8"
                  style={{
                    textDecoration: 'none',
                    borderBottom: '1px solid rgba(144,151,181,0.2)',
                    borderRight: i % 2 === 0 ? '1px solid rgba(144,151,181,0.2)' : 'none',
                  }}
                >
                  <span className="tag-accent mb-3 inline-block">{r.category}</span>
                  <h4 className="text-base font-bold mb-2 group-hover:text-[#fb5440] transition-colors" style={{ color: '#393190' }}>
                    {r.title}
                  </h4>
                  <div className="flex items-center gap-2 text-xs font-semibold mt-4" style={{ color: '#fb5440' }}>
                    Read <RiArrowRightLine size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <div style={{ backgroundColor: '#393190' }}>
        <div className="container-wide py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Need Precision Components?</h3>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>Send your drawing — we'll quote within 24 hours.</p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Get a Quote <RiArrowRightLine size={16} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
