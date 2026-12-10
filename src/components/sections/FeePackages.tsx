import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { FEE_NOTES, FEE_PACKAGES } from '../../content/site'
import { Reveal, SectionHeading } from '../ui/Section'

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

/** Transparent fee packages. Prices come from content/site.ts; null shows "Fixed quote". */
export default function FeePackages({
  index = '03',
  id = 'fees',
  bg = 'bg-paper',
}: {
  index?: string
  id?: string
  bg?: string
}) {
  return (
    <section id={id} className={`section-padding scroll-mt-24 ${bg}`}>
      <div className="container-custom">
        <SectionHeading
          index={index}
          eyebrow="Fees"
          align="center"
          title="Clear packages. No surprises."
          lead="Every engagement starts with a fixed written quote, so you know the full cost before any work begins."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {FEE_PACKAGES.map((pkg, i) => {
            const dark = pkg.featured
            return (
              <Reveal key={pkg.id} delay={i * 0.08} className="flex">
                <article
                  className={`relative flex w-full flex-col rounded-3xl p-8 md:p-10 ${
                    dark
                      ? 'gradient-primary text-white shadow-large lg:-my-4 lg:py-14'
                      : 'border border-line bg-white shadow-soft'
                  }`}
                >
                  {dark && (
                    <span className="absolute -top-3 left-8 rounded-full bg-accent-300 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-registry text-ink">
                      Recommended
                    </span>
                  )}
                  <p className={`font-mono text-[11px] uppercase tracking-registry ${dark ? 'text-accent-300' : 'text-accent-600'}`}>
                    Package {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className={`mt-3 text-3xl font-medium ${dark ? 'text-white' : 'text-ink'}`}>{pkg.name}</h3>
                  <p className={`mt-2 ${dark ? 'text-white/70' : 'text-muted'}`}>{pkg.tagline}</p>

                  <div className={`mt-8 border-y py-6 ${dark ? 'border-white/10' : 'border-line'}`}>
                    {pkg.priceFrom ? (
                      <>
                        <p className={`text-xs ${dark ? 'text-white/60' : 'text-muted'}`}>Professional fee from</p>
                        <p className={`tnum mt-1 font-serif text-4xl ${dark ? 'text-white' : 'text-ink'}`}>
                          {inr.format(pkg.priceFrom)}
                        </p>
                        <p className={`mt-1 text-xs ${dark ? 'text-white/60' : 'text-muted'}`}>+ GST and official fees</p>
                      </>
                    ) : (
                      <>
                        <p className={`font-serif text-4xl ${dark ? 'text-white' : 'text-ink'}`}>Fixed quote</p>
                        <p className={`mt-2 text-sm ${dark ? 'text-white/60' : 'text-muted'}`}>
                          Agreed in writing before work begins
                        </p>
                      </>
                    )}
                  </div>

                  <ul className="mt-8 flex-1 space-y-4">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] leading-snug">
                        <Check
                          size={18}
                          strokeWidth={2.25}
                          className={`mt-0.5 shrink-0 ${dark ? 'text-accent-300' : 'text-accent-500'}`}
                        />
                        <span className={dark ? 'text-white/85' : 'text-ink/80'}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/apply" className={`mt-10 w-full ${dark ? 'btn-accent' : 'btn-secondary'}`}>
                    Get my quote <ArrowRight size={16} />
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mx-auto mt-14 max-w-3xl space-y-1 text-center text-sm text-muted">
          {FEE_NOTES.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
