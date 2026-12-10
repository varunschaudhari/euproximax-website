import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  CircuitBoard,
  Cog,
  Cpu,
  FileSearch,
  Landmark,
  Lightbulb,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { fetchPartners, Partner } from '../services/partnerService'
import { usePageMeta } from '../hooks/usePageMeta'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui/Section'
import CtaBand from '../components/sections/CtaBand'
import { STATS } from '../content/site'
import { ABOUT_INTRO, BELIEF, CAPABILITIES, FOUNDER_PROGRAMMES, MISSION, PROCESS, VISION } from '../content/about'
import {
  cleanRole,
  countriesOf,
  firstSentences,
  initials,
  isAssociate,
  isFounder,
  paragraphs,
  partnerImage,
  sortTeam,
} from '../utils/team'

const EASE = [0.22, 1, 0.36, 1] as const

const CAPABILITY_ICONS = [Lightbulb, Cog, Cpu, CircuitBoard, FileSearch, Wrench, ShieldCheck, Landmark]

type TeamState = { status: 'loading' | 'ready' | 'error'; people: Partner[] }

function useTeam(): TeamState {
  const [state, setState] = useState<TeamState>({ status: 'loading', people: [] })
  useEffect(() => {
    let alive = true
    fetchPartners()
      .then((res) => {
        if (!alive) return
        const people = (res.data || []).filter((p) => p.status !== 'Inactive')
        setState({ status: 'ready', people })
      })
      .catch(() => alive && setState({ status: 'error', people: [] }))
    return () => {
      alive = false
    }
  }, [])
  return state
}

