import { useEffect, useState } from 'react'
import { fetchPublicEvents } from '../services/eventService'
import { fetchPublicVideos } from '../services/videoService'

/**
 * Which optional Insights sections have published content. Menu links to empty sections are
 * hidden and appear on their own once content is added in the admin. Checked once per visit.
 */
export interface InsightsContent {
  events: boolean
  videos: boolean
}

const KEY = 'euproximax:insights-content'
// Until checked: events exist today, videos don't (avoids a link flashing in and out)
const DEFAULTS: InsightsContent = { events: true, videos: false }

let pending: Promise<InsightsContent> | null = null

const check = (): Promise<InsightsContent> => {
  if (!pending) {
    pending = Promise.all([
      fetchPublicEvents({ limit: 1 }).then((r) => (r.data || []).length > 0).catch(() => DEFAULTS.events),
      fetchPublicVideos({ limit: 1 }).then((r) => (r.data || []).length > 0).catch(() => DEFAULTS.videos),
    ]).then(([events, videos]) => {
      const result = { events, videos }
      try {
        sessionStorage.setItem(KEY, JSON.stringify(result))
      } catch {
        /* storage unavailable */
      }
      return result
    })
  }
  return pending
}

const cached = (): InsightsContent | null => {
  try {
    const raw = sessionStorage.getItem(KEY)
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : null
  } catch {
    return null
  }
}

export function useInsightsContent(): InsightsContent {
  const [state, setState] = useState<InsightsContent>(() => cached() || DEFAULTS)
  useEffect(() => {
    if (cached()) return
    let alive = true
    check().then((r) => alive && setState(r))
    return () => {
      alive = false
    }
  }, [])
  return state
}

/** Keeps only the links whose section has content. */
export function visibleInsights<T extends { to: string }>(links: T[], content: InsightsContent): T[] {
  return links.filter((l) => (l.to === '/event-gallery' ? content.events : l.to === '/video-gallery' ? content.videos : true))
}
