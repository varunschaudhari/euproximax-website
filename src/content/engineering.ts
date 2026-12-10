import {
  Activity,
  Award,
  Boxes,
  Box,
  Car,
  CircuitBoard,
  Clock,
  Cog,
  Cpu,
  DollarSign,
  Factory,
  FileText,
  Heart,
  Image,
  Layers,
  Leaf,
  Lightbulb,
  LucideIcon,
  Palette,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  TestTube,
  TrendingDown,
  TrendingUp,
  Users,
  Wrench,
} from 'lucide-react'

/**
 * The six "idea to market" service pages. Copy is taken from the previous pages; the only
 * exception is Electronic design, whose list had been copied from Industrial design — its items
 * now follow that page's own intro ("from PCB design to embedded systems") and the About page
 * capabilities. Confirm those with the business.
 */
export interface EngineeringItem {
  icon: LucideIcon
  title: string
  body?: string
}

export interface EngineeringService {
  slug: string
  path: string
  code: string
  /** Page title, with the italic accent part separate */
  title: string
  accent: string
  tagline: string
  intro: string
  metaDescription: string
  services: { eyebrow: string; heading: string; items: EngineeringItem[] }
  secondary: { eyebrow: string; heading: string; items: EngineeringItem[] }
  cta: { title: string; lead: string }
}

