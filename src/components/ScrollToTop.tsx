import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scrolls to the top on page change, or to the #section when the link has a hash. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    // Wait a frame so the target page has rendered.
    const id = window.setTimeout(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else window.scrollTo(0, 0)
    }, 60)
    return () => window.clearTimeout(id)
  }, [pathname, hash])

  return null
}
