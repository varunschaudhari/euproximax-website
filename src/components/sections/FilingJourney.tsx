import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { FILING_JOURNEY } from '../../content/site'
import { Reveal, SectionHeading } from '../ui/Section'

/** "From idea to granted patent" — the filing process as a numbered timeline. */
export default function FilingJourney({
  index = '02',
  id = 'journey',
  bg = 'bg-white',
}: {
  index?: string
  id?: string
  bg?: string
}) {
  return (
    <section id={id} className={`section-padding scroll-mt-24 ${bg}`}>
      <div className="container-custom grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            index={index}
            eyebrow="The filing journey"
            title={
              <>
                From idea to <em className="font-normal italic text-accent-600">granted</em> patent.
              </>
            }
            lead="Patent filing has strict deadlines and a lot of paperwork. We handle every step, explain what happens next, and keep you updated throughout."
          />
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            <Link to="/apply" className="btn-primary">
              Start your application <ArrowRight size={16} />
            </Link>
            <Link to="/consultation" className="btn-secondary">
              Talk to an expert
            </Link>
          </Reveal>
        </div>

        <ol className="relative">
          {/* Rail */}
          <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-accent-300 via-line to-line" />
          {FILING_JOURNEY.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06}>
              <li className="relative flex gap-6 pb-10 last:pb-0">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-white font-mono text-xs font-medium text-primary shadow-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 rounded-2xl border border-line bg-paper/60 p-6 transition-colors hover:border-accent-200 hover:bg-white">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-xl font-medium text-ink md:text-2xl">{step.title}</h3>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent-600">{step.when}</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted">{step.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
