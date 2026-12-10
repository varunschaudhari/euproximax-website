import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Plus } from 'lucide-react'
import { FAQS } from '../../content/site'
import { Reveal, SectionHeading } from '../ui/Section'

/** Frequently asked questions, as an accessible accordion. */
export default function FaqSection({
  index = '06',
  id = 'faq',
  bg = 'bg-white',
}: {
  index?: string
  id?: string
  bg?: string
}) {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id={id} className={`section-padding scroll-mt-24 ${bg}`}>
      <div className="container-custom grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            index={index}
            eyebrow="Questions"
            title="What inventors ask us first."
            lead="Straight answers to the questions we hear most often. If yours isn't here, we're happy to talk it through."
          />
          <Reveal delay={0.15} className="mt-8">
            <Link to="/consultation" className="btn-secondary">
              Book a free consultation <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {FAQS.map((item, i) => {
              const isOpen = open === i
              const panelId = `${baseId}-panel-${i}`
              const buttonId = `${baseId}-button-${i}`
              return (
                <li key={item.q}>
                  <h3 className="!font-sans !text-base">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span className="font-serif text-xl font-medium text-ink transition-colors group-hover:text-primary-600 md:text-[1.35rem]">
                        {item.q}
                      </span>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen ? 'rotate-45 border-accent-500 bg-accent-500 text-white' : 'border-line text-primary group-hover:border-primary/30'
                        }`}
                      >
                        <Plus size={16} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
