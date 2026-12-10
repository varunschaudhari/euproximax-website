import {
  Boxes,
  Briefcase,
  ClipboardCheck,
  Cog,
  Cpu,
  Factory,
  FileText,
  Gavel,
  Globe2,
  LucideIcon,
  Package,
  PenTool,
  Search,
} from 'lucide-react'

export interface ServiceItem {
  icon: LucideIcon
  title: string
  body: string
}

export interface ServiceLink {
  path: string
  name: string
  short: string
  icon: LucideIcon
}

/** What the patent practice does — shown on the home page and the patent page. */
export const PATENT_SERVICES: ServiceItem[] = [
  {
    icon: Search,
    title: 'Prior-art search',
    body: 'A thorough search of patents and technical literature worldwide, so you know what already exists.',
  },
  {
    icon: ClipboardCheck,
    title: 'Patentability opinion',
    body: 'A clear written view on novelty and inventive step, and whether filing makes commercial sense.',
  },
  {
    icon: FileText,
    title: 'Drafting & filing',
    body: 'Provisional and complete specifications, claims and drawings, drafted to hold up under examination.',
  },
  {
    icon: Globe2,
    title: 'International protection',
    body: 'Filings in the United States and through the PCT, which keeps more than 150 countries open.',
  },
  {
    icon: Gavel,
    title: 'Examination & objections',
    body: 'Responses to examination reports and representation at hearings, through to grant.',
  },
  {
    icon: Briefcase,
    title: 'IP strategy',
    body: 'A portfolio plan that fits your product roadmap, funding goals and competitors.',
  },
]

/** The patent practice entry, used in navigation. */
export const PATENT_SERVICE_LINK: ServiceLink = {
  path: '/services/patent',
  name: 'Patent research & protection',
  short: 'Search, drafting, filing and prosecution',
  icon: FileText,
}

/** Engineering services that take an invention from idea to market. */
export const ENGINEERING_SERVICES: ServiceLink[] = [
  {
    path: '/services/industrial-design',
    name: 'Industrial & product design',
    short: 'Concepts, 3D CAD and design for manufacture',
    icon: PenTool,
  },
  {
    path: '/services/prototyping',
    name: 'Prototyping',
    short: '3D printing, CNC and functional models',
    icon: Boxes,
  },
  {
    path: '/services/electronic',
    name: 'Electronic design',
    short: 'Circuit design, simulation and prototypes',
    icon: Cpu,
  },
  {
    path: '/services/mechanical',
    name: 'Mechanical engineering',
    short: 'CAD, FEA and mechanism design',
    icon: Cog,
  },
  {
    path: '/services/packaging',
    name: 'Packaging & brand',
    short: 'Packaging structure, artwork and brand',
    icon: Package,
  },
  {
    path: '/services/manufacturing',
    name: 'Manufacturing consulting',
    short: 'Sourcing, cost and production scaling',
    icon: Factory,
  },
]
