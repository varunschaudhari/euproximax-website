import type { Partner } from '../services/partnerService'

/** Partner photos are stored as site-relative paths (e.g. /shubham.jpg) or absolute URLs. */
export function partnerImage(p: Pick<Partner, 'image'>): string | null {
  if (!p.image) return null
  return p.image.startsWith('http') ? p.image : `${import.meta.env.VITE_API_URL || ''}${p.image}`
}

/**
 * Roles are entered in the CRM with the company name and associate status appended
 * ("Project Manager – EuProximaX Innovation Services", "Industrial Professional – External Associate").
 * On the site the grouping already says that, so show the role itself.
 */
export function cleanRole(role: string): string {
  return role
    .replace(/[\s,–—-]*EuProximaX Innovation Services/gi, '')
    .replace(/[\s,–—-]*External (Associate|Collaboration)/gi, '')
    .replace(/[\s,–—-]+$/g, '')
    .trim()
}

export const isFounder = (p: Partner) => /founder/i.test(p.role)

/** External associates, advisors and academic collaborators, as opposed to the core team. */
export const isAssociate = (p: Partner) => /external|collaboration/i.test(p.role)

/** Leadership first within a group; otherwise keep the order set in the CRM. */
function seniority(p: Partner): number {
  const r = p.role.toLowerCase()
  if (r.includes('founder')) return 0
  if (r.includes('director')) return 1
  if (/\b(lead|head)\b/.test(r)) return 2
  if (r.includes('manager')) return 3
  return 4
}

export function sortTeam(list: Partner[]): Partner[] {
  return [...list].sort((a, b) => seniority(a) - seniority(b) || (a.order ?? 99) - (b.order ?? 99))
}

/** "USA & INDIA" → ["USA", "India"]; unique, in a stable display order. */
export function countriesOf(list: Partner[]): string[] {
  const seen = new Map<string, string>()
  for (const p of list) {
    for (const raw of (p.location || '').split(/&|,|\/|\band\b/i)) {
      const c = raw.trim()
      if (!c) continue
      const key = c.toLowerCase()
      const label = c.length <= 3 ? c.toUpperCase() : c.charAt(0).toUpperCase() + c.slice(1).toLowerCase()
      if (!seen.has(key)) seen.set(key, label)
    }
  }
  const order = ['india', 'usa', 'uk']
  return [...seen.entries()]
    .sort(([a], [b]) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99))
    .map(([, label]) => label)
}

export function initials(name: string): string {
  return name
    .replace(/^(dr|mr|mrs|ms)\.?\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')
}

/** The first `n` sentences of a paragraph, without splitting on titles like "Dr." */
export function firstSentences(text: string, n: number): string {
  const sentences: string[] = []
  let buf = ''
  for (const part of text.split('. ')) {
    buf = buf ? `${buf}. ${part}` : part
    if (!/\b(Dr|Mr|Mrs|Ms|St|Prof)$/.test(buf)) {
      sentences.push(buf)
      buf = ''
    }
  }
  if (buf) sentences.push(buf)
  const out = sentences.slice(0, n).join('. ')
  return /[.!?]$/.test(out) ? out : `${out}.`
}

export function paragraphs(text?: string | null): string[] {
  return (text || '')
    .split(/\n\s*\n/)
    .map((s) => s.trim())
    .filter(Boolean)
}
