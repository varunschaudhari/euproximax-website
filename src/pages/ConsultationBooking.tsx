import { FormEvent, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  Lock,
  Mail,
  Phone,
  Video,
} from 'lucide-react'
import { bookConsultation, ConsultationSlot, getAvailableSlots } from '../services/consultationService'
import { useToast } from '../context/ToastContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { CONTACT } from '../content/site'
import {
  commonDuration,
  dayToDate,
  formatClock,
  formatDay,
  IST_LABEL,
  localDay,
  slotDay,
  visitorOnIST,
  visitorTime,
  visitorTimeZone,
} from '../utils/consultation'

const EASE = [0.22, 1, 0.36, 1] as const
const LIST_DAYS = 60

interface BookingFormData {
  userName: string
  userEmail: string
  userPhone: string
  message: string
}
type FormErrors = Partial<Record<keyof BookingFormData, string>>

const EMPTY_FORM: BookingFormData = { userName: '', userEmail: '', userPhone: '', message: '' }

function validateField(name: keyof BookingFormData, value: string): string | undefined {
  const v = value.trim()
  switch (name) {
    case 'userName':
      if (!v) return 'Please enter your full name'
      if (v.length < 2) return 'Name must be at least 2 characters'
      if (v.length > 100) return 'Name must not exceed 100 characters'
      if (!/^[\p{L}\p{M}\s.'’-]+$/u.test(v)) return 'Please use letters only (spaces, dots, hyphens and apostrophes are fine)'
      return undefined
    case 'userEmail':
      if (!v) return 'Please enter your email address'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Please enter a valid email address'
      return undefined
    case 'userPhone':
      if (!v) return 'Please enter a phone number'
      if (v.length < 5) return 'Phone number must be at least 5 characters'
      if (v.length > 20) return 'Phone number must not exceed 20 characters'
      if (!/^[\d\s\-+()]+$/.test(v)) return 'Please use digits, spaces and + ( ) - only'
      return undefined
    case 'message':
      if (v.length > 1000) return 'Message must not exceed 1000 characters'
      return undefined
  }
}

const addDays = (d: Date, n: number) => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}
const startOfWeek = (d: Date) => {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  x.setDate(x.getDate() - x.getDay())
  return x
}

export default function ConsultationBooking() {
  usePageMeta(
    'Book a free consultation',
    'Book a free video consultation with the EuProximaX patent team. Choose a time that suits you; times are shown in IST with your local time alongside.'
  )
  const navigate = useNavigate()
  const { showSuccess, showError } = useToast()

  const today = useMemo(() => {
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    return t
  }, [])
  const todayKey = localDay(today)

  const [view, setView] = useState<'list' | 'week'>('list')
  const [weekStart, setWeekStart] = useState(() => startOfWeek(addDays(today, 1)))
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDay, setSelectedDay] = useState<string | null>(null)
  const [slots, setSlots] = useState<ConsultationSlot[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  const [selectedSlot, setSelectedSlot] = useState<ConsultationSlot | null>(null)
  const [form, setForm] = useState<BookingFormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof BookingFormData, boolean>>>({})
  const [submitting, setSubmitting] = useState(false)

  // Load slots: the next 60 days for the list, or the visible week.
  // Dates are sent as the visitor's local calendar days (never via toISOString, which shifts them in IST).
  useEffect(() => {
    let alive = true
    const [start, end] =
      view === 'list' ? [localDay(addDays(today, 1)), localDay(addDays(today, LIST_DAYS))] : [localDay(weekStart), localDay(addDays(weekStart, 6))]
    setLoading(true)
    setLoadError(null)
    getAvailableSlots({ startDate: start, endDate: end })
      .then((res) => alive && setSlots(res.data || []))
      .catch((err) => {
        if (!alive) return
        setSlots([])
        setLoadError(err?.message || 'We couldn’t load the available times.')
      })
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [view, weekStart, today, reloadKey])

  const byDay = useMemo(() => {
    const map = new Map<string, ConsultationSlot[]>()
    for (const s of slots) {
      const k = slotDay(s)
      if (k < todayKey) continue
      map.set(k, [...(map.get(k) || []), s])
    }
    for (const list of map.values()) list.sort((a, b) => a.startTime.localeCompare(b.startTime))
    return new Map([...map.entries()].sort(([a], [b]) => a.localeCompare(b)))
  }, [slots, todayKey])

  const duration = useMemo(() => commonDuration(slots), [slots])
  const showLocal = !visitorOnIST()
  const tz = visitorTimeZone()

  const pickSlot = (slot: ConsultationSlot) => {
    setSelectedSlot(slot)
    setForm(EMPTY_FORM)
    setErrors({})
    setTouched({})
    window.scrollTo({ top: Math.max(0, (document.getElementById('booking')?.offsetTop || 0) - 90), behavior: 'smooth' })
  }

  const pickDay = (day: string) => {
    setSelectedDay(day)
    setView('list')
    setWeekStart(startOfWeek(dayToDate(day)))
  }

  const onChange = (name: keyof BookingFormData, value: string) => {
    setForm((f) => ({ ...f, [name]: value }))
    if (touched[name]) setErrors((e) => ({ ...e, [name]: validateField(name, value) }))
  }
  const onBlur = (name: keyof BookingFormData) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((e) => ({ ...e, [name]: validateField(name, form[name]) }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!selectedSlot) return
    const next: FormErrors = {
      userName: validateField('userName', form.userName),
      userEmail: validateField('userEmail', form.userEmail),
      userPhone: validateField('userPhone', form.userPhone),
      message: validateField('message', form.message),
    }
    setTouched({ userName: true, userEmail: true, userPhone: true, message: true })
    setErrors(next)
    if (Object.values(next).some(Boolean)) {
      showError('Please correct the highlighted fields')
      return
    }
    setSubmitting(true)
    try {
      const res = await bookConsultation({
        slotId: selectedSlot._id,
        userName: form.userName.trim(),
        userEmail: form.userEmail.trim(),
        userPhone: form.userPhone.trim(),
        message: form.message.trim() || undefined,
      })
      showSuccess('Your consultation is booked')
      navigate(`/consultation/confirmation/${res.data._id}`)
    } catch (err) {
      showError((err as Error)?.message || 'We couldn’t complete the booking. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const facts = [
    { icon: Video, title: duration ? `${duration}-minute video call` : 'Video call', text: 'On Google Meet. The link is shown on your booking page.' },
    { icon: Check, title: 'Free of charge', text: 'Talk through your idea and the options for protecting it.' },
    { icon: Lock, title: 'Confidential', text: 'Share only what you’re comfortable with. We sign an NDA before full disclosure.' },
    { icon: Globe2, title: `Times in ${IST_LABEL}`, text: showLocal ? 'Your local time is shown next to each slot.' : 'India Standard Time (GMT+5:30).' },
  ]

  return (
    <div>
      {/* ------------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative pb-10 pt-12 md:pb-14 md:pt-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="eyebrow flex items-center gap-3"
          >
            <span aria-hidden className="h-px w-8 bg-accent-500/60" />
            Free consultation
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="mt-5 max-w-3xl text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl"
          >
            Talk to our <em className="font-normal italic text-accent-600">patent team.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
          >
            Choose a time to talk about your invention: where it stands, how it can be protected and what the next steps would be.
          </motion.p>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
          >
            {facts.map((f) => (
              <div key={f.title} className="bg-white/80 p-5 backdrop-blur">
                <dt className="flex items-center gap-2.5 font-medium text-ink">
                  <f.icon size={16} className="text-accent-600" strokeWidth={2} /> {f.title}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Booking */}
      <section id="booking" className="bg-paper pb-20 md:pb-28">
        <div className="container-custom">
          <div className="grid overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-paper lg:grid-cols-[340px_1fr]">
            {/* Side panel */}
            <aside className="border-b border-line bg-paper/50 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <Steps step={selectedSlot ? 2 : 1} />

              {selectedSlot ? (
                <SlotSummary slot={selectedSlot} onChange={() => setSelectedSlot(null)} />
              ) : (
                <MonthCalendar
                  month={month}
                  onMonth={setMonth}
                  minDay={todayKey}
                  daysWithSlots={new Set(byDay.keys())}
                  selectedDay={selectedDay}
                  onPick={pickDay}
                />
              )}

              <p className="mt-8 flex gap-2.5 border-t border-line pt-6 text-xs leading-relaxed text-muted">
                <Globe2 size={14} className="mt-0.5 shrink-0 text-accent-600" />
                <span>
                  Times are in India Standard Time (IST, GMT+5:30).
                  {showLocal && tz && (
                    <>
                      {' '}
                      Your time zone: <span className="text-ink">{tz.replace(/_/g, ' ')}</span>.
                    </>
                  )}
                </span>
              </p>
            </aside>

            {/* Main panel */}
            <div className="min-w-0 p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {selectedSlot ? (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    noValidate
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSlot(null)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-muted transition hover:text-primary"
                    >
                      <ArrowLeft size={16} /> Choose a different time
                    </button>
                    <h2 className="mt-5 text-3xl font-medium text-ink sm:text-4xl">Your details</h2>
                    <p className="mt-2 text-muted">We’ll use these to confirm your booking and reach you if anything changes.</p>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                      <Field
                        id="userName"
                        label="Full name"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={form.userName}
                        error={touched.userName ? errors.userName : undefined}
                        onChange={(v) => onChange('userName', v)}
                        onBlur={() => onBlur('userName')}
                        className="sm:col-span-2"
                      />
                      <Field
                        id="userEmail"
                        type="email"
                        label="Email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.userEmail}
                        error={touched.userEmail ? errors.userEmail : undefined}
                        onChange={(v) => onChange('userEmail', v)}
                        onBlur={() => onBlur('userEmail')}
                      />
                      <Field
                        id="userPhone"
                        type="tel"
                        label="Phone"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        hint="Include your country code if you’re outside India."
                        value={form.userPhone}
                        error={touched.userPhone ? errors.userPhone : undefined}
                        onChange={(v) => onChange('userPhone', v)}
                        onBlur={() => onBlur('userPhone')}
                      />
                      <div className="sm:col-span-2">
                        <label htmlFor="message" className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-ink">
                          <span>
                            What would you like to discuss? <span className="font-normal text-muted">(optional)</span>
                          </span>
                          <span className={`tnum text-xs ${form.message.length > 950 ? 'text-danger-700' : 'text-muted'}`}>
                            {form.message.length}/1000
                          </span>
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          maxLength={1000}
                          value={form.message}
                          onChange={(e) => onChange('message', e.target.value)}
                          onBlur={() => onBlur('message')}
                          placeholder="A short note about your idea or your questions. Keep confidential details for the call."
                          className={`${inputClass(!!(touched.message && errors.message))} h-auto resize-none py-3`}
                        />
                        {touched.message && errors.message && <FieldError>{errors.message}</FieldError>}
                      </div>
                    </div>

                    <div className="mt-8 border-t border-line pt-8">
                      <button type="submit" disabled={submitting} className="btn-primary w-full py-4 text-[15px] sm:w-auto sm:px-10">
                        {submitting ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Booking…
                          </>
                        ) : (
                          <>
                            Confirm booking <ArrowRight size={16} />
                          </>
                        )}
                      </button>
                      <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted">
                        Your booking is confirmed straight away, with the details and video call link on the next page. By booking you agree to
                        our{' '}
                        <Link to="/terms" className="underline underline-offset-2 hover:text-ink">
                          terms
                        </Link>{' '}
                        and{' '}
                        <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
                          privacy policy
                        </Link>
                        .
                      </p>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="picker"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <h2 className="text-3xl font-medium text-ink sm:text-4xl">Choose a time</h2>
                      <div role="tablist" aria-label="View" className="inline-flex rounded-full border border-line bg-paper p-1 text-sm">
                        {(
                          [
                            ['list', 'Next available'],
                            ['week', 'By week'],
                          ] as const
                        ).map(([v, label]) => (
                          <button
                            key={v}
                            role="tab"
                            aria-selected={view === v}
                            onClick={() => {
                              setView(v)
                              if (v === 'week') setSelectedDay(null)
                            }}
                            className={`rounded-full px-4 py-1.5 font-medium transition ${
                              view === v ? 'bg-primary text-white shadow-soft' : 'text-muted hover:text-ink'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8">
                      {loading ? (
                        <SlotSkeleton />
                      ) : loadError ? (
                        <div className="rounded-2xl border border-line bg-paper p-8 text-center">
                          <AlertCircle className="mx-auto text-danger-700" size={28} />
                          <p className="mt-3 font-medium text-ink">We couldn’t load the available times.</p>
                          <p className="mt-1 text-sm text-muted">Please check your connection and try again.</p>
                          <button onClick={() => setReloadKey((k) => k + 1)} className="btn-secondary mt-6">
                            Try again
                          </button>
                        </div>
                      ) : view === 'week' ? (
                        <WeekView
                          weekStart={weekStart}
                          onWeek={(n) => setWeekStart((w) => addDays(w, n * 7))}
                          canGoBack={weekStart > startOfWeek(today)}
                          byDay={byDay}
                          todayKey={todayKey}
                          showLocal={showLocal}
                          onPick={pickSlot}
                        />
                      ) : selectedDay ? (
                        <DayList
                          day={selectedDay}
                          slots={byDay.get(selectedDay) || []}
                          showLocal={showLocal}
                          onPick={pickSlot}
                          onClear={() => setSelectedDay(null)}
                        />
                      ) : byDay.size === 0 ? (
                        <NoTimes />
                      ) : (
                        <div className="space-y-8">
                          {[...byDay.entries()].map(([day, list]) => (
                            <div key={day}>
                              <h3 className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-registry text-muted">
                                {formatDay(day)} <span aria-hidden className="h-px flex-1 bg-line" />
                              </h3>
                              <SlotGrid slots={list} showLocal={showLocal} onPick={pickSlot} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

/* -------------------------------------------------------------------------- Pieces */

function Steps({ step }: { step: 1 | 2 }) {
  const items = ['Choose a time', 'Your details', 'Confirmed']
  return (
    <ol className="mb-8 space-y-3">
      {items.map((label, i) => {
        const n = i + 1
        const done = n < step
        const active = n === step
        return (
          <li key={label} className="flex items-center gap-3 text-sm">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px] transition ${
                done ? 'bg-accent-500 text-white' : active ? 'bg-primary text-white' : 'border border-line bg-white text-muted'
              }`}
            >
              {done ? <Check size={14} strokeWidth={2.5} /> : String(n).padStart(2, '0')}
            </span>
            <span className={active ? 'font-medium text-ink' : 'text-muted'}>{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

function SlotSummary({ slot, onChange }: { slot: ConsultationSlot; onChange: () => void }) {
  const local = visitorTime(slot, slot.startTime)
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Your selected time</p>
      <p className="mt-3 font-serif text-2xl font-medium leading-snug text-ink">{formatDay(slotDay(slot))}</p>
      <p className="mt-2 flex items-center gap-2 text-ink">
        <Clock size={15} className="text-accent-600" />
        {formatClock(slot.startTime)} – {formatClock(slot.endTime)} {IST_LABEL}
      </p>
      {local && <p className="mt-1 pl-6 text-sm text-muted">{local} your time</p>}
      <p className="mt-2 flex items-center gap-2 text-sm text-muted">
        <Video size={15} className="text-accent-600" />
        {slot.duration ? `${slot.duration} minutes · ` : ''}Google Meet
      </p>
      <button type="button" onClick={onChange} className="mt-5 text-sm font-medium text-primary underline-offset-2 hover:underline">
        Change time
      </button>
    </div>
  )
}

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function MonthCalendar({
  month,
  onMonth,
  minDay,
  daysWithSlots,
  selectedDay,
  onPick,
}: {
  month: Date
  onMonth: (d: Date) => void
  minDay: string
  daysWithSlots: Set<string>
  selectedDay: string | null
  onPick: (day: string) => void
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const cells: (Date | null)[] = Array.from({ length: first.getDay() }, () => null)
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(month.getFullYear(), month.getMonth(), d))
  const canPrev = localDay(new Date(month.getFullYear(), month.getMonth(), 0)) >= minDay

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-serif text-xl font-medium text-ink">
          {month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
        </p>
        <div className="flex gap-1">
          <button
            type="button"
            aria-label="Previous month"
            disabled={!canPrev}
            onClick={() => onMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
            className="rounded-full p-1.5 text-muted transition hover:bg-white hover:text-ink disabled:opacity-30"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => onMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
            className="rounded-full p-1.5 text-muted transition hover:bg-white hover:text-ink"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 text-center font-mono text-[10.5px] text-muted">
        {DOW.map((d, i) => (
          <span key={i} className="py-1.5">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((date, i) => {
          if (!date) return <span key={i} />
          const key = localDay(date)
          const past = key < minDay
          const has = daysWithSlots.has(key)
          const selected = key === selectedDay
          const isToday = key === minDay
          return (
            <button
              key={i}
              type="button"
              disabled={past}
              onClick={() => onPick(key)}
              aria-label={`${date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}${has ? ', times available' : ''}`}
              aria-pressed={selected}
              className={`relative flex aspect-square items-center justify-center rounded-full text-sm transition ${
                selected
                  ? 'bg-primary font-medium text-white'
                  : past
                    ? 'cursor-not-allowed text-ink/25'
                    : has
                      ? 'font-medium text-ink hover:bg-accent-100'
                      : 'text-ink/60 hover:bg-white'
              } ${isToday && !selected ? 'ring-1 ring-line' : ''}`}
            >
              {date.getDate()}
              {has && !selected && <span aria-hidden className="absolute bottom-1 h-1 w-1 rounded-full bg-accent-500" />}
            </button>
          )
        })}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs text-muted">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-500" /> Times available
      </p>
    </div>
  )
}

function SlotButton({
  slot,
  showLocal,
  onPick,
  compact = false,
}: {
  slot: ConsultationSlot
  showLocal: boolean
  onPick: (s: ConsultationSlot) => void
  /** Narrow week columns: one line, local time as a tooltip. */
  compact?: boolean
}) {
  const local = showLocal ? visitorTime(slot, slot.startTime) : null
  return (
    <button
      type="button"
      onClick={() => onPick(slot)}
      title={local ? `${local} your time` : undefined}
      aria-label={`${formatDay(slotDay(slot))}, ${formatClock(slot.startTime)} ${IST_LABEL}${local ? `, ${local} your time` : ''}`}
      className={`group w-full rounded-xl border border-line bg-white text-center transition hover:-translate-y-0.5 hover:border-primary hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${
        compact ? 'px-1.5 py-2.5' : 'px-3 py-3'
      }`}
    >
      <span className={`tnum block whitespace-nowrap font-medium text-ink group-hover:text-primary ${compact ? 'text-[13px]' : ''}`}>
        {formatClock(slot.startTime)}
      </span>
      {local && !compact && <span className="mt-0.5 block text-[11px] leading-tight text-muted">{local}</span>}
    </button>
  )
}

function SlotGrid({ slots, showLocal, onPick }: { slots: ConsultationSlot[]; showLocal: boolean; onPick: (s: ConsultationSlot) => void }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {slots.map((s) => (
        <SlotButton key={s._id} slot={s} showLocal={showLocal} onPick={onPick} />
      ))}
    </div>
  )
}

function DayList({
  day,
  slots,
  showLocal,
  onPick,
  onClear,
}: {
  day: string
  slots: ConsultationSlot[]
  showLocal: boolean
  onPick: (s: ConsultationSlot) => void
  onClear: () => void
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl font-medium text-ink">{formatDay(day)}</h3>
        <button type="button" onClick={onClear} className="text-sm font-medium text-primary underline-offset-2 hover:underline">
          Show all available times
        </button>
      </div>
      {slots.length ? (
        <SlotGrid slots={slots} showLocal={showLocal} onPick={onPick} />
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-line bg-paper/60 px-6 py-8 text-center text-muted">
          No times are open on this day. Pick a day marked with a dot, or see all available times.
        </p>
      )}
    </div>
  )
}

function WeekView({
  weekStart,
  onWeek,
  canGoBack,
  byDay,
  todayKey,
  showLocal,
  onPick,
}: {
  weekStart: Date
  onWeek: (n: number) => void
  canGoBack: boolean
  byDay: Map<string, ConsultationSlot[]>
  todayKey: string
  showLocal: boolean
  onPick: (s: ConsultationSlot) => void
}) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const empty = days.every((d) => !(byDay.get(localDay(d)) || []).length)
  return (
    <div>
      <div className="flex items-center justify-between rounded-full border border-line bg-paper px-2 py-1.5">
        <button
          type="button"
          aria-label="Previous week"
          disabled={!canGoBack}
          onClick={() => onWeek(-1)}
          className="rounded-full p-1.5 text-muted transition hover:bg-white hover:text-ink disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm font-medium text-ink">
          {days[0].toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} –{' '}
          {days[6].toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
        </span>
        <button
          type="button"
          aria-label="Next week"
          onClick={() => onWeek(1)}
          className="rounded-full p-1.5 text-muted transition hover:bg-white hover:text-ink"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="mt-6 grid gap-3 lg:grid-cols-7">
        {days.map((d) => {
          const key = localDay(d)
          const list = byDay.get(key) || []
          const past = key < todayKey
          return (
            <div key={key} className="flex gap-4 border-b border-line pb-3 lg:flex-col lg:gap-2 lg:border-b-0 lg:pb-0">
              <div className={`w-14 shrink-0 text-center lg:w-auto lg:border-b lg:pb-2 ${key === todayKey ? 'lg:border-primary' : 'lg:border-line'}`}>
                <p className="font-mono text-[10.5px] uppercase tracking-registry text-muted">
                  {d.toLocaleDateString('en-GB', { weekday: 'short' })}
                </p>
                <p className={`tnum mt-0.5 font-serif text-xl ${past ? 'text-ink/30' : 'text-ink'}`}>{d.getDate()}</p>
              </div>
              <div className="flex flex-1 flex-wrap gap-2 lg:flex-col">
                {list.length && !past ? (
                  list.map((s) => (
                    <div key={s._id} className="w-[calc(50%-0.25rem)] sm:w-28 lg:w-full">
                      <SlotButton slot={s} showLocal={showLocal} onPick={onPick} compact />
                    </div>
                  ))
                ) : (
                  <span className="self-center text-sm text-ink/25 lg:self-auto lg:text-center">—</span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {empty && (
        <p className="mt-6 text-center text-sm text-muted">
          No times open this week.{' '}
          <button type="button" onClick={() => onWeek(1)} className="font-medium text-primary underline-offset-2 hover:underline">
            Try next week
          </button>
        </p>
      )}
    </div>
  )
}

function SlotSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading available times">
      {[0, 1].map((g) => (
        <div key={g}>
          <div className="h-3 w-48 animate-pulse rounded bg-paper-deep" />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-paper-deep" />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Shown when no consultation times are open: never a dead end. */
function NoTimes() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-paper/60 p-8 sm:p-10">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">No times open right now</p>
        <h3 className="mt-3 max-w-lg font-serif text-3xl font-medium leading-tight text-ink">
          We’d still like to hear from you.
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed text-muted">
          There are no consultation times open online at the moment. Call or email us to arrange a time, or send a short summary
          of your idea for a free patentability check.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={CONTACT.phoneHref} className="btn-primary px-6 py-3.5">
            <Phone size={16} /> {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Consultation request')}`} className="btn-secondary px-6 py-3.5">
            <Mail size={16} /> {CONTACT.email}
          </a>
          <Link to="/#check" className="inline-flex items-center gap-2 px-2 py-3.5 font-medium text-primary underline-offset-4 hover:underline sm:ml-2">
            Free patentability check <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}

const inputClass = (invalid: boolean) =>
  `h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-ink placeholder:text-ink/35 transition focus:outline-none focus:ring-4 ${
    invalid ? 'border-danger-500 focus:border-danger-500 focus:ring-danger-500/10' : 'border-line focus:border-primary-400 focus:ring-primary/10'
  }`

function FieldError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-sm text-danger-700">
      <AlertCircle size={14} className="shrink-0" /> {children}
    </p>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  hint,
  type = 'text',
  placeholder,
  autoComplete,
  className = '',
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  onBlur: () => void
  error?: string
  hint?: string
  type?: string
  placeholder?: string
  autoComplete?: string
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label} <span className="text-accent-600">*</span>
      </label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={inputClass(!!error)}
      />
      {error ? (
        <div id={`${id}-error`}>
          <FieldError>{error}</FieldError>
        </div>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
