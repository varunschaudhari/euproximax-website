import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BlogPost, fetchBlogs } from '../../services/blogService'
import { handleImageError } from '../../utils/imageErrorHandler'
import { Reveal, SectionHeading } from '../ui/Section'

const dateFmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

/** Latest three published blog posts. Hidden while loading, on error, or when there are none. */
export default function LatestInsights({ index = '07' }: { index?: string }) {
  const [posts, setPosts] = useState<BlogPost[]>([])

  useEffect(() => {
    let alive = true
    fetchBlogs({ page: 1 })
      .then((res) => alive && setPosts((res.data?.items || []).slice(0, 3)))
      .catch(() => alive && setPosts([]))
    return () => {
      alive = false
    }
  }, [])

  if (posts.length === 0) return null

  return (
    <section className="section-padding bg-paper">
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index={index} eyebrow="Insights" title="Notes on patents and innovation." />
          <Reveal>
            <Link to="/blogs" className="group inline-flex items-center gap-2 text-sm font-semibold text-primary">
              All articles <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post._id} delay={i * 0.08}>
              <Link to={`/blogs/${post.slug}`} className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-paper-deep">
                  <img
                    src={post.coverImage || '/JPEG_Dark_BG.jpg'}
                    alt={post.heroImageAlt || ''}
                    loading="lazy"
                    onError={handleImageError}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <span className="text-accent-600">{post.category}</span>
                  {post.publishedAt && (
                    <>
                      <span aria-hidden>·</span>
                      <span>{dateFmt.format(new Date(post.publishedAt))}</span>
                    </>
                  )}
                </div>
                <h3 className="mt-3 flex items-start justify-between gap-4 text-2xl font-medium leading-snug text-ink">
                  <span className="transition-colors group-hover:text-primary-600">{post.title}</span>
                  <ArrowUpRight size={20} className="mt-1 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-500" />
                </h3>
                {post.excerpt && <p className="mt-2 line-clamp-2 leading-relaxed text-muted">{post.excerpt}</p>}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
