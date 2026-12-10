/**
 * Site content — the single place for facts shown on the public website.
 *
 * Edit here, not in the page components. Anything legal or numeric (fees, timelines,
 * statutory periods) should be confirmed by the patent attorney before publishing.
 */

export const CONTACT = {
  email: 'contact@euproximax.com',
  phone: '+91 92705 36828',
  phoneHref: 'tel:+919270536828',
  addressLines: ['Keshav Nagar, Behind Philosophy Center', 'Keshav Nagar (Rural), Amalner', 'Jalgaon 425401, Maharashtra, India'],
  linkedin: 'https://www.linkedin.com/company/euproximax/',
  /** Client portal (served by the admin app). */
  portalLogin: 'https://admin.euproximax.com/login',
}

/** Headline figures. Confirmed accurate by the business (Dec 2026). */
export const STATS = [
  { value: '1000+', label: 'Patents filed' },
  { value: '500+', label: 'Clients served' },
  { value: '50+', label: 'Countries served' },
]

/** Where we file. Matches the jurisdictions offered on the application form. */
export const JURISDICTIONS = ['India', 'United States', 'PCT (international)']

// ---------------------------------------------------------------------------------------
// Social proof. Sections that use these stay hidden until the arrays have entries.
// ---------------------------------------------------------------------------------------

export interface Testimonial {
  quote: string
  name: string
  role?: string
  company?: string
  /** Optional photo path under /public, e.g. '/testimonials/name.jpg' */
  photo?: string
}

/** Real client testimonials only — add with the client's permission. */
export const TESTIMONIALS: Testimonial[] = []

export interface ClientLogo {
  name: string
  /** Logo path under /public, e.g. '/clients/acme.svg'. Prefer SVG or transparent PNG. */
  src: string
}

/** Clients who have agreed to be shown publicly. */
export const CLIENT_LOGOS: ClientLogo[] = []

// ---------------------------------------------------------------------------------------
// Fee packages
// ---------------------------------------------------------------------------------------

export interface FeePackage {
  id: string
  name: string
  tagline: string
  /** Professional fee in INR, excluding GST and official fees. null = shown as "Fixed quote". */
  priceFrom: number | null
  features: string[]
  featured?: boolean
}

export const FEE_PACKAGES: FeePackage[] = [
  {
    id: 'search',
    name: 'Patentability Search',
    tagline: 'Know where you stand before you file.',
    priceFrom: null,
    features: [
      'Prior-art search across patent and technical literature',
      'Written patentability opinion on novelty and inventive step',
      'Walk-through call to discuss the findings',
      'Clear recommendation on whether and how to file',
    ],
  },
  {
    id: 'provisional',
    name: 'Provisional Filing',
    tagline: 'Secure your priority date early.',
    priceFrom: null,
    featured: true,
    features: [
      'Everything in Patentability Search',
      'Provisional specification drafted by our patent team',
      'Filing with the Indian Patent Office',
      '12 months to refine the invention before the complete filing',
    ],
  },
  {
    id: 'complete',
    name: 'Complete Filing',
    tagline: 'Full protection, drafted to last.',
    priceFrom: null,
    features: [
      'Complete specification with claims and abstract',
      'Formal patent drawings',
      'Filing and request for examination',
      'Every stage tracked in your client portal',
    ],
  },
]

export const FEE_NOTES = [
  'Official Patent Office fees are charged at actuals, and are lower for individuals, startups and small entities.',
  'GST applies to professional fees. You receive a fixed written quote before any work begins.',
]

// ---------------------------------------------------------------------------------------
// Filing journey (India). Indicative — confirm with the attorney.
// ---------------------------------------------------------------------------------------

export const FILING_JOURNEY = [
  {
    title: 'Confidential consultation',
    when: 'Day 1',
    body: 'Tell us about your invention, your market and where you need protection. We sign an NDA before you share the full details.',
  },
  {
    title: 'Prior-art search',
    when: 'Weeks 1–2',
    body: 'We search patents and technical literature worldwide, then give you a written opinion on patentability.',
  },
  {
    title: 'Provisional filing',
    when: 'Optional',
    body: 'A provisional application locks in your priority date while you keep developing. The complete specification follows within 12 months.',
  },
  {
    title: 'Complete specification',
    when: 'Within 12 months',
    body: 'Our team drafts the full specification, claims and drawings, reviews them with you, and files with the Patent Office.',
  },
  {
    title: 'Publication & examination',
    when: '18 months, or sooner',
    body: 'Your application is published (earlier on request). We file the request for examination and answer the examination report.',
  },
  {
    title: 'Grant',
    when: 'On acceptance',
    body: 'Once objections are resolved the patent is granted, and we remind you of renewals so your rights stay in force.',
  },
]

// ---------------------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------------------

export const FAQS = [
  {
    q: 'What can be patented?',
    a: 'An invention that is new, involves an inventive step and can be made or used in industry. Some things cannot be patented in India, such as mere discoveries, business methods and computer programs as such. We tell you early if your idea falls into one of these categories.',
  },
  {
    q: 'Should I keep my invention secret until it is filed?',
    a: 'Yes. Publishing, selling, pitching or presenting your invention before filing can count against its novelty. Talk to us before any public disclosure, and we can file a provisional application quickly if you need to share it.',
  },
  {
    q: 'Provisional or complete application: which do I need?',
    a: 'A provisional application secures your priority date while the invention is still being developed; the complete specification must follow within 12 months. If your invention is fully worked out, you can go straight to a complete application.',
  },
  {
    q: 'How long does it take to get a patent?',
    a: 'In India it often takes a few years from filing to grant, depending on the technical field and the examination backlog. Expedited examination, available to startups, small entities and certain other applicants, can shorten this considerably.',
  },
  {
    q: 'How much does a patent cost?',
    a: 'There are two parts: official fees paid to the Patent Office (lower for individuals, startups and small entities) and professional fees for search, drafting and filing. You receive a fixed written quote before any work begins.',
  },
  {
    q: 'Is my idea safe with you?',
    a: 'Yes. We sign a non-disclosure agreement before you share the full details of your invention, and everything you send us stays confidential.',
  },
  {
    q: 'Can I protect my invention outside India?',
    a: 'Yes. We file in the United States and internationally through the Patent Cooperation Treaty (PCT), which keeps your options open in more than 150 countries from a single application.',
  },
  {
    q: 'I only have a rough idea. Can you still help?',
    a: 'Yes. Our engineering team can help you develop and prototype the idea first, so that what we file is complete and strong.',
  },
  {
    q: 'Can I follow the progress of my application?',
    a: 'Yes. Every client gets access to our client portal, which shows each stage of the case along with its documents and invoices.',
  },
]
