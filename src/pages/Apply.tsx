import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Lock } from 'lucide-react'
import { submitPatentIntake, PatentIntakePayload } from '../services/patentIntakeService'
import { ApiError } from '../utils/apiClient'
import { usePageMeta } from '../hooks/usePageMeta'
import { CONTACT } from '../content/site'

const JURISDICTIONS = [
  { v: 'india', label: 'India' },
  { v: 'usa', label: 'United States' },
  { v: 'pct', label: 'PCT (international)' },
]

const NEXT_STEPS = [
  'We review your submission and contact you, usually within one business day.',
  'We sign an NDA, then discuss your invention in detail.',
  'You receive a fixed written quote before any work begins.',
]

export default function Apply() {
  usePageMeta('Start your patent application', 'Tell us about your invention and start your patent application with EuProximaX.')

  const [form, setForm] = useState<PatentIntakePayload>({
    clientName: '',
    email: '',
    phone: '',
    whatsapp: '',
    track: 'B',
    inventionTitle: '',
    inventionDomain: '',
    inventionSummary: '',
    jurisdiction: ['india'],
    hearAboutUs: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)

  const set = (k: keyof PatentIntakePayload, v: unknown) => setForm((f) => ({ ...f, [k]: v }))
  const toggleJur = (j: string) =>
    setForm((f) => {
      const cur = f.jurisdiction || []
      return { ...f, jurisdiction: cur.includes(j) ? cur.filter((x) => x !== j) : [...cur, j] }
    })

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.clientName || !form.email || !form.phone) {
      setError('Please provide your name, email and phone.')
      return
    }
    setSubmitting(true)
    try {
      const res = await submitPatentIntake(form)
      setDone(res.data.caseNumber)
    } catch (err) {
      setError((err as ApiError).message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const field =
    'h-12 w-full rounded-lg border border-line bg-white px-4 text-[15px] text-ink placeholder:text-gray-400 transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary/10'
  const lbl = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink/70'

  if (done) {
    return (
      <section className="relative overflow-hidden bg-paper py-24 md:py-32">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative">
          <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-10 text-center shadow-paper" role="status">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-500 text-white ring-8 ring-accent-100">
              <Check size={28} strokeWidth={2.5} />
            </span>
            <h1 className="mt-8 text-4xl font-medium text-ink md:text-5xl">Application received.</h1>
            <p className="mt-4 text-muted">Your reference number is</p>
            <p className="reg mt-1 text-2xl font-medium text-primary">{done}</p>
            <p className="mx-auto mt-6 max-w-sm text-muted">
              Our team will review your idea and contact you shortly with next steps.
            </p>
            <Link to="/" className="btn-secondary mt-10">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative overflow-hidden bg-paper py-16 md:py-24">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="container-custom relative grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-accent-500/60" />
            Start your application
          </p>
          <h1 className="mt-6 text-5xl font-medium leading-[1.05] tracking-[-0.02em] text-ink md:text-6xl">
            Protect your <em className="font-normal italic text-accent-600">invention.</em>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Tell us about your idea. We will guide you from the prior-art search, through filing, to grant.
          </p>

          <div className="mt-10 border-t border-line pt-8">
            <p className="font-mono text-[11px] uppercase tracking-registry text-muted">What happens next</p>
            <ol className="mt-5 space-y-5">
              {NEXT_STEPS.map((s, i) => (
                <li key={s} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-white font-mono text-xs text-primary">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pt-1 leading-relaxed text-ink/80">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-10 text-sm text-muted">
            Prefer to talk first?{' '}
            <a href={CONTACT.phoneHref} className="font-semibold text-primary hover:underline">
              {CONTACT.phone}
            </a>{' '}
            or{' '}
            <Link to="/consultation" className="font-semibold text-primary hover:underline">
              book a free consultation
            </Link>
            .
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-6 rounded-3xl border border-line bg-white p-6 shadow-paper sm:p-10">
          {error && (
            <p role="alert" className="rounded-lg bg-danger-50 px-4 py-3 text-sm text-danger-700">
              {error}
            </p>
          )}

          <fieldset>
            <legend className={lbl}>Which best describes your invention?</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  { v: 'B', t: 'Ready invention', d: 'Fully formed and documented' },
                  { v: 'A', t: 'Early idea', d: 'Needs a prototype first' },
                ] as const
              ).map((o) => (
                <label
                  key={o.v}
                  className={`cursor-pointer rounded-xl border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-500 ${
                    form.track === o.v ? 'border-primary bg-primary-50/60 ring-1 ring-primary' : 'border-line hover:border-primary/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="track"
                    value={o.v}
                    checked={form.track === o.v}
                    onChange={() => set('track', o.v)}
                    className="sr-only"
                  />
                  <span className="block font-semibold text-ink">{o.t}</span>
                  <span className="mt-0.5 block text-sm text-muted">{o.d}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="ap-name" className={lbl}>Full name *</label>
              <input id="ap-name" autoComplete="name" className={field} value={form.clientName} onChange={(e) => set('clientName', e.target.value)} />
            </div>
            <div>
              <label htmlFor="ap-email" className={lbl}>Email *</label>
              <input id="ap-email" type="email" autoComplete="email" className={field} value={form.email} onChange={(e) => set('email', e.target.value)} />
            </div>
            <div>
              <label htmlFor="ap-phone" className={lbl}>Phone *</label>
              <input id="ap-phone" type="tel" autoComplete="tel" className={field} value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </div>
            <div>
              <label htmlFor="ap-wa" className={lbl}>WhatsApp (optional)</label>
              <input id="ap-wa" type="tel" className={field} value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="ap-title" className={lbl}>Invention title</label>
              <input id="ap-title" className={field} value={form.inventionTitle} onChange={(e) => set('inventionTitle', e.target.value)} />
            </div>
            <div>
              <label htmlFor="ap-domain" className={lbl}>Field</label>
              <input
                id="ap-domain"
                className={field}
                value={form.inventionDomain}
                onChange={(e) => set('inventionDomain', e.target.value)}
                placeholder="e.g. mechanical, electronics"
              />
            </div>
          </div>

          <div>
            <label htmlFor="ap-summary" className={lbl}>Brief description</label>
            <textarea
              id="ap-summary"
              rows={4}
              className={`${field} h-auto py-3`}
              value={form.inventionSummary}
              onChange={(e) => set('inventionSummary', e.target.value)}
              placeholder="What problem does it solve? What makes it new? A short summary is enough for now."
            />
          </div>

          <fieldset>
            <legend className={lbl}>Where do you want protection?</legend>
            <div className="flex flex-wrap gap-2">
              {JURISDICTIONS.map((j) => {
                const on = (form.jurisdiction || []).includes(j.v)
                return (
                  <label
                    key={j.v}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent-500 has-[:focus-visible]:ring-offset-2 ${
                      on ? 'border-primary bg-primary text-white' : 'border-line text-ink hover:border-primary/30'
                    }`}
                  >
                    <input type="checkbox" checked={on} onChange={() => toggleJur(j.v)} className="sr-only" />
                    {on && <Check size={14} strokeWidth={2.5} />}
                    {j.label}
                  </label>
                )
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="ap-hear" className={lbl}>How did you hear about us? (optional)</label>
            <input id="ap-hear" className={field} value={form.hearAboutUs} onChange={(e) => set('hearAboutUs', e.target.value)} />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-4 text-[15px]">
            {submitting ? 'Submitting…' : 'Submit application'} {!submitting && <ArrowRight size={16} />}
          </button>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
            <Lock size={13} className="mt-0.5 shrink-0" />
            <span>
              Your details are kept confidential. See our{' '}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
                privacy policy
              </Link>
              .
            </span>
          </p>
        </form>
      </div>
    </section>
  )
}