export const ENGINEERING_PAGES: Record<string, EngineeringService> = {
  'industrial-design': {
    slug: 'industrial-design',
    path: '/services/industrial-design',
    code: 'ENG-01',
    title: 'Industrial &',
    accent: 'product design',
    tagline: 'Design that inspires and performs',
    intro:
      'We transform your vision into a product that is both beautiful and functional. From concept sketches to production-ready designs, we ensure every detail enhances user experience and market appeal.',
    metaDescription: 'Industrial and product design: concept ideation, 3D CAD, human-centred design, design for manufacturing and prototypes.',
    services: {
      eyebrow: 'Our services include',
      heading: 'End-to-end product design and development',
      items: [
        { icon: Lightbulb, title: 'Concept ideation', body: 'Brainstorming, mood boards and sketching.' },
        { icon: Box, title: '3D CAD modelling', body: 'High-quality renderings to visualise the product.' },
        { icon: Users, title: 'Human-centred design', body: 'Ergonomics and user experience focus.' },
        { icon: Factory, title: 'Design for manufacturing (DFM)', body: 'Designs that can be mass-produced cost-effectively.' },
        { icon: Wrench, title: 'Prototype development', body: 'Convert ideas into tangible test models.' },
      ],
    },
    secondary: {
      eyebrow: 'Deliverables',
      heading: 'What you receive',
      items: [
        { icon: FileText, title: 'Concept sketches' },
        { icon: Boxes, title: '3D renders and exploded views' },
        { icon: Layers, title: 'Detailed production drawings' },
        { icon: Palette, title: 'Branding and packaging alignment' },
      ],
    },
    cta: { title: 'Ready to transform your vision?', lead: 'Talk to our design team about your product and how to bring it to life.' },
  },

  prototyping: {
    slug: 'prototyping',
    path: '/services/prototyping',
    code: 'ENG-02',
    title: 'Rapid',
    accent: 'prototyping',
    tagline: 'From idea to reality, fast',
    intro: 'We help you see, touch and test your idea before investing in mass production.',
    metaDescription: 'Rapid prototyping: 3D printing, CNC machining, functional prototypes and quick iterations before mass production.',
    services: {
      eyebrow: 'Our prototyping services',
      heading: 'Rapid prototyping and fabrication',
      items: [
        { icon: Printer, title: '3D printing', body: 'PLA, ABS, resin and metal parts.' },
        { icon: Cog, title: 'CNC machining', body: 'Precision milling and turning.' },
        { icon: TestTube, title: 'Functional prototypes', body: 'Test usability and performance.' },
        { icon: RefreshCw, title: 'Rapid iterations', body: 'Quick turnaround for multiple versions.' },
      ],
    },
    secondary: {
      eyebrow: 'Why prototyping matters',
      heading: 'Find the problems while they are cheap to fix',
      items: [
        { icon: Search, title: 'Identify design flaws early' },
        { icon: Users, title: 'Get real feedback from stakeholders' },
        { icon: TrendingDown, title: 'Save money on late-stage changes' },
      ],
    },
    cta: { title: 'Ready to bring your idea to life?', lead: 'Talk to our prototyping team about your project and get started on your first prototype.' },
  },

  electronic: {
    slug: 'electronic',
    path: '/services/electronic',
    code: 'ENG-03',
    title: 'Electronic design',
    accent: '& engineering',
    tagline: 'Innovative electronics for smarter products',
    intro: 'From PCB design to embedded systems, we bring intelligence to your products.',
    metaDescription: 'Electronic design and engineering: circuit design and simulation, PCB design, embedded systems and smart devices, and prototypes.',
    services: {
      eyebrow: 'What we do',
      heading: 'Electronics design and embedded systems development',
      items: [
        { icon: Activity, title: 'Circuit design and simulation', body: 'Schematics and SPICE simulations.' },
        { icon: CircuitBoard, title: 'PCB design', body: 'Board layout for your product, ready for prototyping.' },
        { icon: Cpu, title: 'Embedded systems', body: 'Microcontroller hardware and the firmware that runs it.' },
        { icon: Lightbulb, title: 'Smart devices', body: 'Sensing and connectivity that make products intelligent.' },
        { icon: Wrench, title: 'Prototype development', body: 'Convert designs into working test models.' },
      ],
    },
    secondary: {
      eyebrow: 'Deliverables',
      heading: 'What you receive',
      items: [
        { icon: FileText, title: 'Schematics and simulation results' },
        { icon: CircuitBoard, title: 'PCB layout files' },
        { icon: Layers, title: 'Bill of materials' },
        { icon: Cpu, title: 'Working prototype electronics' },
      ],
    },
    cta: { title: 'Ready to build smart electronics?', lead: 'Talk to our electronics team about your project and how to bring intelligence to your product.' },
  },

  mechanical: {
    slug: 'mechanical',
    path: '/services/mechanical',
    code: 'ENG-04',
    title: 'Mechanical',
    accent: 'engineering',
    tagline: 'Engineering precision for real-world performance',
    intro: 'Our mechanical engineers design systems and components that perform reliably, safely and efficiently.',
    metaDescription: 'Mechanical engineering: CAD design and drafting, FEA simulation, product optimisation, mechanism design and prototype testing.',
    services: {
      eyebrow: 'Our capabilities include',
      heading: 'Advanced engineering and simulation',
      items: [
        { icon: FileText, title: 'CAD design and drafting', body: 'SolidWorks, AutoCAD and CATIA designs.' },
        { icon: Activity, title: 'Finite element analysis (FEA)', body: 'Stress, thermal and motion simulations.' },
        { icon: TrendingDown, title: 'Product optimisation', body: 'Weight reduction, material selection and cost reduction.' },
        { icon: Cog, title: 'Mechanism design', body: 'Linkages, gear trains and actuators.' },
        { icon: TestTube, title: 'Prototype testing', body: 'Validate real-world performance.' },
      ],
    },
    secondary: {
      eyebrow: 'Applications',
      heading: 'Where our engineering goes',
      items: [
        { icon: Car, title: 'Automotive components' },
        { icon: Factory, title: 'Industrial machines' },
        { icon: ShoppingBag, title: 'Consumer products' },
        { icon: Heart, title: 'Medical equipment' },
      ],
    },
    cta: { title: 'Ready to engineer your product?', lead: 'Talk to our mechanical engineers about your project and build something robust and efficient.' },
  },

  packaging: {
    slug: 'packaging',
    path: '/services/packaging',
    code: 'ENG-05',
    title: 'Packaging design',
    accent: '& brand development',
    tagline: 'Packaging that sells, branding that connects',
    intro:
      'Your packaging is your first impression. We design solutions that stand out and communicate your brand message effectively.',
    metaDescription: 'Packaging design and brand development: market research, brand identity, packaging structure, artwork and print-ready files.',
    services: {
      eyebrow: 'Our process',
      heading: 'Branding and packaging design',
      items: [
        { icon: Search, title: 'Market research', body: 'Understand customer preferences and trends.' },
        { icon: Palette, title: 'Brand identity', body: 'Logo, typography and colour palette development.' },
        { icon: Box, title: 'Packaging structure design', body: 'Functional, sustainable and cost-effective.' },
        { icon: Image, title: 'Artwork and graphics', body: 'High-impact visuals ready for printing.' },
      ],
    },
    secondary: {
      eyebrow: 'Deliverables',
      heading: 'What you receive',
      items: [
        { icon: Layers, title: 'Packaging dielines and prototypes' },
        { icon: FileText, title: 'Branding guidelines' },
        { icon: Printer, title: 'Print-ready files' },
      ],
    },
    cta: { title: 'Ready to package your brand?', lead: 'Talk to our packaging team about packaging that protects and promotes your product.' },
  },

  manufacturing: {
    slug: 'manufacturing',
    path: '/services/manufacturing',
    code: 'ENG-06',
    title: 'Manufacturing',
    accent: 'consulting',
    tagline: 'Smarter, leaner, faster production',
    intro: 'We help businesses streamline manufacturing, reduce costs and scale without compromising quality.',
    metaDescription: 'Manufacturing consulting: process optimisation, supplier sourcing, cost reduction, quality assurance and production scaling.',
    services: {
      eyebrow: 'How we help',
      heading: 'Manufacturing support and production scaling',
      items: [
        { icon: TrendingUp, title: 'Process optimisation', body: 'Lean manufacturing and Six Sigma.' },
        { icon: Search, title: 'Supplier sourcing', body: 'Find reliable vendors worldwide.' },
        { icon: DollarSign, title: 'Cost analysis and reduction', body: 'Identify savings without cutting quality.' },
        { icon: ShieldCheck, title: 'Quality assurance', body: 'Inspection protocols and compliance.' },
        { icon: Factory, title: 'Production scaling', body: 'A smooth transition from prototype to full production.' },
      ],
    },
    secondary: {
      eyebrow: 'Benefits',
      heading: 'What changes for you',
      items: [
        { icon: Clock, title: 'Faster time to market' },
        { icon: Leaf, title: 'Reduced manufacturing waste' },
        { icon: Award, title: 'Consistent product quality' },
        { icon: TrendingUp, title: 'Improved profitability' },
      ],
    },
    cta: { title: 'Ready to optimise your manufacturing?', lead: 'Talk to our manufacturing consultants about streamlining production, reducing costs and scaling efficiently.' },
  },
}
