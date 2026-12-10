import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Check, Lock, Mail, MapPin, Paperclip, Phone, Send, X } from 'lucide-react'
import { submitContact } from '../services/contactService'
import { useToast } from '../context/ToastContext'
import { usePageMeta } from '../hooks/usePageMeta'
import { CONTACT } from '../content/site'

const EASE = [0.22, 1, 0.36, 1] as const
const MAX_FILE = 10 * 1024 * 1024
const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' }

/** value -> label sent to the CRM (values are also used by ?subject= links across the site) */
const SUBJECTS: Record<string, string> = {
  patent: 'Patent Services',
  design: 'Industrial Design',
  prototyping: 'Prototyping',
  electronic: 'Electronic Design',
  mechanical: 'Mechanical Design',
  packaging: 'Packaging Design',
  manufacturing: 'Manufacturing',
  general: 'General Inquiry',
}

const field =
  'h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink placeholder:text-ink/35 transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary/10'
const label = 'mb-1.5 block text-sm font-medium text-ink'

export default function Contact() {
  usePageMeta(
    'Contact us',
    'Contact EuProximaX about patent filing, design, prototyping or manufacturing. Email, phone, or send us a message with an attachment.'
  )
  const [searchParams] = useSearchParams()
  const { showSuccess, showError } = useToast()
  const [form, setForm] = useState(EMPTY)
  const [file, setFile] = useState<File | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)

  // Pre-fill the subject from ?subject= links
  useEffect(() => {
    const subject = searchParams.get('subject')
    if (subject && SUBJECTS[subject]) {
      setForm((f) => ({
        ...f,
        subject,
        message:
          subject === 'patent' && !f.message
            ? 'I am interested in patent registration services. Please provide more information about the process, timeline, and pricing.'
            : f.message,
      }))
    }
  }, [searchParams])

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null
    if (f && f.size > MAX_FILE) {
      showError('File size exceeds 10MB limit. Please choose a smaller file.')
      e.target.value = ''
      setFile(null)
      return
    }
    setFile(f)
  }

  const clearFile = () => {
    setFile(null)
    if (fileInput.current) fileInput.current.value = ''
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (file && file.size > MAX_FILE) {
      showError('File size exceeds 10MB limit. Please choose a smaller file.')
      return
    }
    setSubmitting(true)
    try {
      const response = await submitContact({ ...form, subject: SUBJECTS[form.subject] || form.subject, file: file || undefined })
      showSuccess(response.message || 'Thank you! We have received your enquiry.')
      setSentTo(form.email)
      setForm(EMPTY)
      clearFile()
    } catch (error: any) {
      let message = 'Unable to submit your enquiry right now.'
      if (error?.errors?.length) message = error.errors[0].msg || error.errors[0].message || message
      else if (error?.message) message = error.message

      const network =
        error?.status === 0 ||
        ['Failed to fetch', 'Network error', 'load failed', 'load error'].some((s) => error?.message?.includes(s))
      if (network) {
        message = file
          ? 'File upload failed. Please check your connection and try again. If the file is large, it may take longer to upload.'
          : 'Network error. Please check your connection and try again.'
      }
      if (error?.status >= 500) {
        message = file
          ? 'Server error while uploading the file. Please try again later or send without attachment.'
          : 'Server error. Please try again later.'
      }
      if (error?.message?.includes('timeout') || error?.name === 'TimeoutError') {
        message = 'Upload timed out. Please try again with a smaller file or check your connection.'
      }
      showError(message)
    } finally {
      setSubmitting(false)
    }
  }

  const channels = [
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: 'Phone', value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: MapPin, label: 'Office', value: CONTACT.addressLines.join(', '), href: null },
  ]

  return (
    <div>
      {/* ------------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div className="container-custom relative pb-12 pt-12 md:pb-16 md:pt-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="eyebrow flex items-center gap-3"
          >
            <span aria-hidden className="h-px w-8 bg-accent-500/60" />
            Contact
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.06, ease: EASE }}
            className="mt-5 max-w-3xl text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl"
          >
            Let’s talk about <em className="font-normal italic text-accent-600">your idea.</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: EASE }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
          >
            Questions about patents, design, prototyping or manufacturing: send us a message, call, or email. For a proper conversation
            about your invention,{' '}
            <Link to="/consultation" className="text-primary underline underline-offset-4 hover:text-primary-700">
              book a free consultation
            </Link>
            .
          </motion.p>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Channels + form */}
      <section className="bg-paper pb-20 md:pb-28">
        <div className="container-custom grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Channels */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
            className="space-y-6"
          >
            <div className="rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Reach us directly</p>
              <ul className="mt-5 divide-y divide-line">
                {channels.map((c) => {
                  const inner = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper text-accent-600 ring-1 ring-line">
                        <c.icon size={18} strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-muted">{c.label}</span>
                        <span className="mt-0.5 block break-words text-[15px] font-medium leading-snug text-ink">{c.value}</span>
                      </span>
                    </>
                  )
                  return (
                    <li key={c.label} className="py-4 first:pt-0 last:pb-0">
                      {c.href ? (
                        <a href={c.href} className="group flex items-center gap-4 transition hover:[&_span.block:last-child]:text-primary">
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4">{inner}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <Link
                to="/consultation"
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-5 transition hover:border-primary/25 hover:shadow-soft"
              >
                <ArrowUpRight size={18} className="self-end text-muted transition group-hover:text-primary" />
                <span>
                  <span className="block font-serif text-lg font-medium text-ink">Free consultation</span>
                  <span className="mt-1 block text-sm text-muted">Video call with our patent team</span>
                </span>
              </Link>
              <a
                href={CONTACT.portalLogin}
                className="group flex flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-5 transition hover:border-primary/25 hover:shadow-soft"
              >
                <ArrowUpRight size={18} className="self-end text-muted transition group-hover:text-primary" />
                <span>
                  <span className="block font-serif text-lg font-medium text-ink">Existing client?</span>
                  <span className="mt-1 block text-sm text-muted">Log in to track your case</span>
                </span>
              </a>
            </div>

            <p className="flex gap-2.5 px-1 text-sm leading-relaxed text-muted">
              <Lock size={15} className="mt-0.5 shrink-0 text-accent-600" />
              Keep the confidential details of your invention for later: we sign an NDA before you share them.
            </p>
          </motion.aside>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="rounded-[1.75rem] border border-line bg-white p-7 shadow-paper sm:p-10"
          >
            {sentTo ? (
              <div className="py-10 text-center" role="status">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-500 text-white ring-8 ring-accent-100">
                  <Check size={26} strokeWidth={2.5} />
                </span>
                <h2 className="mt-7 text-3xl font-medium text-ink">Thank you, we have your message.</h2>
                <p className="mx-auto mt-3 max-w-sm text-muted">
                  We’ll get back to you within 24 hours{sentTo ? ` at ${sentTo}` : ''}.
                </p>
                <button type="button" onClick={() => setSentTo(null)} className="btn-secondary mt-8">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div>
                  <h2 className="text-3xl font-medium text-ink">Send us a message</h2>
                  <p className="mt-1.5 text-muted">We’ll get back to you within 24 hours.</p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={label}>
                      Full name <span className="text-accent-600">*</span>
                    </label>
                    <input id="name" name="name" required autoComplete="name" value={form.name} onChange={onChange} placeholder="Your full name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="email" className={label}>
                      Email <span className="text-accent-600">*</span>
                    </label>
                    <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={field} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={label}>
                      Phone <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} placeholder="+91 98765 43210" className={field} />
                  </div>
                  <div>
                    <label htmlFor="subject" className={label}>
                      Subject <span className="text-accent-600">*</span>
                    </label>
                    <select id="subject" name="subject" required value={form.subject} onChange={onChange} className={`${field} pr-10`}>
                      <option value="">Select a subject</option>
                      {Object.entries(SUBJECTS).map(([v, l]) => (
                        <option key={v} value={v}>
                          {l === 'General Inquiry' ? 'General enquiry' : l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={label}>
                    Message <span className="text-accent-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={onChange}
                    placeholder="Tell us about your project or question."
                    className={`${field} h-auto resize-none py-3`}
                  />
                </div>

                <div>
                  <span className={label}>
                    Attachment <span className="font-normal text-muted">(optional)</span>
                  </span>
                  {file ? (
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-paper/60 px-4 py-3">
                      <Paperclip size={16} className="shrink-0 text-accent-600" />
                      <span className="min-w-0 flex-1 truncate text-sm text-ink">{file.name}</span>
                      <span className="tnum shrink-0 text-xs text-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                      <button type="button" onClick={clearFile} aria-label="Remove attachment" className="rounded-full p-1 text-muted hover:bg-white hover:text-danger-700">
                        <X size={15} />
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="file"
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-paper/40 px-4 py-4 text-sm text-muted transition hover:border-primary/40 hover:text-ink"
                    >
                      <Paperclip size={16} className="text-accent-600" />
                      <span>
                        <span className="font-medium text-primary">Choose a file</span> · PDF, Office documents, images or archives, up to 10 MB
                      </span>
                    </label>
                  )}
                  <input
                    ref={fileInput}
                    id="file"
                    name="file"
                    type="file"
                    onChange={onFile}
                    className="sr-only"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif,.webp,.zip,.rar,.7z"
                  />
                </div>

                <div className="border-t border-line pt-6">
                  <button type="submit" disabled={submitting} className="btn-primary w-full py-4 text-[15px] sm:w-auto sm:px-10">
                    {submitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message <Send size={16} />
                      </>
                    )}
                  </button>
                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    We use your details only to reply to you. See our{' '}
                    <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
                      privacy policy
                    </Link>
                    . Prefer to talk?{' '}
                    <Link to="/consultation" className="inline-flex items-center gap-1 text-primary hover:underline">
                      Book a call <ArrowRight size={12} />
                    </Link>
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
