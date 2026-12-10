import { FormEvent, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CalendarPlus, Check, Clock, Copy, Download, ExternalLink, Video, X } from 'lucide-react'
import { cancelBooking, ConsultationBooking, ConsultationSlot, getBookingDetails } from '../services/consultationService'
import { useToast } from '../context/ToastContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { formatClock, formatDay, googleCalendarUrl, icsDataUrl, IST_LABEL, slotDay, visitorTime } from '../utils/consultation'

const EASE = [0.22, 1, 0.36, 1] as const

export default function ConsultationConfirmation() {
  const { bookingId } = useParams<{ bookingId: string }>()
  const navigate = useNavigate()
  const { showSuccess, showError } = useToast()
  const [booking, setBooking] = useState<ConsultationBooking | null>(null)
  const [loading, setLoading] = useState(true)
  const [cancelOpen, setCancelOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  usePageMeta(booking?.status === 'cancelled' ? 'Booking cancelled' : 'Consultation booked')

  useEffect(() => {
    if (!bookingId) {
      setLoading(false)
      return
    }
    let alive = true
    setLoading(true)
    getBookingDetails(bookingId)
      .then((res) => alive && setBooking(res.data))
      .catch((err) => alive && showError(err?.message || 'Unable to load booking details'))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookingId])

  const slot = booking && typeof booking.slotId === 'object' ? (booking.slotId as ConsultationSlot) : null

  if (loading) {
    return (
      <section className="bg-paper py-24">
        <div className="container-custom max-w-4xl">
          <div className="mx-auto h-16 w-16 animate-pulse rounded-full bg-paper-deep" />
          <div className="mx-auto mt-6 h-10 w-2/3 animate-pulse rounded bg-paper-deep" />
          <div className="mt-10 h-72 animate-pulse rounded-[1.75rem] bg-paper-deep" />
        </div>
      </section>
    )
  }

  if (!booking || !slot) {
    return (
      <section className="bg-paper py-24 md:py-32">
        <div className="container-custom max-w-xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Booking not found</p>
          <h1 className="mt-4 text-4xl font-medium text-ink">We couldn’t find that booking.</h1>
          <p className="mt-4 text-muted">The link may be incomplete, or the booking may have been removed.</p>
          <Link to="/consultation" className="btn-primary mt-8">
            Book a consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    )
  }

  const status = booking.status
  const active = status === 'confirmed' || status === 'pending'
  const firstName = booking.userName
    .trim()
    .replace(/^(dr|mr|mrs|ms|miss|prof)\.?\s+/i, '')
    .split(/\s+/)[0]
    .replace(/[.,]+$/, '')
  const day = slotDay(slot)
  const local = visitorTime(slot, slot.startTime)

  const header =
    status === 'cancelled'
      ? { eyebrow: 'Booking cancelled', title: <>This booking was <em className="font-normal italic text-accent-600">cancelled.</em></>, lead: 'If you’d still like to talk, choose a new time below.' }
      : status === 'completed'
        ? {
            eyebrow: 'Consultation completed',
            title: firstName ? <>Thank you, <em className="font-normal italic text-accent-600">{firstName}.</em></> : <>Thank <em className="font-normal italic text-accent-600">you.</em></>,
            lead: 'We hope the conversation was useful. Reach out whenever you’re ready for the next step.',
          }
        : {
            eyebrow: status === 'pending' ? 'Booking received' : 'Booking confirmed',
            title: firstName ? (
              <>
                You’re booked in, <em className="font-normal italic text-accent-600">{firstName}.</em>
              </>
            ) : (
              <>
                You’re <em className="font-normal italic text-accent-600">booked in.</em>
              </>
            ),
            lead: `We look forward to speaking with you on ${formatDay(day)} at ${formatClock(slot.startTime)} ${IST_LABEL}${local ? ` (${local} your time)` : ''}.`,
          }

  const copyLink = async () => {
    if (!booking.meetingLink) return
    try {
      await navigator.clipboard.writeText(booking.meetingLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showError('Couldn’t copy the link. Please copy it manually.')
    }
  }

  return (
    <section className="relative overflow-hidden bg-paper">
      <div aria-hidden className="bg-grid absolute inset-0" />
      <div className="container-custom relative max-w-5xl py-14 md:py-20">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }} className="text-center">
          <span
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ring-8 ${
              status === 'cancelled' ? 'bg-ink/70 text-white ring-ink/10' : 'bg-accent-500 text-white ring-accent-100'
            }`}
          >
            {status === 'cancelled' ? <X size={28} strokeWidth={2.5} /> : <Check size={30} strokeWidth={2.5} />}
          </span>
          <p className="eyebrow mt-8 justify-center">{header.eyebrow}</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-[2.5rem] font-medium leading-[1.05] tracking-[-0.015em] text-ink sm:text-6xl">{header.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">{header.lead}</p>
        </motion.div>

        {/* Details card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mt-12 overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-paper"
        >
          <div className="grid md:grid-cols-[1.25fr_1fr]">
            <div className="p-7 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">When</p>
              <p className={`mt-3 font-serif text-3xl font-medium leading-tight ${status === 'cancelled' ? 'text-ink/40 line-through' : 'text-ink'}`}>
                {formatDay(day)}
              </p>
              <p className="mt-3 flex items-center gap-2 text-lg text-ink">
                <Clock size={17} className="text-accent-600" />
                {formatClock(slot.startTime)} – {formatClock(slot.endTime)} {IST_LABEL}
              </p>
              {local && <p className="mt-1 pl-[1.6rem] text-muted">{local} your time</p>}
              <p className="mt-2 flex items-center gap-2 text-muted">
                <Video size={17} className="text-accent-600" />
                {slot.duration ? `${slot.duration} minutes · ` : ''}Google Meet video call
              </p>

              {active && booking.meetingLink && (
                <div className="mt-8 border-t border-line pt-8">
                  <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Video call link</p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <a href={booking.meetingLink} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3.5">
                      Join Google Meet <ExternalLink size={15} />
                    </a>
                    <button type="button" onClick={copyLink} className="btn-secondary px-6 py-3.5">
                      {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied' : 'Copy link'}
                    </button>
                  </div>
                  <p className="mt-3 break-all font-mono text-xs text-muted">{booking.meetingLink}</p>
                </div>
              )}

              {active && !booking.meetingLink && (
                <div className="mt-8 border-t border-line pt-8">
                  <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Video call link</p>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">
                    Our team will add the Google Meet link to this page before your call. Bookmark this page so you can find it
                    again.
                  </p>
                </div>
              )}

              {active && (
                <div className="mt-8 border-t border-line pt-8">
                  <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Add to your calendar</p>
                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                    <a
                      href={googleCalendarUrl(slot, booking.meetingLink)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
                    >
                      <CalendarPlus size={16} /> Google Calendar
                    </a>
                    <a
                      href={icsDataUrl(slot, booking._id, booking.meetingLink)}
                      download="euproximax-consultation.ics"
                      className="inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
                    >
                      <Download size={16} /> Apple / Outlook (.ics)
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-line bg-paper/50 p-7 sm:p-10 md:border-l md:border-t-0">
              <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Your details</p>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ['Name', booking.userName],
                  ['Email', booking.userEmail],
                  ['Phone', booking.userPhone],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-muted">{k}</dt>
                    <dd className="mt-0.5 break-words font-medium text-ink">{v}</dd>
                  </div>
                ))}
                {booking.message && (
                  <div>
                    <dt className="text-muted">Your note</dt>
                    <dd className="mt-0.5 whitespace-pre-wrap leading-relaxed text-ink">{booking.message}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-7 py-4 sm:px-10">
            <p className="font-mono text-[11px] uppercase tracking-registry text-muted">
              Booking reference <span className="text-ink">#{booking._id.slice(-8).toUpperCase()}</span>
            </p>
            <StatusPill status={status} />
          </div>
        </motion.div>

        {/* Next steps + actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="mt-12 grid gap-10 md:grid-cols-[1.25fr_1fr]"
        >
          {active ? (
            <div>
              <h2 className="text-2xl font-medium text-ink">Before the call</h2>
              <ol className="mt-5 space-y-4">
                {[
                  booking.meetingLink
                    ? 'Join with the video call link above at your booked time.'
                    : 'Come back to this page before your call to find the video call link.',
                  'Have a short summary of your idea ready. Keep confidential details until an NDA is in place.',
                  'Need a different time? Cancel this booking and choose another slot.',
                ].map((t, i) => (
                  <li key={t} className="flex gap-4 text-muted">
                    <span className="tnum font-serif text-xl leading-none text-accent-500">{String(i + 1).padStart(2, '0')}</span>
                    <span className="leading-relaxed">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            <div />
          )}
          <div className="flex flex-col gap-3 md:items-end md:justify-end">
            <Link to="/consultation" className="btn-secondary w-full px-6 py-3.5 md:w-auto">
              {status === 'cancelled' ? 'Book a new time' : 'Book another consultation'} <ArrowRight size={16} />
            </Link>
            {active && (
              <button
                type="button"
                onClick={() => setCancelOpen(true)}
                className="px-2 py-2 text-sm font-medium text-danger-700 underline-offset-4 hover:underline"
              >
                Cancel this booking
              </button>
            )}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {cancelOpen && (
          <CancelDialog
            bookingEmail={booking.userEmail}
            onClose={() => setCancelOpen(false)}
            onConfirm={async (email) => {
              await cancelBooking(booking._id, { userEmail: email })
              showSuccess('Your booking has been cancelled')
              navigate('/consultation')
            }}
            onError={(msg) => showError(msg)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function StatusPill({ status }: { status: ConsultationBooking['status'] }) {
  const map = {
    confirmed: 'bg-success-50 text-success-700 ring-success-200',
    pending: 'bg-accent-50 text-accent-700 ring-accent-200',
    cancelled: 'bg-paper-deep text-ink/60 ring-line',
    completed: 'bg-primary-50 text-primary ring-primary-100',
  } as const
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${map[status]}`}>
      {status === 'confirmed' && <Check size={12} strokeWidth={3} />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function CancelDialog({
  bookingEmail,
  onClose,
  onConfirm,
  onError,
}: {
  bookingEmail: string
  onClose: () => void
  onConfirm: (email: string) => Promise<void>
  onError: (message: string) => void
}) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !busy && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [busy, onClose])

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (email.trim().toLowerCase() !== bookingEmail.trim().toLowerCase()) {
      setError('That email doesn’t match this booking.')
      return
    }
    setBusy(true)
    try {
      await onConfirm(email.trim())
    } catch (err) {
      onError((err as Error)?.message || 'Unable to cancel the booking. Please try again.')
      setBusy(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm"
      onClick={() => !busy && onClose()}
    >
      <motion.form
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-title"
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="w-full max-w-md rounded-[1.5rem] border border-line bg-white p-7 shadow-large"
      >
        <h2 id="cancel-title" className="text-2xl font-medium text-ink">
          Cancel this booking?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          To confirm, enter the email address you booked with. This can’t be undone, but you can always book a new time.
        </p>
        <label htmlFor="cancel-email" className="mt-6 block text-sm font-medium text-ink">
          Email address
        </label>
        <input
          id="cancel-email"
          type="email"
          autoFocus
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError(null)
          }}
          className={`mt-1.5 h-12 w-full rounded-xl border bg-white px-4 text-[15px] text-ink focus:outline-none focus:ring-4 ${
            error ? 'border-danger-500 focus:ring-danger-500/10' : 'border-line focus:border-primary-400 focus:ring-primary/10'
          }`}
        />
        {error && (
          <p role="alert" className="mt-1.5 text-sm text-danger-700">
            {error}
          </p>
        )}
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button type="button" onClick={onClose} disabled={busy} className="btn-secondary px-5 py-3">
            Keep booking
          </button>
          <button
            type="submit"
            disabled={busy || !email.trim()}
            className="btn px-5 py-3 bg-danger-500 text-white hover:bg-danger-700 disabled:opacity-50"
          >
            {busy ? 'Cancelling…' : 'Cancel booking'}
          </button>
        </div>
      </motion.form>
    </motion.div>
  )
}