/** A partner's photo, or their initials on navy when there is none (or it fails to load). */
function Portrait({
  person,
  className = '',
  mono = true,
  rounded = 'rounded-2xl',
  avatar = false,
}: {
  person: Partner
  className?: string
  mono?: boolean
  rounded?: string
  /** Small circular crop: zoom in towards the face (portraits are head-and-shoulders, face in the upper third). */
  avatar?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const src = partnerImage(person)
  return (
    <div className={`relative overflow-hidden bg-paper-deep ${rounded} ${className}`}>
      {src && !failed ? (
        <img
          src={src}
          alt={person.name}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-top transition duration-700 ease-out ${
            avatar ? 'origin-[50%_22%] scale-[1.45]' : ''
          } ${mono ? `grayscale-[85%] group-hover:grayscale-0 ${avatar ? '' : 'group-hover:scale-[1.03]'}` : ''}`}
        />
      ) : (
        <div className="gradient-primary flex h-full w-full items-center justify-center">
          <div aria-hidden className="bg-grid-light absolute inset-0" />
          <span className="relative font-serif text-[2.2em] font-medium text-accent-300">{initials(person.name)}</span>
        </div>
      )}
    </div>
  )
}

export default function About() {
  usePageMeta(
    'About us',
    'EuProximaX is a global IP and innovation platform based in India: patent search, drafting and filing, with design, prototyping and manufacturing support. Meet our team.'
  )

  const { status, people } = useTeam()

  const founder = useMemo(() => people.find(isFounder), [people])
  const core = useMemo(() => sortTeam(people.filter((p) => !isAssociate(p))), [people])
  const associates = useMemo(() => sortTeam(people.filter(isAssociate)), [people])
  const countries = useMemo(() => countriesOf(people), [people])
  const mosaic = useMemo(() => [...core, ...associates].filter((p) => p.image).slice(0, 6), [core, associates])

  const figures = status === 'ready' && people.length > 0
    ? [...STATS, { value: String(people.length), label: 'Partners & associates' }]
    : STATS

  return (
    <div>
      {/* ------------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative grid items-center gap-14 pb-14 pt-12 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="eyebrow flex items-center gap-3"
            >
              <span aria-hidden className="h-px w-8 bg-accent-500/60" />
              About EuProximaX
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
              className="mt-6 text-[2.8rem] font-medium leading-[1.02] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[5.2rem]"
            >
              Your idea is
              <br />
              your <em className="font-normal italic text-accent-600">property.</em>
              <sup className="ml-1 align-super font-sans text-base font-normal text-muted sm:text-lg">™</sup>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
            >
              {ABOUT_INTRO}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
              className="mt-10 flex flex-col gap-3 sm:flex-row"
            >
              <a href="#team" className="btn-primary px-7 py-4 text-[15px]">
                Meet the team <ArrowRight size={16} />
              </a>
              <Link to="/apply" className="btn-secondary px-7 py-4 text-[15px]">
                Start your application
              </Link>
            </motion.div>
          </div>

          <HeroMosaic status={status} people={mosaic} total={people.length} countries={countries} />
        </div>

        {/* Figures */}
        <div className="container-custom relative pb-16 lg:pb-20">
          <dl className={`grid grid-cols-2 border-y border-line ${figures.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {figures.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 0.06}
                className={`py-8 pr-6 ${i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${
                  i % 2 === 1 ? 'border-l border-line pl-6 lg:pl-8' : ''
                } ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''}`}
              >
                <dt className="font-mono text-[11px] uppercase tracking-registry text-muted">{s.label}</dt>
                <dd className="tnum mt-2 font-serif text-5xl font-medium text-ink md:text-6xl">{s.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Belief, mission, vision */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <Reveal>
            <Eyebrow index="01">What we believe</Eyebrow>
          </Reveal>
          <div className="mt-10 grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <Reveal>
              <blockquote className="font-serif text-[2.6rem] font-medium leading-[1.04] tracking-[-0.015em] text-ink sm:text-6xl lg:text-7xl">
                {BELIEF.quote.split(', ')[0]},
                <br />
                <em className="font-normal italic text-accent-600">{BELIEF.quote.split(', ')[1]}</em>
              </blockquote>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{BELIEF.body}</p>
            </Reveal>

            <Reveal delay={0.1} className="self-end">
              <dl>
                {[
                  { label: 'Our mission', text: MISSION },
                  { label: 'Our vision', text: VISION },
                ].map((e, i) => (
                  <div key={e.label} className={`border-t border-line py-8 ${i === 1 ? 'border-b' : ''}`}>
                    <dt className="flex items-center justify-between font-mono text-[11px] uppercase tracking-registry text-accent-600">
                      {e.label}
                      <span className="text-muted">{String(i + 1).padStart(2, '0')}</span>
                    </dt>
                    <dd className="mt-4 font-serif text-2xl leading-snug text-ink md:text-[1.7rem]">{e.text}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Founder */}
      {founder && <Founder person={founder} />}

      {/* ------------------------------------------------------------------ Process */}
      <section className="section-padding bg-white">
        <div className="container-custom grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              index="03"
              eyebrow="How we work"
              title={
                <>
                  From first conversation <em className="font-normal italic text-accent-600">to market.</em>
                </>
              }
              lead="A structured innovation process that starts with confidentiality and carries your idea through engineering, protection and launch."
            />
            <Reveal delay={0.15}>
              <Link to="/consultation" className="btn-secondary mt-10">
                Talk to us about your idea <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>

          <ol>
            {PROCESS.map((s, i) => (
              <li key={s.title} className={`border-t border-line ${i === PROCESS.length - 1 ? 'border-b' : ''}`}>
                <Reveal delay={i * 0.04} className="group grid grid-cols-[3.5rem_1fr] gap-5 py-8 sm:grid-cols-[5rem_1fr]">
                  <span className="tnum font-serif text-4xl font-medium leading-none text-accent-500 transition-colors group-hover:text-accent-600 sm:text-5xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium text-ink">{s.title}</h3>
                    <p className="mt-2 max-w-xl leading-relaxed text-muted">{s.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Capabilities */}
      <section className="section-padding bg-paper">
        <div className="container-custom">
          <SectionHeading
            index="04"
            eyebrow="Capabilities"
            title={
              <>
                Idea to product, <em className="font-normal italic text-accent-600">under one roof.</em>
              </>
            }
            lead="Patent work sits alongside engineering and commercial support, so what we file reflects what can actually be built and sold."
          />
          <div className="mt-14 grid border-l border-t border-line bg-white sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((c, i) => {
              const Icon = CAPABILITY_ICONS[i]
              return (
                <Reveal
                  key={c}
                  delay={(i % 4) * 0.05}
                  className="group flex min-h-[190px] flex-col justify-between border-b border-r border-line p-7 transition-colors hover:bg-paper/60"
                >
                  <div className="flex items-start justify-between">
                    <Icon size={26} strokeWidth={1.5} className="text-accent-600" />
                    <span className="font-mono text-[11px] tracking-registry text-muted">C-{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="mt-8 font-serif text-xl font-medium leading-snug text-ink">{c}</h3>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Team */}
      <section id="team" className="section-padding scroll-mt-24 bg-white">
        <span id="partners" className="sr-only" aria-hidden />
        <div className="container-custom">
          <SectionHeading
            index="05"
            eyebrow="The team"
            title={
              <>
                The people behind <em className="font-normal italic text-accent-600">your patent.</em>
              </>
            }
            lead={`Engineers, scientists, researchers and IP specialists${
              countries.length ? ` across ${countries.join(', ').replace(/, ([^,]*)$/, ' and $1')}` : ''
            }, working on your invention from first disclosure to grant.`}
          />

          {status === 'loading' && (
            <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i}>
                  <div className="aspect-[4/5] animate-pulse rounded-2xl bg-paper-deep" />
                  <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-paper-deep" />
                  <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-paper-deep" />
                </div>
              ))}
            </div>
          )}

          {status === 'error' && (
            <p className="mt-14 rounded-xl border border-line bg-paper px-6 py-5 text-muted">
              We couldn’t load the team just now. Please refresh the page, or{' '}
              <Link to="/contact" className="text-primary underline underline-offset-2">
                get in touch
              </Link>
              .
            </p>
          )}

          {core.length > 0 && (
            <>
              <Reveal>
                <h3 className="mt-16 flex items-center gap-4 font-mono text-[11px] uppercase tracking-registry text-muted">
                  Core team <span aria-hidden className="h-px flex-1 bg-line" />
                </h3>
              </Reveal>
              <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                {core.map((p, i) => (
                  <li key={p._id}>
                    <Reveal delay={(i % 5) * 0.05}>
                      <Link to={`/partner/${p.slug}`} className="group block focus:outline-none">
                        <Portrait person={p} className="aspect-[4/5] ring-1 ring-line group-focus-visible:ring-2 group-focus-visible:ring-accent-500" />
                        <p className="mt-4 font-serif text-xl font-medium leading-tight text-ink">{p.name}</p>
                        <p className="mt-1.5 line-clamp-3 text-sm leading-snug text-muted">{cleanRole(p.role)}</p>
                        <p className="mt-2 flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-registry text-accent-600">
                          {p.location}
                          <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                        </p>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </>
          )}

          {associates.length > 0 && (
            <>
              <Reveal>
                <h3 className="mt-20 flex items-center gap-4 font-mono text-[11px] uppercase tracking-registry text-muted">
                  Associates &amp; advisors <span aria-hidden className="h-px flex-1 bg-line" />
                </h3>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {associates.map((p, i) => (
                  <li key={p._id}>
                    <Reveal delay={(i % 3) * 0.05}>
                      <Link
                        to={`/partner/${p.slug}`}
                        className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition hover:border-primary/25 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
                      >
                        <Portrait person={p} avatar rounded="rounded-full" className="h-[72px] w-[72px] shrink-0 text-[0.55rem]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-serif text-lg font-medium leading-tight text-ink">{p.name}</p>
                          <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted">{cleanRole(p.role)}</p>
                          <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-registry text-accent-600">{p.location}</p>
                        </div>
                        <ArrowUpRight size={16} className="shrink-0 text-muted transition group-hover:text-primary" />
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <CtaBand
        title={
          <>
            Let’s protect what <em className="font-normal italic text-accent-600">you’re building.</em>
          </>
        }
        lead="Talk to our team about your invention. We sign an NDA before you share the full details."
      />
    </div>
  )
}

/* -------------------------------------------------------------------------- Hero mosaic */

function HeroMosaic({
  status,
  people,
  total,
  countries,
}: {
  status: TeamState['status']
  people: Partner[]
  total: number
  countries: string[]
}) {
  if (status === 'error' || (status === 'ready' && people.length < 3)) return <PrincipleCard />

  const cols = [people.slice(0, 2), people.slice(2, 4), people.slice(4, 6)]
  const offsets = ['lg:mt-10', 'mt-0', 'lg:mt-20']

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
      className="relative lg:pl-4"
    >
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {cols.map((col, ci) => (
          <div key={ci} className={`space-y-3 sm:space-y-4 ${offsets[ci]}`}>
            {status === 'loading'
              ? [0, 1].map((k) => <div key={k} className="aspect-[4/5] animate-pulse rounded-2xl bg-paper-deep" />)
              : col.map((p) => (
                  <Link key={p._id} to={`/partner/${p.slug}`} className="group block" aria-label={p.name}>
                    <Portrait person={p} className="aspect-[4/5] shadow-paper ring-1 ring-line" />
                  </Link>
                ))}
          </div>
        ))}
      </div>

      {status === 'ready' && (
        <div className="mt-5 inline-block rounded-2xl border border-line bg-white/95 px-5 py-4 shadow-medium backdrop-blur sm:absolute sm:-bottom-6 sm:left-4 sm:mt-0">
          <p className="font-serif text-2xl font-medium leading-none text-ink">
            {total} <span className="text-lg text-muted">partners &amp; associates</span>
          </p>
          {countries.length > 0 && (
            <p className="mt-2 font-mono text-[11px] uppercase tracking-registry text-accent-600">{countries.join(' · ')}</p>
          )}
        </div>
      )}
    </motion.div>
  )
}

/** Shown in place of the portraits if the team can't be loaded. */
function PrincipleCard() {
  return (
    <div className="relative rounded-[1.75rem] border border-line bg-white p-10 shadow-paper sm:p-14">
      <div aria-hidden className="bg-grid absolute inset-0 rounded-[1.75rem]" />
      <div className="relative">
        <p className="eyebrow">Our guiding principle</p>
        <p className="mt-6 font-serif text-4xl font-medium leading-tight text-ink sm:text-5xl">
          “Your Idea is Your <em className="font-normal italic text-accent-600">Property</em>™”
        </p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- Founder */

function Founder({ person }: { person: Partner }) {
  const [first] = paragraphs(person.bio)
  const intro = first ? firstSentences(first, 2) : ''
  return (
    <section className="relative overflow-hidden gradient-primary py-20 text-white md:py-28 lg:py-32">
      <div aria-hidden className="bg-grid-light absolute inset-0" />
      <div aria-hidden className="absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-accent-500/10 blur-3xl" />

      <div className="container-custom relative grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] border border-accent-300/40" />
            <Portrait person={person} mono={false} rounded="rounded-[1.75rem]" className="relative aspect-[4/5] shadow-large" />
            <div className="absolute -bottom-5 -right-2 rounded-xl bg-accent-300 px-4 py-2.5 font-mono text-[11px] uppercase tracking-registry text-ink shadow-medium sm:-right-5">
              Founder
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow index="02" tone="dark">
              Our founder
            </Eyebrow>
            <h2 className="mt-5 text-[2.4rem] font-medium leading-[1.05] text-white sm:text-6xl">{person.name}</h2>
            <p className="mt-3 text-lg text-accent-300">{cleanRole(person.role)}</p>
          </Reveal>

          {intro && (
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>
            </Reveal>
          )}

          <Reveal delay={0.14}>
            <figure className="mt-10 border-l-2 border-accent-300 pl-6">
              <blockquote className="font-serif text-3xl font-medium leading-snug text-white sm:text-4xl">
                “Your Idea is Your <em className="font-normal italic text-accent-300">Property</em>™”
              </blockquote>
              <figcaption className="mt-3 text-sm text-white/60">Her guiding principle, and the idea EuProximaX is built on.</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-registry text-white/50">Programmes she founded</p>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {FOUNDER_PROGRAMMES.map((p) => (
                <li key={p} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/85">
                  {p}
                </li>
              ))}
            </ul>
            <Link
              to={`/partner/${person.slug}`}
              className="mt-10 inline-flex items-center gap-2 font-medium text-accent-300 transition hover:gap-3 hover:text-accent-200"
            >
              Read her full profile <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
