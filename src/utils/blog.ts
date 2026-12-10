import type { BlogPost } from '../services/blogService'

export const formatBlogDate = (value?: string, style: 'medium' | 'long' = 'medium') => {
  if (!value) return ''
  try {
    return new Intl.DateTimeFormat('en-IN', { dateStyle: style }).format(new Date(value))
  } catch {
    return ''
  }
}

/** Minutes to read: the stored value, or an estimate at ~200 words a minute. */
export const readMinutes = (post: Pick<BlogPost, 'readTimeMinutes' | 'content'>) => {
  if (post.readTimeMinutes && post.readTimeMinutes > 0) return post.readTimeMinutes
  const words = (post.content || '').trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

/** Article bodies are plain text with blank lines between paragraphs. */
export const articleParagraphs = (content?: string) =>
  (content || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)

export const articleNumber = (n: number) => `No. ${String(n).padStart(2, '0')}`

/** True when the excerpt is just the opening of the article (so showing both would repeat it). */
export const excerptRepeatsContent = (excerpt?: string, content?: string) => {
  const norm = (s?: string) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase()
  const e = norm(excerpt).replace(/(\.\.\.|…)$/, '')
  return e.length > 0 && norm(content).startsWith(e.slice(0, Math.min(e.length, 120)))
}
