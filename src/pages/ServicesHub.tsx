import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ENGINEERING_SERVICES, PATENT_SERVICES } from '../content/services'
import { usePageMeta } from '../hooks/usePageMeta'
import { Reveal, SectionHeading } from '../components/ui/Section'
import CtaBand from '../components/sections/CtaBand'

const EASE = [0.22, 1, 0.36, 1] as const

export default function ServicesHub() {
  usePageMeta(
    'Services — Patents, Design & Engineering',
    'Patent search, drafting and filing, plus the product design, prototyping and engineering services that take an invention to market.'
  )

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative pb-16 pt-16 md:pb-20 md:pt-24">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="eyebrow flex items-center gap-3"
          >
            <span aria-hidden className="h-px w-8 bg-accent-500/60" />
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
            className="mt-6 max-w-4xl text-5xl font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl lg:text-7xl"
          >
            From first idea to <em className="font-normal italic text-accent-600">granted</em> patent, and beyond.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
          >
            Patent protection is our core practice. Around it, a design and engineering team helps you develop,
            prototype and manufacture what you have protected.
          </motion.p>
        </div>
      </section>

      {/* Core practice */}
      <section className="bg-paper pb-20 md:pb-28">
        <div className="container-custom">
          <Reveal>
            <Link
              to="/services/patent"
              className="group relative block overflow-hidden rounded-[2rem] gradient-primary p-8 text-white shadow-large sm:p-12 lg:p-16"
            >
              <div aria-hidden className="bg-grid-light absolute inset-0" />
              <div aria-hidden className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent-500/10 blur-3xl" />
              <div className="relative grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-registry text-accent-300">§ 01 · Core practice</p>
                  <h2 className="mt-5 text-4xl font-medium leading-tight md:text-5xl">Patent research &amp; protection</h2>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">
                    Search, patentability opinions, drafting, filing and prosecution in India, the US and through the PCT.
                  </p>
                  <span className="btn-accent mt-10">
                    Explore patent services
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <ul className="grid gap-px self-center overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2">
                  {PATENT_SERVICES.map((s) => (
                    <li key={s.title} className="flex items-start gap-4 bg-primary-900/60 p-5 backdrop-blur">
                      <s.icon size={19} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent-300" />
                      <span>
                        <span className="block font-semibold text-white">{s.title}</span>
                        <span className="mt-1 block text-sm leading-snug text-white/60">{s.body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Idea to market */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading
            index="02"
            eyebrow="From idea to market"
            title="Engineering that makes your patent real."
            lead="When an invention needs more work before it can be filed, or once it is protected and ready to build, our design and engineering team takes it forward."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ENGINEERING_SERVICES.map((s, i) => (
              <Reveal key={s.path} delay={(i % 3) * 0.06}>
                <Link
                  to={s.path}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-paper/50 p-8 transition hover:border-accent-200 hover:bg-white hover:shadow-medium"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-primary shadow-soft transition-colors group-hover:bg-primary group-hover:text-white">
                      <s.icon size={21} strokeWidth={1.75} />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-medium text-ink">{s.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{s.short}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Learn more
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Not sure where to <em className="font-normal italic text-accent-600">start?</em>
          </>
        }
        lead="Tell us about your idea in a free consultation, and we will recommend the right next step."
      />
    </div>
  )
}
