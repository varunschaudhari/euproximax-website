/**
 * About page copy. Everything here comes from the business's own material:
 * the previous About page (mission, vision, process, capabilities), the Story page
 * (the "protect early" belief) and the founder's profile in the CRM (programmes).
 */

export const ABOUT_INTRO =
  'EuProximaX is a global IP and innovation platform based in India. We help inventors, researchers and companies protect their ideas and take them to market: patents first, with industrial design, prototyping and manufacturing support when an invention needs it.'

export const BELIEF = {
  quote: 'Protect early, iterate boldly.',
  body: 'Patents don’t freeze ideas. They free you to test in public, approach partners and build value with less fear of fast followers. Even a small or early-stage idea gains leverage once it is protected.',
}

export const MISSION =
  'To empower innovators worldwide with accessible, expert IP services that protect their intellectual property and accelerate their path to market.'

export const VISION =
  'To become the most trusted innovation services platform, connecting innovators with the resources they need to turn ideas into protected, commercialised products.'

/** Programmes the founder created (from her profile). */
export const FOUNDER_PROGRAMMES = ['Patent Writing Retreats', 'Research Focus Groups', 'Innovation & Career Development Workshops']

export const PROCESS = [
  {
    title: 'Intellectual onboarding',
    body: 'You share a brief concept or observation. An NDA is executed before any detailed disclosure.',
  },
  {
    title: 'Scientific & technical evaluation',
    body: 'Our experts assess feasibility, application domains and potential technical bottlenecks.',
  },
  {
    title: 'Brainstorming & use-case modelling',
    body: 'Collaborative ideation and hypothesis-driven refinement align the idea with practical and scientific value.',
  },
  {
    title: 'Engineering design & validation',
    body: 'CAD modelling, FEA/CFD simulation, material selection and rapid prototyping.',
  },
  {
    title: 'Patent drafting & filing',
    body: 'Strategic IP positioning, claim structuring and regulatory alignment for domestic and international filings.',
  },
  {
    title: 'Market transition',
    body: 'Go-to-market strategy, licensing pathways, fundraising support and production scaling.',
  },
]

export const CAPABILITIES = [
  'Product strategy & conceptualisation',
  'Mechanical, biomedical & electrical design',
  'AI/ML-based technology development',
  'Embedded systems & smart devices',
  'Intellectual property research & filing',
  'Prototype manufacturing & MVP validation',
  'Regulatory documentation & compliance',
  'Licensing, funding & startup guidance',
] as const
