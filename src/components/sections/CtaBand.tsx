import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { CONTACT } from '../../content/site'
import { Reveal } from '../ui/Section'

/** Closing call to action, placed just above the footer. */
export default function CtaBand({
  title = (
    <>
      Your idea deserves <em className="font-normal italic text-accent-600">protection.</em>
    </>
  ),
  lead = 'Book a free consultation with our patent team, or start your application today.',
}: {
  title?: React.ReactNode
  lead?: string
}) {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="container-custom">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white px-6 py-14 text-center shadow-soft sm:px-12 md:py-20">
            <div aria-hidden className="bg-grid absolute inset-0" />
            <div className="relative mx-auto max-w-3xl">
              <h2 className="text-4xl font-medium leading-[1.08] text-ink md:text-6xl">{title}</h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{lead}</p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/consultation" className="btn-primary px-8 py-4">
                  Book a free consultation <ArrowRight size={16} />
                </Link>
                <a href={CONTACT.phoneHref} className="btn-secondary px-8 py-4">
                  <Phone size={15} /> {CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
