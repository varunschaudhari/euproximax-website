import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { BlogPost } from '../../services/blogService'
import { formatBlogDate, readMinutes } from '../../utils/blog'
import { initials } from '../../utils/team'
import ArticleCover from './ArticleCover'

export default function ArticleCard({ post, number }: { post: BlogPost; number?: string }) {
  return (
    <Link
      to={`/blogs/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
    >
      <ArticleCover post={post} number={number} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[10.5px] uppercase tracking-registry text-accent-600">
          {post.category}
          <span className="mx-2 text-line">·</span>
          <span className="text-muted">{formatBlogDate(post.publishedAt)}</span>
        </p>
        <h3 className="mt-3 line-clamp-2 font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-primary">
          {post.title}
        </h3>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>}
        <div aria-hidden className="min-h-[1.5rem] flex-1" />
        <div className="flex items-center justify-between gap-3 border-t border-line pt-4 text-sm">
          <span className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper font-serif text-xs font-medium text-primary ring-1 ring-line">
              {initials(post.author?.name || 'EuProximaX')}
            </span>
            <span className="truncate text-ink">{post.author?.name || 'EuProximaX'}</span>
          </span>
          <span className="flex shrink-0 items-center gap-1.5 text-muted">
            {readMinutes(post)} min read
            <ArrowUpRight size={15} className="transition group-hover:text-primary" />
          </span>
        </div>
      </div>
    </Link>
  )
}
