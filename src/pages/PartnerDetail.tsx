import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { fetchPartnerBySlug, Partner } from '../services/partnerService'
import { ApiError } from '../utils/apiClient'
import { usePageMeta } from '../hooks/usePageMeta'
import { cleanRole, initials, isAssociate, isFounder, paragraphs, partnerImage } from '../utils/team'

const EASE = [0.22, 1, 0.36, 1] as const

export default function PartnerDetail() {
  const { slug } = useParams<{ slug: string }>()
  const [partner, setPartner] = useState<Partner | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageFailed, setImageFailed] = useState(false)

  usePageMeta(partner ? partner.name : 'Our team', partner ? `${partner.name}, ${cleanRole(partner.role)} at EuProximaX.` : undefined)

  useEffect(() => {
    let alive = true
    if (!slug) {
      setError('This profile could not be found.')
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    fetchPartnerBySlug(slug)
      .then((res) => {
        if (!alive) return
        setPartner(res.data)
        setImageFailed(false)
      })
      .catch((err) => {
        if (!alive) return
        setError((err as ApiError).message || 'This profile could not be found.')
        setPartner(null)
      })
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [slug])

  const back = (
    <Link to="/about#team" className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary">
      <ArrowLeft size={16} /> Back to the team
    </Link>
  )

  if (loading) {
    return (
      <section className="bg-paper py-16 md:py-24">
        <div className="container-custom">
          {back}
          <div className="mt-10 grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="aspect-[4/5] animate-pulse rounded-[1.75rem] bg-paper-deep" />
            <div className="space-y-4 pt-6">
              <div className="h-4 w-32 animate-pulse rounded bg-paper-deep" />
              <div className="h-12 w-2/3 animate-pulse rounded bg-paper-deep" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-paper-deep" />
              <div className="h-32 w-full animate-pulse rounded bg-paper-deep" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error || !partner) {
    return (
      <section className="bg-paper py-24 md:py-32">
        <div className="container-custom text-center">
          <p className="font-serif text-3xl text-ink">Profile not found</p>
          <p className="mt-3 text-muted">{error || 'This profile could not be found.'}</p>
          <div className="mt-8">{back}</div>
        </div>
      </section>
    )
  }

  const src = partnerImage(partner)
  const bio = paragraphs(partner.bio)
  const group = isFounder(partner) ? 'Founder' : isAssociate(partner) ? 'Associates & advisors' : 'Core team'

  return (
    <div>
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative pb-20 pt-10 md:pb-28 md:pt-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-registry text-muted">
            <Link to="/about" className="hover:text-primary">
              About
            </Link>
            <span aria-hidden>/</span>
            <Link to="/about#team" className="hover:text-primary">
              Team
            </Link>
            <span aria-hidden>/</span>
            <span className="text-ink">{partner.name}</span>
          </nav>

          <div className="mt-10 grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            {/* Portrait + contact */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="lg:sticky lg:top-32 lg:self-start"
            >
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-accent-500/30" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper-deep shadow-paper ring-1 ring-line">
                  {src && !imageFailed ? (
                    <img src={src} alt={partner.name} onError={() => setImageFailed(true)} className="h-full w-full object-cover object-top" />
                  ) : (
                    <div className="gradient-primary flex h-full w-full items-center justify-center">
                      <div aria-hidden className="bg-grid-light absolute inset-0" />
                      <span className="relative font-serif text-7xl font-medium text-accent-300">{initials(partner.name)}</span>
                    </div>
                  )}
                </div>
              </div>

              <ul className="mx-auto mt-10 max-w-sm space-y-4 text-sm lg:max-w-none">
                <li className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-accent-600" />
                  <span className="text-ink">{partner.location}</span>
                </li>
                {partner.email && (
                  <li className="flex items-center gap-3">
                    <Mail size={16} className="shrink-0 text-accent-600" />
                    <a href={`mailto:${partner.email}`} className="text-primary underline-offset-2 hover:underline">
                      {partner.email}
                    </a>
                  </li>
                )}
                {partner.phone && (
                  <li className="flex items-center gap-3">
                    <Phone size={16} className="shrink-0 text-accent-600" />
                    <a href={`tel:${partner.phone.replace(/\s+/g, '')}`} className="text-primary underline-offset-2 hover:underline">
                      {partner.phone}
                    </a>
                  </li>
                )}
              </ul>
            </motion.aside>

            {/* Profile */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            >
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden className="h-px w-8 bg-accent-500/60" />
                {group}
              </p>
              <h1 className="mt-5 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-6xl">{partner.name}</h1>
              <p className="mt-4 text-xl leading-snug text-accent-700">{cleanRole(partner.role)}</p>

              {bio.length > 0 && (
                <div className="mt-10 space-y-5 border-t border-line pt-10 text-lg leading-relaxed text-ink/80">
                  {bio.map((para, i) => (
                    <p key={i} className={i === 0 ? 'text-xl leading-relaxed text-ink' : ''}>
                      {para}
                    </p>
                  ))}
                </div>
              )}

              {partner.expertise && partner.expertise.length > 0 && (
                <div className="mt-12">
                  <h2 className="font-mono text-[11px] uppercase tracking-registry text-muted">Areas of expertise</h2>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {partner.expertise.map((area) => (
                      <li key={area} className="rounded-full border border-line bg-white px-4 py-2 text-sm text-ink">
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-14 flex flex-col gap-3 border-t border-line pt-10 sm:flex-row">
                <Link to="/consultation" className="btn-primary px-7 py-4">
                  Book a consultation <ArrowRight size={16} />
                </Link>
                <Link to="/about#team" className="btn-secondary px-7 py-4">
                  Meet the rest of the team
                </Link>
              </div>
            </motion.article>
          </div>
        </div>
      </section>
    </div>
  )
}
