import { useState } from 'react'
import type { BlogPost } from '../../services/blogService'

/**
 * An article's cover image, or — when there is none (or it fails to load) — a typographic
 * cover in the site's registry style, so posts never show a placeholder logo.
 */
export default function ArticleCover({
  post,
  number,
  className = '',
  size = 'card',
}: {
  post: Pick<BlogPost, 'coverImage' | 'heroImageAlt' | 'title' | 'category'>
  number?: string
  className?: string
  size?: 'card' | 'feature'
}) {
  const [failed, setFailed] = useState(false)

  if (post.coverImage && !failed) {
    return (
      <div className={`overflow-hidden bg-paper-deep ${className}`}>
        <img
          src={post.coverImage}
          alt={post.heroImageAlt || post.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
        />
      </div>
    )
  }

  // The title is always printed next to the cover, so the cover carries the article number
  // (or the title's first letter) instead of repeating it.
  const glyph = number?.match(/\d+/)?.[0] || post.title.trim().charAt(0).toUpperCase()
  const pad = size === 'feature' ? 'p-8' : 'p-5'

  return (
    <div aria-hidden className={`relative flex flex-col justify-between overflow-hidden gradient-primary text-white ${className}`}>
      <div className="bg-grid-light absolute inset-0" />
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-500/15 blur-3xl" />
      <div className={`relative flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-registry ${pad}`}>
        <span className="truncate text-accent-300">{post.category}</span>
        <span className="hidden shrink-0 text-white/45 sm:inline">EuProximaX insights</span>
      </div>
      <div className={`relative flex items-end justify-between ${pad}`}>
        <span
          className={`tnum font-serif font-medium leading-[0.8] text-white/90 ${
            size === 'feature' ? 'text-[7rem] sm:text-[9rem]' : 'text-[4.5rem]'
          }`}
        >
          {glyph}
        </span>
        {number && <span className="mb-2 font-mono text-[10.5px] uppercase tracking-registry text-accent-300/80">{number}</span>}
      </div>
    </div>
  )
}
