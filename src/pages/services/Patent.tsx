import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Car, ChevronRight, Cpu, HeartPulse, ShieldCheck, ShoppingBag, Sparkles, TrendingUp, Users } from 'lucide-react'
import { JURISDICTIONS } from '../../content/site'
import { PATENT_SERVICES } from '../../content/services'
import { usePageMeta } from '../../hooks/usePageMeta'
import { Reveal, SectionHeading } from '../../components/ui/Section'
import FilingJourney from '../../components/sections/FilingJourney'
import FeePackages from '../../components/sections/FeePackages'
import PatentabilityCheck from '../../components/sections/PatentabilityCheck'
import FaqSection from '../../components/sections/FaqSection'
import CtaBand from '../../components/sections/CtaBand'
import { Testimonials } from '../../components/sections/SocialProof'

const EASE = [0.22, 1, 0.36, 1] as const

const AT_A_GLANCE = [
  { label: 'Jurisdictions', value: JURISDICTIONS.join(' · ') },
  { label: 'Fees', value: 'Fixed written quote before work begins' },
  { label: 'Confidentiality', value: 'NDA signed before full disclosure' },
  { label: 'Progress', value: 'Every stage visible in your client portal' },
  { label: 'First response', value: 'Usually within one business day' },
]

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Stop copycats',
    body: 'A granted patent gives you the exclusive right to make, use and sell your invention, typically for 20 years from filing.',
  },
  {
    icon: TrendingUp,
    title: 'Add value',
    body: 'Patents are assets. They strengthen fundraising, open licensing income and make your business more valuable.',
  },
  {
    icon: Users,
    title: 'Know your market',
    body: 'A proper search shows who else is working in your space, where the gaps are, and how to avoid costly disputes.',
  },
]

const INDUSTRIES = [
  { icon: HeartPulse, name: 'Medical devices' },
  { icon: ShoppingBag, name: 'Consumer products' },
  { icon: Car, name: 'Automotive' },
  { icon: Cpu, name: 'Electronics' },
  { icon: Sparkles, name: 'And many more' },
]

export default function Patent() {
  usePageMeta(
    'Patent Filing in India, US & PCT',
    'Prior-art search, patentability opinions, patent drafting and filing in India, the United States and via PCT. Fixed written quotes and NDA before disclosure.'
  )

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative grid gap-14 pb-20 pt-10 md:pt-14 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16 lg:pb-28">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted">
              <Link to="/services" className="hover:text-ink">
                Services
              </Link>
              <ChevronRight size={14} />
              <span className="text-ink">Patent filing</span>
            </nav>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow mt-12 flex items-center gap-3"
            >
              <span aria-hidden className="h-px w-8 bg-accent-500/60" />
              Our core practice
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="mt-6 text-5xl font-medium leading-[1.03] tracking-[-0.02em] text-ink sm:text-6xl lg:text-7xl"
            >
              Patent research &amp; <em className="font-normal italic text-accent-600">protection.</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            >
              We search what already exists, tell you honestly whether your invention can be protected, then draft
              and file an application built to survive examination.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <Link to="/services/patent#check" className="btn-primary px-7 py-4 text-[15px]">
                Check my idea, free <ArrowRight size={16} />
              </Link>
              <Link to="/services/patent#fees" className="btn-secondary px-7 py-4 text-[15px]">
                See fee packages
              </Link>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="rounded-2xl border border-line bg-white p-2 shadow-paper"
          >
            <div className="rounded-xl border border-primary/10 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <p className="font-mono text-[10px] uppercase tracking-registry text-muted">At a glance</p>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-500 text-white ring-4 ring-accent-100">
                  <BadgeCheck size={16} strokeWidth={2} />
                </span>
              </div>
              <dl className="divide-y divide-line">
                {AT_A_GLANCE.map((row) => (
                  <div key={row.label} className="grid grid-cols-[120px_1fr] gap-4 py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{row.label}</dt>
                    <dd className="text-[15px] font-medium text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Why patent */}
      <section className="border-y border-line bg-white py-16 md:py-20">
        <div className="container-custom grid gap-10 md:grid-cols-3">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} className="flex gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent-200 bg-accent-50 text-accent-600">
                <b.icon size={19} strokeWidth={1.75} />
              </span>
              <div>
                <h2 className="font-serif text-2xl font-medium text-ink">{b.title}</h2>
                <p className="mt-2 leading-relaxed text-muted">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-paper">
        <div className="container-custom">
          <SectionHeading
            index="01"
            eyebrow="What's included"
            title="Everything a strong patent needs."
            lead="One team from the first search to the granted patent, so nothing is lost between stages."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PATENT_SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <article className="group h-full rounded-2xl border border-line bg-white p-8 transition hover:border-accent-200 hover:shadow-medium">
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <s.icon size={21} strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-medium text-ink">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FilingJourney index="02" bg="bg-white" />
      <FeePackages index="03" bg="bg-paper" />

      {/* Industries */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-custom">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-20">
            <SectionHeading
              index="04"
              eyebrow="Industries"
              title="Inventions of every kind."
              lead="We work with inventors, startups, manufacturers and technology companies across sectors."
            />
            <Reveal>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {INDUSTRIES.map((ind) => (
                  <li
                    key={ind.name}
                    className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-4 text-[15px] font-medium text-ink"
                  >
                    <ind.icon size={19} strokeWidth={1.75} className="shrink-0 text-accent-500" />
                    {ind.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <PatentabilityCheck index="05" />
      <Testimonials bg="bg-paper" />
      <FaqSection index="06" bg="bg-white" />
      <CtaBand />
    </div>
  )
}
