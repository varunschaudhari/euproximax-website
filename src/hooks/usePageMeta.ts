import { useEffect } from 'react'

const DEFAULT_TITLE = 'EuProximaX — Patent Filing & IP Protection'

/** Sets the document title (and optionally the meta description) while a page is mounted. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title.includes('EuProximaX') ? title : `${title} | EuProximaX`

    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previous = meta?.content
    if (description) {
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }

    return () => {
      document.title = DEFAULT_TITLE
      if (description && meta && previous !== undefined) meta.content = previous
    }
  }, [title, description])
}
