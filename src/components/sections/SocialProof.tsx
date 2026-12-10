import { CLIENT_LOGOS, TESTIMONIALS } from '../../content/site'
import { Reveal, SectionHeading } from '../ui/Section'

/** Scrolling strip of client logos. Renders nothing until CLIENT_LOGOS has entries. */
export function ClientLogos() {
  if (CLIENT_LOGOS.length === 0) return null
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS]
  return (
    <div className="border-t border-line pt-10">
      <p className="text-center font-mono text-[11px] uppercase tracking-registry text-muted">
        Trusted by inventors, startups and companies
      </p>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-16 hover:[animation-play-state:paused]">
          {loop.map((logo, i) => (
            <li key={`${logo.name}-${i}`} aria-hidden={i >= CLIENT_LOGOS.length}>
              <img
                src={logo.src}
                alt={logo.name}
                loading="lazy"
                className="h-9 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Client testimonials. Renders nothing until TESTIMONIALS has entries. */
export function Testimonials({ index, bg = 'bg-paper' }: { index?: string; bg?: string }) {
  if (TESTIMONIALS.length === 0) return null
  const [lead, ...rest] = TESTIMONIALS

  return (
    <section className={`section-padding ${bg}`}>
      <div className="container-custom">
        <SectionHeading index={index} eyebrow="Client voices" title="In our clients' words." />

        <Reveal className="mt-14">
          <figure className="relative rounded-3xl border border-line bg-white p-8 shadow-soft md:p-14">
            <span aria-hidden className="absolute left-8 top-2 font-serif text-[7rem] leading-none text-accent-200 md:left-12">
              “
            </span>
            <blockquote className="relative max-w-4xl font-serif text-2xl leading-snug text-ink md:text-[2rem]">
              {lead.quote}
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              {lead.photo && <img src={lead.photo} alt="" className="h-12 w-12 rounded-full object-cover" />}
              <div>
                <p className="font-semibold text-ink">{lead.name}</p>
                {(lead.role || lead.company) && (
                  <p className="text-sm text-muted">{[lead.role, lead.company].filter(Boolean).join(', ')}</p>
                )}
              </div>
            </figcaption>
          </figure>
        </Reveal>

        {rest.length > 0 && (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <figure className="flex h-full flex-col rounded-2xl border border-line bg-white p-8">
                  <blockquote className="flex-1 leading-relaxed text-ink/85">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    {t.photo && <img src={t.photo} alt="" className="h-10 w-10 rounded-full object-cover" />}
                    <div>
                      <p className="text-sm font-semibold text-ink">{t.name}</p>
                      {(t.role || t.company) && (
                        <p className="text-xs text-muted">{[t.role, t.company].filter(Boolean).join(', ')}</p>
                      )}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
