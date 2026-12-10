import { ReactNode } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const

/** Fades and lifts its children into view once, as they scroll in. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Registry-style eyebrow: "§ 01 — Services" */
export function Eyebrow({ index, children, tone = 'light' }: { index?: string; children: ReactNode; tone?: 'light' | 'dark' }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${tone === 'dark' ? '!text-accent-300' : ''}`}>
      {index && (
        <>
          <span>§ {index}</span>
          <span aria-hidden className={`h-px w-8 ${tone === 'dark' ? 'bg-accent-300/50' : 'bg-accent-500/50'}`} />
        </>
      )}
      <span>{children}</span>
    </p>
  )
}

/** Standard section heading: eyebrow, serif title, optional lead paragraph. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'light',
  className = '',
}: {
  index?: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center [&_p.eyebrow]:justify-center' : 'max-w-2xl'} ${className}`}>
      <Eyebrow index={index} tone={tone}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`mt-5 text-[2.1rem] font-medium leading-[1.1] sm:text-5xl ${tone === 'dark' ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-5 text-lg leading-relaxed ${tone === 'dark' ? 'text-white/70' : 'text-muted'}`}>{lead}</p>
      )}
    </Reveal>
  )
}
