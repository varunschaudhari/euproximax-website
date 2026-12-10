import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ImagePlus, X } from 'lucide-react'
import { submitBlogProposal } from '../../services/blogService'
import { ApiError } from '../../utils/apiClient'
import { useToast } from '../../context/ToastContext'

const EMPTY = { name: '', email: '', title: '', summary: '', reference: '' }
const MAX_IMAGE = 5 * 1024 * 1024

const field =
  'w-full rounded-xl border border-line bg-white px-4 text-[15px] text-ink placeholder:text-ink/35 transition focus:border-primary-400 focus:outline-none focus:ring-4 focus:ring-primary/10'
const label = 'mb-1.5 block text-sm font-medium text-ink'

/** Guest-article submission (POST /blog/submissions), with an optional cover image. */
export default function SubmitArticleDialog({ onClose }: { onClose: () => void }) {
  const { showSuccess, showError } = useToast()
  const [form, setForm] = useState(EMPTY)
  const [cover, setCover] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const firstField = useRef<HTMLInputElement>(null)

  useEffect(() => {
    firstField.current?.focus()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && !submitting && onClose()
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, submitting])

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Please select a valid image file.')
    if (file.size > MAX_IMAGE) return setError('Image size must be less than 5MB.')
    setError(null)
    setCover(file)
    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result as string)
    reader.readAsDataURL(file)
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return
    if (!form.name.trim() || !form.email.trim() || !form.title.trim() || !form.summary.trim()) {
      setError('Please complete the required fields.')
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      await submitBlogProposal({
        name: form.name.trim(),
        email: form.email.trim(),
        title: form.title.trim(),
        summary: form.summary.trim(),
        reference: form.reference.trim() || undefined,
        coverImage: cover || undefined,
      })
      showSuccess('Thank you! Our editorial team will review your submission.')
      onClose()
    } catch (err) {
      const message = (err as ApiError).message || 'Unable to submit your article right now.'
      setError(message)
      showError(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={() => !submitting && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-article-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] border border-line bg-white p-7 shadow-large sm:rounded-[1.75rem] sm:p-9"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-muted transition hover:bg-paper hover:text-ink"
        >
          <X size={18} />
        </button>
        <p className="font-mono text-[11px] uppercase tracking-registry text-accent-600">Write for us</p>
        <h2 id="submit-article-title" className="mt-2 text-3xl font-medium text-ink">
          Share your article
        </h2>
        <p className="mt-2 text-muted">Send your story idea or draft. Our editorial team will get back to you within 2 business days.</p>

        <form onSubmit={onSubmit} noValidate className="mt-7 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="sa-name" className={label}>
                Full name <span className="text-accent-600">*</span>
              </label>
              <input ref={firstField} id="sa-name" name="name" autoComplete="name" value={form.name} onChange={onChange} placeholder="Your full name" className={`${field} h-12`} />
            </div>
            <div>
              <label htmlFor="sa-email" className={label}>
                Email <span className="text-accent-600">*</span>
              </label>
              <input id="sa-email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={`${field} h-12`} />
            </div>
          </div>
          <div>
            <label htmlFor="sa-title" className={label}>
              Article title <span className="text-accent-600">*</span>
            </label>
            <input id="sa-title" name="title" value={form.title} onChange={onChange} placeholder="e.g. Building a patent-first hardware startup" className={`${field} h-12`} />
          </div>
          <div>
            <label htmlFor="sa-summary" className={label}>
              Summary or abstract <span className="text-accent-600">*</span>
            </label>
            <textarea
              id="sa-summary"
              name="summary"
              rows={4}
              value={form.summary}
              onChange={onChange}
              placeholder="Describe the key insight, audience and outcome in 3–5 sentences."
              className={`${field} resize-none py-3`}
            />
          </div>
          <div>
            <label htmlFor="sa-reference" className={label}>
              Reference link <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id="sa-reference" name="reference" value={form.reference} onChange={onChange} placeholder="Link to a draft, portfolio or research" className={`${field} h-12`} />
          </div>
          <div>
            <span className={label}>
              Cover image <span className="font-normal text-muted">(optional)</span>
            </span>
            {preview ? (
              <div className="relative overflow-hidden rounded-xl border border-line">
                <img src={preview} alt="Cover preview" className="h-44 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setCover(null)
                    setPreview(null)
                  }}
                  aria-label="Remove image"
                  className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-ink shadow-soft hover:text-danger-700"
                >
                  <X size={15} />
                </button>
              </div>
            ) : (
              <label
                htmlFor="sa-image"
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-paper/40 px-4 py-4 text-sm text-muted transition hover:border-primary/40 hover:text-ink"
              >
                <ImagePlus size={17} className="text-accent-600" />
                <span>
                  <span className="font-medium text-primary">Choose an image</span> · JPEG, PNG, WEBP or GIF, up to 5 MB
                </span>
              </label>
            )}
            <input id="sa-image" type="file" accept="image/jpeg,image/jpg,image/png,image/webp,image/gif" onChange={onImage} className="sr-only" />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-danger-50 px-4 py-3 text-sm text-danger-700">
              {error}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} disabled={submitting} className="btn-secondary px-6 py-3">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn-primary px-6 py-3">
              {submitting ? 'Submitting…' : 'Submit article'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}
