// /app/blog/[slug]/page.js
import { notFound } from 'next/navigation'
import { blogPosts } from '@/lib/data'
import { siteSEO } from '@/utils/seoConfig'
import BlogPost from '@/components/blog/BlogPost'

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${siteSEO.baseUrl}/blog/${post.slug}`,
    },
  }
}

export default function BlogPostPage({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return <BlogPost post={post} related={related} />
}
