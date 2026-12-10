import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react'
import { ENGINEERING_PAGES } from '../../content/engineering'
import { ENGINEERING_SERVICES } from '../../content/services'
import { usePageMeta } from '../../hooks/usePageMeta'
import { Eyebrow, Reveal, SectionHeading } from '../ui/Section'
import CtaBand from './CtaBand'

const EASE = [0.22, 1, 0.36, 1] as const

/** Contact-form subject keys (see pages/Contact.tsx). */
const CONTACT_SUBJECT: Record<string, string> = {
  'industrial-design': 'design',
  prototyping: 'prototyping',
  electronic: 'electronic',
  mechanical: 'mechanical',
  packaging: 'packaging',
  manufacturing: 'manufacturing',
}

/** Shared layout for the six "idea to market" engineering service pages. */
export default function EngineeringServicePage({ slug }: { slug: keyof typeof ENGINEERING_PAGES }) {
  const s = ENGINEERING_PAGES[slug]
  const link = ENGINEERING_SERVICES.find((x) => x.path === s.path)
  const others = ENGINEERING_SERVICES.filter((x) => x.path !== s.path)
  usePageMeta(link?.name || `${s.title} ${s.accent}`, s.metaDescription)

  return (
    <div>
      {/* ------------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative grid items-center gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24">
          <div>
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-registry text-muted">
              <Link to="/services" className="hover:text-primary">
                Services
              </Link>
              <span aria-hidden>/</span>
              <span>From idea to market</span>
            </nav>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="mt-8 text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.4rem]"
            >
              {s.title} <em className="font-normal italic text-accent-600">{s.accent}</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="mt-6 font-serif text-2xl text-ink/80 md:text-[1.7rem]"
            >
              {s.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
              className="mt-4 max-w-xl text-lg leading-relaxed text-muted"
            >
              {s.intro}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: EASE }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link to="/consultation" className="btn-primary px-7 py-4 text-[15px]">
                Book a free consultation <ArrowRight size={16} />
              </Link>
              <Link to={`/contact?subject=${CONTACT_SUBJECT[s.slug] || 'general'}`} className="btn-secondary px-7 py-4 text-[15px]">
                Send us your brief
              </Link>
            </motion.div>
          </div>

          {/* Service sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="relative"
          >
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-line bg-paper-deep" />
            <div className="relative rounded-[1.75rem] border border-line bg-white p-7 shadow-paper sm:p-9">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-registry text-muted">
                <span>Service sheet</span>
                <span className="text-accent-600">{s.code}</span>
              </div>
              <p className="mt-5 font-serif text-2xl font-medium text-ink">{link?.name}</p>
              <ol className="mt-6 divide-y divide-line border-y border-line">
                {s.services.items.map((it, i) => (
                  <li key={it.title} className="flex items-center gap-4 py-3.5">
                    <span className="tnum w-6 font-mono text-[11px] text-accent-600">{String(i + 1).padStart(2, '0')}</span>
                    <span className="flex-1 text-[15px] text-ink">{it.title}</span>
                    <it.icon size={16} strokeWidth={1.6} className="text-muted" />
                  </li>
                ))}
              </ol>
              <p className="mt-5 flex items-center gap-2 text-xs text-muted">
                <ShieldCheck size={14} className="text-accent-600" /> NDA before you share the full details
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading index="01" eyebrow={s.services.eyebrow} title={s.services.heading} />
          <div
            className={`mt-14 grid gap-5 sm:grid-cols-2 ${
              s.services.items.length === 4 ? 'lg:grid-cols-4' : s.services.items.length >= 5 ? 'lg:grid-cols-3 xl:grid-cols-5' : 'lg:grid-cols-3'
            }`}
          >
            {s.services.items.map((it, i) => (
              <Reveal key={it.title} delay={(i % 3) * 0.05}>
                <div className="group h-full rounded-2xl border border-line bg-white p-7 transition hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-soft">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-paper text-accent-600 ring-1 ring-line">
                      <it.icon size={22} strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-[11px] tracking-registry text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-medium text-ink">{it.title}</h3>
                  {it.body && <p className="mt-2 leading-relaxed text-muted">{it.body}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Secondary list */}
      <section className="relative overflow-hidden gradient-primary py-20 text-white md:py-24">
        <div aria-hidden className="bg-grid-light absolute inset-0" />
        <div className="container-custom relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
          <SectionHeading index="02" tone="dark" eyebrow={s.secondary.eyebrow} title={s.secondary.heading} />
          <ul className="grid gap-3 sm:grid-cols-2">
            {s.secondary.items.map((it, i) => (
              <li key={it.title}>
                <Reveal
                  delay={i * 0.05}
                  className="flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-300/15 text-accent-300">
                    <it.icon size={18} strokeWidth={1.8} />
                  </span>
                  <span className="text-[15px] leading-snug text-white/90">{it.title}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Patent tie-in */}
      <section className="section-padding bg-paper">
        <div className="container-custom">
          <Reveal>
            <div className="grid gap-10 rounded-[1.75rem] border border-line bg-white p-8 shadow-soft sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
              <div>
                <Eyebrow index="03">Protect it first</Eyebrow>
                <h2 className="mt-5 text-3xl font-medium leading-tight text-ink sm:text-4xl">
                  Building something new? <em className="font-normal italic text-accent-600">Protect it before you show it.</em>
                </h2>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">
                  Prototypes, supplier quotes and investor demos all mean sharing your idea. Patents are our core work: a provisional
                  application secures your priority date while development continues, and we sign an NDA before you share the full
                  details.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:items-end">
                <Link to="/services/patent" className="btn-primary w-full px-7 py-4 lg:w-auto">
                  Patent filing <ArrowRight size={16} />
                </Link>
                <Link to="/#check" className="btn-secondary w-full px-7 py-4 lg:w-auto">
                  Free patentability check
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Other services */}
      <section className="bg-paper pb-4">
        <div className="container-custom">
          <Reveal>
            <h2 className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-registry text-muted">
              More from idea to market <span aria-hidden className="h-px flex-1 bg-line" />
            </h2>
          </Reveal>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.path}>
                <Link
                  to={o.path}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-5 transition hover:border-primary/25 hover:shadow-soft"
                >
                  <span className="flex items-start justify-between">
                    <o.icon size={20} strokeWidth={1.6} className="text-accent-600" />
                    <ArrowUpRight size={16} className="text-muted transition group-hover:text-primary" />
                  </span>
                  <span>
                    <span className="block font-serif text-lg font-medium leading-snug text-ink">{o.name}</span>
                    <span className="mt-1 block text-sm leading-snug text-muted">{o.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={s.cta.title} lead={s.cta.lead} />
    </div>
  )
}
