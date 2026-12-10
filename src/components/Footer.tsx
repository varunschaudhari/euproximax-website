import { Link } from 'react-router-dom'
import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT } from '../content/site'
import { ENGINEERING_SERVICES } from '../content/services'
import { handleImageError } from '../utils/imageErrorHandler'
import { useInsightsContent, visibleInsights } from '../hooks/useInsightsContent'

type FooterLink = { to: string; label: string; external?: boolean }

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Patents',
    links: [
      { to: '/services/patent', label: 'Patent filing' },
      { to: '/services/patent#journey', label: 'Filing journey' },
      { to: '/services/patent#fees', label: 'Fees' },
      { to: '/services/patent#check', label: 'Free patentability check' },
      { to: '/services/patent#faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Idea to market',
    links: ENGINEERING_SERVICES.map((s) => ({ to: s.path, label: s.name })),
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About us' },
      { to: '/story', label: 'Patent stories' },
      { to: '/blogs', label: 'Articles' },
      { to: '/event-gallery', label: 'Events' },
      { to: '/video-gallery', label: 'Videos' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Clients',
    links: [
      { to: '/consultation', label: 'Book a consultation' },
      { to: '/apply', label: 'Start an application' },
      { to: CONTACT.portalLogin, label: 'Client login', external: true },
    ],
  },
]

const LEGAL: FooterLink[] = [
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/refund-policy', label: 'Cancellation & refunds' },
  { to: '/shipping-policy', label: 'Delivery' },
]

export default function Footer() {
  const insightsContent = useInsightsContent()
  return (
    <footer className="mt-auto bg-primary-950 text-white/65">
      <div className="container-custom">
        <div className="grid gap-14 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Brand + contact */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="EuProximaX home" className="inline-block">
              <img
                src="/logo.png"
                alt="EuProximaX Innovation Services"
                className="h-16 w-auto object-contain"
                onError={handleImageError}
              />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed">
              Patent search, drafting and filing for inventors, startups and companies, with the engineering support
              to take an idea all the way to market.
            </p>

            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-3 hover:text-white">
                  <Mail size={15} className="text-accent-300" /> {CONTACT.email}
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} className="inline-flex items-center gap-3 hover:text-white">
                  <Phone size={15} className="text-accent-300" /> {CONTACT.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={15} className="mt-0.5 shrink-0 text-accent-300" />
                <address className="not-italic leading-relaxed">
                  {CONTACT.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </li>
            </ul>

            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
            >
              <Linkedin size={15} /> Follow us on LinkedIn
            </a>
          </div>

          {/* Link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[10px] uppercase tracking-registry text-accent-300">{col.title}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {visibleInsights(col.links, insightsContent).map((l) => (
                    <li key={l.to}>
                      {l.external ? (
                        <a href={l.to} className="inline-flex items-center gap-1 hover:text-white">
                          {l.label} <ArrowUpRight size={12} />
                        </a>
                      ) : (
                        <Link to={l.to} className="hover:text-white">
                          {l.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-xs md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} EuProximaX Innovation Services. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="pb-8 text-[11px] leading-relaxed text-white/40">
          The information on this website is general in nature and is not legal advice. Speak to us about your specific
          situation before acting on it.
        </p>
      </div>
    </footer>
  )
}
