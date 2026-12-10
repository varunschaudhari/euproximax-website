import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, Link2, Linkedin, MessageCircle } from 'lucide-react'
import { fetchBlogBySlug, fetchBlogs, BlogPost } from '../services/blogService'
import { ApiError } from '../utils/apiClient'
import { usePageMeta } from '../hooks/usePageMeta'
import { Reveal } from '../components/ui/Section'
import ArticleCard from '../components/blog/ArticleCard'
import CtaBand from '../components/sections/CtaBand'
import { articleParagraphs, excerptRepeatsContent, formatBlogDate, readMinutes } from '../utils/blog'
import { initials } from '../utils/team'

const EASE = [0.22, 1, 0.36, 1] as const

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [blog, setBlog] = useState<BlogPost | null>(null)
  const [more, setMore] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  usePageMeta(blog ? blog.seoTitle || blog.title : 'Article', blog ? blog.seoDescription || blog.excerpt : undefined)

  useEffect(() => {
    let alive = true
    if (!slug) {
      setError('Article not found')
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    fetchBlogBySlug(slug)
      .then((res) => alive && setBlog(res.data))
      .catch((err) => alive && setError((err as ApiError).message || 'Unable to load article'))
      .finally(() => alive && setLoading(false))
    // Other articles for "More articles" (best effort)
    fetchBlogs({})
      .then((res) => alive && setMore((res.data.items || []).filter((p) => p.slug !== slug && p._id !== slug).slice(0, 3)))
      .catch(() => undefined)
    window.scrollTo({ top: 0 })
    return () => {
      alive = false
    }
  }, [slug])

  const paragraphs = useMemo(() => articleParagraphs(blog?.content), [blog?.content])
  const pageUrl = typeof window !== 'undefined' ? window.location.href : ''

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: the address bar still works */
    }
  }

  if (loading) {
    return (
      <section className="bg-paper py-16 md:py-24">
        <div className="container-custom max-w-3xl space-y-5">
          <div className="h-3 w-40 animate-pulse rounded bg-paper-deep" />
          <div className="h-12 w-full animate-pulse rounded bg-paper-deep" />
          <div className="h-12 w-2/3 animate-pulse rounded bg-paper-deep" />
          <div className="h-5 w-1/2 animate-pulse rounded bg-paper-deep" />
          <div className="mt-10 h-64 animate-pulse rounded-2xl bg-paper-deep" />
        </div>
      </section>
    )
  }

  if (error || !blog) {
    return (
      <section className="bg-paper py-24 md:py-32">
        <div className="container-custom max-w-xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Article not found</p>
          <h1 className="mt-4 text-4xl font-medium text-ink">We couldn’t find that article.</h1>
          <p className="mt-4 text-muted">It may have been moved or unpublished.</p>
          <Link to="/blogs" className="btn-primary mt-8">
            <ArrowLeft size={16} /> All articles
          </Link>
        </div>
      </section>
    )
  }

  const author = blog.author?.name || 'EuProximaX'
  const share = [
    { label: 'Share on LinkedIn', icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}` },
    { label: 'Share on WhatsApp', icon: MessageCircle, href: `https://wa.me/?text=${encodeURIComponent(`${blog.title} ${pageUrl}`)}` },
  ]

  return (
    <div>
      {/* ------------------------------------------------------------------ Header */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative max-w-4xl pb-12 pt-10 md:pb-16 md:pt-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-registry text-muted">
            <Link to="/blogs" className="inline-flex items-center gap-1.5 hover:text-primary">
              <ArrowLeft size={13} /> Articles
            </Link>
            <span aria-hidden>/</span>
            <span className="text-accent-600">{blog.category}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mt-8 text-[2.3rem] font-medium leading-[1.08] tracking-[-0.015em] text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {blog.title}
          </motion.h1>
          {blog.excerpt && !excerptRepeatsContent(blog.excerpt, blog.content) && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl"
            >
              {blog.excerpt}
            </motion.p>
          )}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.16 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 text-sm text-muted"
          >
            <span className="flex items-center gap-3 text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-serif text-sm font-medium text-primary ring-1 ring-line">
                {initials(author)}
              </span>
              <span>
                <span className="block font-medium">{author}</span>
                {blog.author?.title && <span className="block text-xs text-muted">{blog.author.title}</span>}
              </span>
            </span>
            <span>{formatBlogDate(blog.publishedAt, 'long')}</span>
            <span>{readMinutes(blog)} min read</span>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Body */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-custom max-w-4xl">
          {blog.coverImage && (
            <Reveal className="mb-12 overflow-hidden rounded-[1.5rem] border border-line">
              <img src={blog.coverImage} alt={blog.heroImageAlt || blog.title} className="max-h-[480px] w-full object-cover" />
            </Reveal>
          )}

          <div className="grid gap-12 lg:grid-cols-[1fr_auto]">
            <article className="max-w-[68ch]">
              {paragraphs.length ? (
                paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'mb-7 text-xl leading-relaxed text-ink first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-medium first-letter:leading-[0.8] first-letter:text-accent-600'
                        : 'mb-6 text-lg leading-[1.8] text-ink/80'
                    }
                  >
                    {p}
                  </p>
                ))
              ) : (
                <p className="text-lg leading-[1.8] text-ink/80">{blog.content}</p>
              )}

              {blog.tags && blog.tags.length > 0 && (
                <ul className="mt-10 flex flex-wrap gap-2 border-t border-line pt-6">
                  {blog.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-muted">
                      #{t}
                    </li>
                  ))}
                </ul>
              )}
            </article>

            {/* Share */}
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <p className="font-mono text-[11px] uppercase tracking-registry text-muted">Share</p>
              <div className="mt-3 flex gap-2 lg:flex-col">
                {share.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-primary/30 hover:text-primary"
                  >
                    <s.icon size={17} />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={copyLink}
                  aria-label="Copy link"
                  title={copied ? 'Copied' : 'Copy link'}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-primary/30 hover:text-primary"
                >
                  {copied ? <Check size={17} className="text-success-600" /> : <Link2 size={17} />}
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ More */}
      {more.length > 0 && (
        <section className="bg-paper py-16 md:py-20">
          <div className="container-custom">
            <h2 className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-registry text-muted">
              More articles <span aria-hidden className="h-px flex-1 bg-line" />
              <Link to="/blogs" className="text-primary hover:underline">
                See all
              </Link>
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p._id}>
                  <ArticleCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title={
          <>
            Questions about <em className="font-normal italic text-accent-600">your idea?</em>
          </>
        }
        lead="Share your challenge and we’ll help you chart the right path. Our team responds within 24 hours."
      />
    </div>
  )
}
