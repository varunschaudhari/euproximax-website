import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react'
import { CONTACT } from '../content/site'
import { ENGINEERING_SERVICES, PATENT_SERVICE_LINK } from '../content/services'
import { useInsightsContent, visibleInsights } from '../hooks/useInsightsContent'

type MenuId = 'services' | 'insights'

const INSIGHTS = [
  { to: '/blogs', name: 'Articles', short: 'Notes on patents and innovation' },
  { to: '/story', name: 'Patent stories', short: 'Why protecting early pays off' },
  { to: '/event-gallery', name: 'Events', short: 'Workshops, talks and meet-ups' },
  { to: '/video-gallery', name: 'Videos', short: 'Explainers and recordings' },
]

const linkBase = 'relative rounded-md px-3 py-2 text-[15px] font-medium transition-colors'

function TopLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) => `${linkBase} ${isActive ? 'text-ink' : 'text-ink/70 hover:text-ink'}`}
    >
      {({ isActive }) => (
        <>
          {children}
          {isActive && <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-px bg-accent-500" />}
        </>
      )}
    </NavLink>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menu, setMenu] = useState<MenuId | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<number>()
  const location = useLocation()
  const insightsContent = useInsightsContent()

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false)
    setMenu(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(null)
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const openMenu = (id: MenuId) => {
    window.clearTimeout(closeTimer.current)
    setMenu(id)
  }
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMenu(null), 120)
  }

  const servicesActive = location.pathname.startsWith('/services') && location.pathname !== PATENT_SERVICE_LINK.path
  const insights = visibleInsights(INSIGHTS, insightsContent)
  const insightsActive = INSIGHTS.some((i) => location.pathname.startsWith(i.to))

  const dropdownTrigger = (id: MenuId, label: string, active: boolean) => (
    <button
      type="button"
      aria-expanded={menu === id}
      aria-haspopup="true"
      aria-controls={`menu-${id}`}
      onClick={() => setMenu(menu === id ? null : id)}
      className={`${linkBase} inline-flex items-center gap-1 ${active || menu === id ? 'text-ink' : 'text-ink/70 hover:text-ink'}`}
    >
      {label}
      <ChevronDown size={15} className={`transition-transform ${menu === id ? 'rotate-180' : ''}`} />
      {active && <span aria-hidden className="absolute inset-x-3 -bottom-0.5 h-px bg-accent-500" />}
    </button>
  )

  const panelMotion = {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 8 },
    transition: { duration: 0.18 },
  }

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-primary-950 text-white/70 lg:block">
        <div className="container-custom flex h-9 items-center justify-between text-xs">
          <p className="font-mono text-[10px] uppercase tracking-registry text-white/50">
            Patent filing · India · United States · PCT
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail size={12} /> {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone size={12} /> {CONTACT.phone}
            </a>
            <a
              href={CONTACT.portalLogin}
              className="inline-flex items-center gap-1 font-medium text-accent-300 hover:text-accent-200"
            >
              Client login <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled || mobileOpen ? 'border-line bg-paper/90 shadow-soft backdrop-blur-xl' : 'border-transparent bg-paper'
        }`}
      >
        <nav aria-label="Main" className="container-custom flex h-20 items-center justify-between gap-6">
          <Link to="/" className="shrink-0" aria-label="EuProximaX home">
            <img src="/logo.png" alt="EuProximaX Innovation Services" className="h-12 w-auto object-contain lg:h-14" />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            <li>
              <TopLink to={PATENT_SERVICE_LINK.path}>Patent filing</TopLink>
            </li>

            <li className="relative" onMouseEnter={() => openMenu('services')} onMouseLeave={scheduleClose}>
              {dropdownTrigger('services', 'Services', servicesActive)}
              <AnimatePresence>
                {menu === 'services' && (
                  <motion.div
                    id="menu-services"
                    {...panelMotion}
                    className="absolute left-0 top-full w-[720px] pt-3"
                  >
                    <div className="grid grid-cols-[260px_1fr] overflow-hidden rounded-2xl border border-line bg-white shadow-large">
                      <Link
                        to={PATENT_SERVICE_LINK.path}
                        className="group relative flex flex-col justify-between overflow-hidden gradient-primary p-6 text-white"
                      >
                        <div aria-hidden className="bg-grid-light absolute inset-0" />
                        <div className="relative">
                          <p className="font-mono text-[10px] uppercase tracking-registry text-accent-300">Our core practice</p>
                          <p className="mt-3 font-serif text-2xl leading-tight">Patent research &amp; protection</p>
                          <p className="mt-2 text-sm text-white/65">{PATENT_SERVICE_LINK.short}</p>
                        </div>
                        <span className="relative mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300">
                          Explore <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                      <div className="p-4">
                        <p className="px-3 pb-2 pt-1 font-mono text-[10px] uppercase tracking-registry text-muted">
                          From idea to market
                        </p>
                        <ul className="grid grid-cols-2 gap-1">
                          {ENGINEERING_SERVICES.map((s) => (
                            <li key={s.path}>
                              <Link to={s.path} className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-paper">
                                <s.icon size={18} className="mt-0.5 shrink-0 text-primary-400 group-hover:text-accent-500" />
                                <span>
                                  <span className="block text-sm font-semibold text-ink">{s.name}</span>
                                  <span className="mt-0.5 block text-xs leading-snug text-muted">{s.short}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link
                          to="/services"
                          className="mx-3 mt-2 flex items-center justify-between border-t border-line pt-3 text-sm font-semibold text-primary hover:text-primary-600"
                        >
                          All services <ArrowRight size={15} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li>
              <TopLink to="/about">About</TopLink>
            </li>

            <li className="relative" onMouseEnter={() => openMenu('insights')} onMouseLeave={scheduleClose}>
              {dropdownTrigger('insights', 'Insights', insightsActive)}
              <AnimatePresence>
                {menu === 'insights' && (
                  <motion.div id="menu-insights" {...panelMotion} className="absolute left-0 top-full w-[320px] pt-3">
                    <ul className="rounded-2xl border border-line bg-white p-2 shadow-large">
                      {insights.map((i) => (
                        <li key={i.to}>
                          <Link to={i.to} className="block rounded-xl p-3 transition-colors hover:bg-paper">
                            <span className="block text-sm font-semibold text-ink">{i.name}</span>
                            <span className="mt-0.5 block text-xs text-muted">{i.short}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li>
              <TopLink to="/contact">Contact</TopLink>
            </li>
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/consultation" className="rounded-md px-3 py-2 text-[15px] font-medium text-ink/80 hover:text-ink">
              Free consultation
            </Link>
            <Link to="/apply" className="btn-primary py-2.5">
              Start application
            </Link>
          </div>

          <button
            type="button"
            className="-mr-2 rounded-lg p-2 text-ink lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto border-t border-line bg-paper lg:hidden"
            >
              <div className="container-custom space-y-8 py-8">
                <Link
                  to={PATENT_SERVICE_LINK.path}
                  className="block rounded-2xl gradient-primary p-5 text-white"
                >
                  <p className="font-mono text-[10px] uppercase tracking-registry text-accent-300">Our core practice</p>
                  <p className="mt-2 font-serif text-2xl">Patent filing</p>
                  <p className="mt-1 text-sm text-white/65">{PATENT_SERVICE_LINK.short}</p>
                </Link>

                <div>
                  <p className="eyebrow">From idea to market</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {ENGINEERING_SERVICES.map((s) => (
                      <li key={s.path}>
                        <Link to={s.path} className="flex items-center justify-between py-3.5 text-ink">
                          {s.name} <ArrowRight size={15} className="text-muted" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="eyebrow">Company</p>
                  <ul className="mt-3 divide-y divide-line border-y border-line">
                    {[{ to: '/about', name: 'About' }, ...insights, { to: '/contact', name: 'Contact' }].map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} className="flex items-center justify-between py-3.5 text-ink">
                          {l.name} <ArrowRight size={15} className="text-muted" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-3">
                  <Link to="/apply" className="btn-primary py-4">
                    Start application
                  </Link>
                  <Link to="/consultation" className="btn-secondary py-4">
                    Book a free consultation
                  </Link>
                  <a href={CONTACT.portalLogin} className="py-2 text-center text-sm font-medium text-primary">
                    Client login
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
