import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, PenLine, Search, X } from 'lucide-react'
import { fetchBlogs, BlogPost } from '../services/blogService'
import { ApiError } from '../utils/apiClient'
import { usePageMeta } from '../hooks/usePageMeta'
import { Reveal } from '../components/ui/Section'
import ArticleCard from '../components/blog/ArticleCard'
import ArticleCover from '../components/blog/ArticleCover'
import SubmitArticleDialog from '../components/blog/SubmitArticleDialog'
import { articleNumber, formatBlogDate, readMinutes } from '../utils/blog'
import { initials } from '../utils/team'

const EASE = [0.22, 1, 0.36, 1] as const

export default function Blogs() {
  usePageMeta(
    'Articles',
    'Insights on patents, IP protection and innovation strategy from EuProximaX and guest contributors.'
  )

  const [posts, setPosts] = useState<BlogPost[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [search, setSearch] = useState('')
  const [activeSearch, setActiveSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [writing, setWriting] = useState(false)

  // Debounce the search box
  useEffect(() => {
    const t = setTimeout(() => setActiveSearch(search.trim()), 350)
    return () => clearTimeout(t)
  }, [search])

  // First page whenever the search or category changes
  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)
    fetchBlogs({ search: activeSearch || undefined, category: category !== 'all' ? category : undefined, page: 1 })
      .then((res) => {
        if (!alive) return
        const d = res.data
        setPosts(d.items || [])
        setPage(d.page || 1)
        setTotalPages(d.totalPages || 1)
        setTotal(d.total ?? (d.items || []).length)
        if (category === 'all' && !activeSearch) setCategories(Array.from(new Set(d.categories || [])).filter(Boolean))
      })
      .catch((err) => {
        if (!alive) return
        setError((err as ApiError).message || 'Unable to load articles')
        setPosts([])
      })
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [activeSearch, category])

  const loadMore = async () => {
    setLoadingMore(true)
    try {
      const res = await fetchBlogs({ search: activeSearch || undefined, category: category !== 'all' ? category : undefined, page: page + 1 })
      setPosts((p) => [...p, ...(res.data.items || []).filter((n) => !p.some((o) => o._id === n._id))])
      setPage(res.data.page || page + 1)
      setTotalPages(res.data.totalPages || totalPages)
    } catch (err) {
      setError((err as ApiError).message || 'Unable to load more articles')
    } finally {
      setLoadingMore(false)
    }
  }

  const filtering = category !== 'all' || !!activeSearch
  const featured = useMemo(() => (filtering ? null : posts.find((p) => p.isFeatured) || posts[0] || null), [posts, filtering])
  const rest = useMemo(() => posts.filter((p) => p._id !== featured?._id), [posts, featured])
  const numberOf = (p: BlogPost) => articleNumber(total - posts.indexOf(p))

  return (
    <div>
      {/* ------------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative grid items-end gap-10 pb-12 pt-12 md:pb-16 md:pt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow flex items-center gap-3"
            >
              <span aria-hidden className="h-px w-8 bg-accent-500/60" />
              Insights · Articles
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
              className="mt-5 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl"
            >
              Notes on patents <em className="font-normal italic text-accent-600">and innovation.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
              className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
            >
              Insights on IP protection, innovation strategy and success stories from the world of intellectual property, from our
              team and guest contributors.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="rounded-[1.5rem] border border-line bg-white p-6 shadow-soft sm:p-7"
          >
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-registry text-accent-600">
              <PenLine size={13} /> Write for us
            </p>
            <p className="mt-3 font-serif text-xl font-medium leading-snug text-ink">Have a story to share?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              We’re always looking for guest contributors and innovation stories.
            </p>
            <button type="button" onClick={() => setWriting(true)} className="btn-primary mt-5 px-5 py-3 text-sm">
              Submit your article <ArrowRight size={15} />
            </button>
          </motion.div>
        </div>

        {/* Toolbar */}
        <div className="container-custom relative pb-8">
          <div className="flex flex-col gap-4 border-y border-line py-5 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles"
                aria-label="Search articles"
                className="h-11 w-full rounded-full border border-line bg-white pl-11 pr-10 text-[15px] text-ink placeholder:text-ink/40 focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary/10"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted hover:text-ink"
                >
                  <X size={15} />
                </button>
              )}
            </div>
            {categories.length > 0 && (
              <div role="tablist" aria-label="Categories" className="flex flex-wrap gap-2">
                {['all', ...categories].map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={category === c}
                    onClick={() => setCategory(c)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      category === c ? 'bg-primary text-white shadow-soft' : 'border border-line bg-white text-muted hover:text-ink'
                    }`}
                  >
                    {c === 'all' ? 'All articles' : c}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Articles */}
      <section className="bg-paper pb-20 md:pb-28">
        <div className="container-custom">
          {error && (
            <p role="alert" className="mb-8 rounded-xl bg-danger-50 px-4 py-3 text-sm text-danger-700">
              {error}
            </p>
          )}

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading articles">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <div className="aspect-[16/10] animate-pulse bg-paper-deep" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-paper-deep" />
                    <div className="h-5 w-4/5 animate-pulse rounded bg-paper-deep" />
                    <div className="h-4 w-full animate-pulse rounded bg-paper-deep" />
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="rounded-[1.75rem] border border-dashed border-line bg-white/60 px-6 py-16 text-center">
              <p className="font-serif text-2xl text-ink">{filtering ? 'No articles match that search.' : 'No articles yet.'}</p>
              <p className="mt-2 text-muted">
                {filtering ? 'Try different words or another category.' : 'Our first articles are on their way.'}
              </p>
              {filtering && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('')
                    setCategory('all')
                  }}
                  className="btn-secondary mt-6"
                >
                  Show all articles
                </button>
              )}
            </div>
          ) : (
            <>
              {featured && (
                <Reveal>
                  <Link
                    to={`/blogs/${featured.slug}`}
                    className="group grid overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-soft transition hover:shadow-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 lg:grid-cols-[1.05fr_1fr]"
                  >
                    <ArticleCover post={featured} number={numberOf(featured)} size="feature" className="min-h-[260px] lg:min-h-[420px]" />
                    <div className="flex flex-col justify-center p-8 sm:p-12">
                      <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">
                        {featured.isFeatured ? 'Featured' : 'Latest'} · {featured.category}
                      </p>
                      <h2 className="mt-4 font-serif text-3xl font-medium leading-tight text-ink transition-colors group-hover:text-primary sm:text-4xl">
                        {featured.title}
                      </h2>
                      {featured.excerpt && <p className="mt-4 line-clamp-4 text-lg leading-relaxed text-muted">{featured.excerpt}</p>}
                      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
                        <span className="flex items-center gap-2.5 text-ink">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper font-serif text-xs font-medium text-primary ring-1 ring-line">
                            {initials(featured.author?.name || 'EuProximaX')}
                          </span>
                          {featured.author?.name || 'EuProximaX'}
                        </span>
                        <span>{formatBlogDate(featured.publishedAt, 'long')}</span>
                        <span>{readMinutes(featured)} min read</span>
                      </div>
                      <span className="mt-8 inline-flex items-center gap-2 font-medium text-primary">
                        Read the article <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )}

              {rest.length > 0 && (
                <>
                  <h2 className="mt-14 flex items-center gap-4 font-mono text-[11px] uppercase tracking-registry text-muted">
                    {filtering ? `${total} ${total === 1 ? 'result' : 'results'}` : 'More articles'}
                    <span aria-hidden className="h-px flex-1 bg-line" />
                  </h2>
                  <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((p, i) => (
                      <li key={p._id}>
                        <Reveal delay={(i % 3) * 0.05} className="h-full">
                          <ArticleCard post={p} number={numberOf(p)} />
                        </Reveal>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {page < totalPages && (
                <div className="mt-12 text-center">
                  <button type="button" onClick={loadMore} disabled={loadingMore} className="btn-secondary px-8 py-3.5">
                    {loadingMore ? 'Loading…' : 'Load more articles'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ Write for us */}
      <section className="relative overflow-hidden gradient-primary py-20 text-white md:py-24">
        <div aria-hidden className="bg-grid-light absolute inset-0" />
        <div className="container-custom relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow !text-accent-300">Guest contributors</p>
            <h2 className="mt-4 text-4xl font-medium leading-tight text-white sm:text-5xl">
              Have an innovation story <em className="font-normal italic text-accent-300">to share?</em>
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">
              We welcome articles from researchers, founders and engineers on protecting and commercialising ideas. Send a short
              summary and our editorial team will get back to you within 2 business days.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:justify-self-end">
            <button type="button" onClick={() => setWriting(true)} className="btn-accent px-8 py-4 text-[15px]">
              Submit your article <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>{writing && <SubmitArticleDialog onClose={() => setWriting(false)} />}</AnimatePresence>
    </div>
  )
}
