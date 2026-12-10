import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Lock } from 'lucide-react'
import { submitPatentIntake } from '../../services/patentIntakeService'
import { ApiError } from '../../utils/apiClient'
import { Reveal, SectionHeading } from '../ui/Section'

type Track = 'A' | 'B'

const initial = { clientName: '', email: '', phone: '', inventionTitle: '', inventionSummary: '' }

/**
 * Quick patentability check — a short version of /apply that creates a case in the CRM
 * through the same public intake endpoint (POST /cases/intake).
 */
export default function PatentabilityCheck({ index = '04', id = 'check' }: { index?: string; id?: string }) {
  const [form, setForm] = useState(initial)
  const [track, setTrack] = useState<Track>('B')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [reference, setReference] = useState<string | null>(null)

  const set = (k: keyof typeof initial) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.clientName.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please add your name, email and phone so we can reach you.')
      return
    }
    setSubmitting(true)
    try {
      const res = await submitPatentIntake({ ...form, track, jurisdiction: ['india'], hearAboutUs: 'Website — patentability check' })
      setReference(res.data.caseNumber)
      setForm(initial)
    } catch (err) {
      setError((err as ApiError).message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const field =
    'h-12 w-full rounded-lg border border-line bg-white px-4 text-[15px] text-ink placeholder:text-gray-400 transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary/10'
  const label = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/70'

  return (
    <section id={id} className="relative scroll-mt-24 overflow-hidden gradient-primary py-20 text-white md:py-28">
      <div aria-hidden className="bg-grid-light absolute inset-0" />
      <div aria-hidden className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent-500/10 blur-3xl" />

      <div className="container-custom relative grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            index={index}
            tone="dark"
            eyebrow="Free patentability check"
            title={
              <>
                Is your idea <em className="font-normal italic text-accent-300">patentable?</em>
              </>
            }
            lead="Send us a short summary. A patent professional reviews it and tells you honestly whether it is worth protecting, and how."
          />
          <Reveal delay={0.15}>
            <ul className="mt-10 space-y-4">
              {[
                'Reviewed by our patent team, usually within one business day',
                'A short summary is enough: keep the confidential details for later',
                'We sign an NDA before you share the full invention',
              ].map((t) => (
                <li key={t} className="flex gap-3 text-white/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-300/15 text-accent-300">
                    <Check size={13} strokeWidth={2.5} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-3xl bg-white p-6 text-ink shadow-large sm:p-10">
            {reference ? (
              <div className="py-8 text-center" role="status">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white ring-8 ring-accent-100">
                  <Check size={26} strokeWidth={2.5} />
                </span>
                <h3 className="mt-6 text-3xl font-medium">Thank you, we have it.</h3>
                <p className="mt-3 text-muted">Your reference number is</p>
                <p className="reg mt-1 text-xl font-medium text-primary">{reference}</p>
                <p className="mx-auto mt-4 max-w-sm text-sm text-muted">
                  A member of our patent team will contact you shortly with next steps.
                </p>
                <button type="button" onClick={() => setReference(null)} className="btn-secondary mt-8">
                  Submit another idea
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <div>
                  <p className="font-serif text-2xl font-medium">Tell us about your idea</p>
                  <p className="mt-1 text-sm text-muted">Takes about two minutes.</p>
                </div>

                <fieldset>
                  <legend className={label}>Where are you with it?</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { v: 'B', t: 'Ready invention', d: 'Worked out and documented' },
                        { v: 'A', t: 'Early idea', d: 'May need a prototype first' },
                      ] as const
                    ).map((o) => (
                      <label
                        key={o.v}
                        className={`cursor-pointer rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-500 ${
                          track === o.v ? 'border-primary bg-primary-50/60 ring-1 ring-primary' : 'border-line hover:border-primary/30'
                        }`}
                      >
                        <input
                          type="radio"
                          name="track"
                          value={o.v}
                          checked={track === o.v}
                          onChange={() => setTrack(o.v)}
                          className="sr-only"
                        />
                        <span className="block text-sm font-semibold">{o.t}</span>
                        <span className="mt-0.5 block text-xs text-muted">{o.d}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="pc-name" className={label}>Full name *</label>
                  <input id="pc-name" autoComplete="name" className={field} value={form.clientName} onChange={set('clientName')} />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pc-email" className={label}>Email *</label>
                    <input id="pc-email" type="email" autoComplete="email" className={field} value={form.email} onChange={set('email')} />
                  </div>
                  <div>
                    <label htmlFor="pc-phone" className={label}>Phone *</label>
                    <input id="pc-phone" type="tel" autoComplete="tel" className={field} value={form.phone} onChange={set('phone')} />
                  </div>
                </div>
                <div>
                  <label htmlFor="pc-title" className={label}>What is it called?</label>
                  <input
                    id="pc-title"
                    className={field}
                    placeholder="e.g. Self-cleaning water filter"
                    value={form.inventionTitle}
                    onChange={set('inventionTitle')}
                  />
                </div>
                <div>
                  <label htmlFor="pc-summary" className={label}>What problem does it solve?</label>
                  <textarea
                    id="pc-summary"
                    rows={3}
                    className={`${field} h-auto py-3`}
                    placeholder="Two or three sentences are enough."
                    value={form.inventionSummary}
                    onChange={set('inventionSummary')}
                  />
                </div>

                {error && (
                  <p role="alert" className="rounded-lg bg-danger-50 px-4 py-3 text-sm text-danger-700">
                    {error}
                  </p>
                )}

                <button type="submit" disabled={submitting} className="btn-primary w-full py-4">
                  {submitting ? 'Sending…' : 'Check my idea, free'} {!submitting && <ArrowRight size={16} />}
                </button>
                <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                  <Lock size={13} className="mt-0.5 shrink-0" />
                  <span>
                    Your details are kept confidential and used only to respond to you. See our{' '}
                    <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
                      privacy policy
                    </Link>
                    .
                  </span>
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
