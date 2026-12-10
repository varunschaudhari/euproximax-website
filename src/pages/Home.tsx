import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Eye, FileSignature, Lock, Wrench } from 'lucide-react'
import { CLIENT_LOGOS, JURISDICTIONS, STATS } from '../content/site'
import { ENGINEERING_SERVICES, PATENT_SERVICES } from '../content/services'
import { usePageMeta } from '../hooks/usePageMeta'
import { Reveal, SectionHeading } from '../components/ui/Section'
import PatentFigure from '../components/sections/PatentFigure'
import FilingJourney from '../components/sections/FilingJourney'
import FeePackages from '../components/sections/FeePackages'
import PatentabilityCheck from '../components/sections/PatentabilityCheck'
import FaqSection from '../components/sections/FaqSection'
import LatestInsights from '../components/sections/LatestInsights'
import CtaBand from '../components/sections/CtaBand'
import { ClientLogos, Testimonials } from '../components/sections/SocialProof'

const EASE = [0.22, 1, 0.36, 1] as const

const REASONS = [
  {
    icon: Wrench,
    title: 'Engineers on hand',
    body: 'If your idea needs a prototype before it can be filed, our design and engineering team builds it with you.',
  },
  {
    icon: FileSignature,
    title: 'Fixed written quotes',
    body: 'You approve the full cost in writing before any work begins, with official fees shown separately.',
  },
  {
    icon: Lock,
    title: 'Confidential by default',
    body: 'We sign a non-disclosure agreement before you share the details of your invention.',
  },
  {
    icon: Eye,
    title: 'Every stage visible',
    body: 'Follow your case, documents and invoices in your client portal, while we watch every deadline and renewal.',
  },
]

export default function Home() {
  usePageMeta(
    'EuProximaX — Patent Filing & IP Protection',
    'Patent search, drafting and filing in India, the US and internationally via PCT. Fixed written quotes, confidential by default, and expert support from idea to grant.'
  )

  return (
    <div>
      {/* ------------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative grid items-center gap-16 pb-16 pt-12 md:pt-20 lg:grid-cols-[1.08fr_1fr] lg:gap-12 lg:pb-24 lg:pt-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow flex items-center gap-3"
            >
              <span aria-hidden className="h-px w-8 bg-accent-500/60" />
              Patent filing &amp; IP protection
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="mt-6 text-[2.9rem] font-medium leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[5.4rem]"
            >
              Protect what
              <br />
              you <em className="font-normal italic text-accent-600">invent.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            >
              Prior-art search, patent drafting and filing in India, the United States and through the PCT. Handled
              end to end by a team that can also help you build what you have invented.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link to="/#check" className="btn-primary px-7 py-4 text-[15px]">
                Check my idea, free <ArrowRight size={16} />
              </Link>
              <Link to="/consultation" className="btn-secondary px-7 py-4 text-[15px]">
                Book a consultation
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/70"
            >
              {['NDA before disclosure', 'Fixed written quotes', 'Track every stage online'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check size={15} strokeWidth={2.5} className="text-accent-500" /> {t}
                </li>
              ))}
            </motion.ul>
          </div>

          <div className="lg:pl-6">
            <PatentFigure />
          </div>
        </div>

        {/* Figures */}
        <div className="container-custom relative pb-16 lg:pb-20">
          <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.06}
                className={`py-8 pr-6 ${i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-line pl-6 lg:pl-8' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''}`}
              >
                <dt className="font-mono text-[11px] uppercase tracking-registry text-muted">{s.label}</dt>
                <dd className="tnum mt-2 font-serif text-5xl font-medium text-ink md:text-6xl">{s.value}</dd>
              </Reveal>
            ))}
            <Reveal delay={0.18} className="border-l border-t border-line py-8 pl-6 lg:border-t-0 lg:pl-8">
              <dt className="font-mono text-[11px] uppercase tracking-registry text-muted">We file in</dt>
              <dd className="mt-3 space-y-1 font-serif text-xl text-ink">
                {JURISDICTIONS.map((j) => (
                  <span key={j} className="block">
                    {j}
                  </span>
                ))}
              </dd>
            </Reveal>
          </dl>
          {CLIENT_LOGOS.length > 0 && (
            <div className="mt-12">
              <ClientLogos />
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------- Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              index="01"
              eyebrow="What we do"
              title={
                <>
                  A patent practice, with <em className="font-normal italic text-accent-600">engineers</em> on hand.
                </>
              }
              lead="Patents are our core work. When an invention needs more development first, our design and engineering team can build it, so that what we file is complete."
            />
            <Reveal>
              <Link to="/services/patent" className="btn-secondary">
                Patent services in detail <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {PATENT_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <article className="group border-t border-ink/15 pt-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <s.icon size={22} strokeWidth={1.5} className="text-accent-500 transition-transform group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-6 text-2xl font-medium text-ink">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Idea to market */}
          <Reveal className="mt-20">
            <div className="rounded-3xl border border-line bg-paper p-6 sm:p-10">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="eyebrow">From idea to market</p>
                  <h3 className="mt-3 text-3xl font-medium text-ink">Need to build it first?</h3>
                </div>
                <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-600">
                  All services <ArrowRight size={15} />
                </Link>
              </div>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ENGINEERING_SERVICES.map((s) => (
                  <li key={s.path}>
                    <Link
                      to={s.path}
                      className="group flex h-full items-start gap-4 rounded-2xl border border-transparent bg-white p-5 shadow-soft transition hover:border-accent-200 hover:shadow-medium"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        <s.icon size={19} strokeWidth={1.75} />
                      </span>
                      <span className="flex-1">
                        <span className="block font-semibold text-ink">{s.name}</span>
                        <span className="mt-1 block text-sm leading-snug text-muted">{s.short}</span>
                      </span>
                      <ArrowRight size={16} className="mt-1 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------- Journey, fees, why */}
      <FilingJourney index="02" bg="bg-paper" />
      <FeePackages index="03" bg="bg-white" />

      <section className="section-padding bg-paper">
        <div className="container-custom grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <SectionHeading
            index="04"
            eyebrow="Why EuProximaX"
            title="Built around inventors, not paperwork."
            lead="Filing a patent should feel clear and well managed from start to finish. These are the commitments we work to on every case."
          />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06} className="bg-white p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent-200 bg-accent-50 text-accent-600">
                  <r.icon size={19} strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 text-2xl font-medium text-ink">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PatentabilityCheck index="05" />
      <Testimonials bg="bg-paper" />
      <FaqSection index="06" bg="bg-white" />
      <LatestInsights index="07" />
      <CtaBand />
    </div>
  )
}
