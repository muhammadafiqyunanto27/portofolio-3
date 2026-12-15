export type AccentTone = 'vermilion' | 'cobalt' | 'lime' | 'ink';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  client: string;
  year: string;
  role: string;
  discipline: string;
  accent: AccentTone;
  layoutVariant: 'hero-spread' | 'vertical-spine' | 'offset-block' | 'wide-monolith';
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  heroImage: ProjectImage;
  gallery: ProjectImage[];
  specs: ProjectMetric[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  focus: string;
}

export interface ExpertiseItem {
  id: string;
  code: string;
  title: string;
  lead: string;
  description: string;
  capabilities: string[];
  artifactLabel: string;
  artifactNote: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface PortfolioData {
  site: {
    name: string;
    wordmark: string;
    title: string;
    description: string;
    url: string;
    locale: string;
    author: string;
    role: string;
    location: string;
    email: string;
    ogImage: string;
  };
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    headlineLines: [string, string, string];
    statement: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    portrait: ProjectImage;
    studioNote: string;
  };
  projects: ProjectItem[];
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    portrait: ProjectImage;
    principles: { code: string; title: string; detail: string }[];
    experience: ExperienceItem[];
  };
  expertise: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ExpertiseItem[];
  };
  playground: {
    eyebrow: string;
    heading: string;
    intro: string;
    defaultText: string;
  };
  contact: {
    eyebrow: string;
    headline: string;
    subline: string;
    email: string;
    locationNote: string;
    socials: SocialLink[];
    colophon: string;
  };
}

export const portfolioData: PortfolioData = {
  site: {
    name: 'MIRA KESTEN — PORTOFOLIO-3',
    wordmark: 'KESTEN',
    title: 'Mira Kesten — Creative Director & Interactive Systems Designer',
    description:
      'Independent creative direction, experimental editorial web design, and kinetic brand systems by Mira Kesten. Working between Amsterdam and Tokyo.',
    url: 'https://portofolio-3.example.com',
    locale: 'en_US',
    author: 'Mira Kesten',
    role: 'Creative Director & Interactive Systems Designer',
    location: 'Amsterdam / Tokyo',
    email: 'studio@mirakesten.design',
    ogImage: '/images/hero-portrait.webp',
  },
  navigation: [
    { index: '01', label: 'Works', href: '/#works' },
    { index: '02', label: 'About', href: '/#about' },
    { index: '03', label: 'Expertise', href: '/#expertise' },
    { index: '04', label: 'Lab', href: '/#playground' },
    { index: '05', label: 'Contact', href: '/#contact' },
  ],
  hero: {
    eyebrow: 'INDEPENDENT PRACTICE — AMSTERDAM / TOKYO',
    headlineLines: ['SYSTEMS', 'THAT MOVE', 'LIKE PRINT'],
    statement:
      'Mira Kesten builds expressive brand worlds, kinetic editorial websites, and interactive design tools for studios, cultural institutions, and hardware makers.',
    primaryCta: { label: 'Selected Works', href: '#works' },
    secondaryCta: { label: 'Open Type Lab', href: '#playground' },
    portrait: {
      src: '/images/hero-portrait.webp',
      alt: 'Editorial studio portrait framed in high-contrast architectural lighting',
      caption: 'M. KESTEN — STUDIO PORTRAIT, 2026',
    },
    studioNote: 'DIGITAL PLAYGROUND × NEO-MODERNIST EDITORIAL',
  },
  projects: [
    {
      slug: 'monolith-sound',
      index: '01',
      title: 'MONOLITH SOUND',
      subtitle: 'Tactile web flagship & acoustic identity for modular desktop audio',
      client: 'Monolith Acoustics GmbH',
      year: '2026',
      role: 'Creative Direction & Interaction Design',
      discipline: 'Web Flagship / Identity',
      accent: 'vermilion',
      layoutVariant: 'hero-spread',
      summary:
        'A brutalist-warm digital flagship translating machined aluminum acoustics into an interactive editorial specification sheet.',
      challenge:
        'Hardware launches often drown in dark-mode 3D renders that feel identical. Monolith needed a web presence that felt as physical and honest as their milled enclosures and silk-screened manuals.',
      approach:
        'We structured the flagship like a technical monograph: oversized typographic callouts, crisp modular spec grids, tactile sound-stage diagrams, and deliberate vermilion color-blocks marking acoustic controls.',
      outcome:
        'Launched across global retail partners with a cohesive web experience, packaging typography system, and interactive assembly manual built on the same grid.',
      deliverables: [
        'Art Direction',
        'Interactive Web Flagship',
        'Packaging Typography',
        'Motion System',
      ],
      heroImage: {
        src: '/images/project-monolith.webp',
        alt: 'Minimalist architectural concrete and hardware form in directional sunlight',
        caption: 'FIG 01.1 — ACOUSTIC FORM STUDY & MATERIAL CONTRAST',
      },
      gallery: [
        {
          src: '/images/project-monolith-2.webp',
          alt: 'Close-up geometric studio object with stark shadows',
          caption: 'FIG 01.2 — TACTILE DETAIL & GRID PROPORTION',
        },
        {
          src: '/images/project-forma.webp',
          alt: 'Modular industrial design composition with warm paper tones',
          caption: 'FIG 01.3 — PRINTED SPECIMEN & HARDWARE ALIGNMENT',
        },
      ],
      specs: [
        { label: 'Scope', value: 'Digital Flagship + Print System' },
        { label: 'Grid', value: '12-Column Swiss Asymmetric' },
        { label: 'Typefaces', value: 'Space Grotesk / IBM Plex Mono' },
      ],
    },
    {
      slug: 'kinetika-press',
      index: '02',
      title: 'KINETIKA PRESS',
      subtitle: 'Digital archive and monograph system for experimental architecture',
      client: 'Kinetika Editions',
      year: '2025',
      role: 'Editorial Systems & Frontend Architecture',
      discipline: 'Editorial / Archive',
      accent: 'cobalt',
      layoutVariant: 'vertical-spine',
      summary:
        'An indexable online monograph pairing stark architectural photography with a living typographic spine.',
      challenge:
        'Kinetika Press publishes dense spatial research that lost its rhythm when flattened into standard blog templates. Readers needed a way to browse essays, plates, and drawings without losing context.',
      approach:
        'Designed a dual-track reading grid anchored by an electric blue index spine. Plates crop boldly into the margins while footnotes and spatial coordinates stay anchored in monospace.',
      outcome:
        'Adopted as the permanent digital publishing engine for twelve annual monographs and exhibition catalogues.',
      deliverables: [
        'Editorial Grid System',
        'Digital Archive UI',
        'Typography Direction',
        'Static Publishing Template',
      ],
      heroImage: {
        src: '/images/project-kinetika.webp',
        alt: 'Bold modernist architectural facade with rhythmic geometric concrete lines',
        caption: 'FIG 02.1 — STRUCTURAL ELEVATION PLATE',
      },
      gallery: [
        {
          src: '/images/project-atelier.webp',
          alt: 'Gallery interior with strong natural light and shadow geometry',
          caption: 'FIG 02.2 — EXHIBITION PLATE SEQUENCE',
        },
        {
          src: '/images/project-monolith.webp',
          alt: 'Architectural volume study in monochrome light',
          caption: 'FIG 02.3 — MONOGRAPH SPREAD STUDY',
        },
      ],
      specs: [
        { label: 'Scope', value: 'Publishing System & Archive' },
        { label: 'Format', value: 'Responsive Editorial Monograph' },
        { label: 'Accent', value: 'Cobalt Electric #3457FF' },
      ],
    },
    {
      slug: 'forma-lab',
      index: '03',
      title: 'FORMA LAB',
      subtitle: 'Modular packaging and interactive specimen for a material research studio',
      client: 'Forma Material Studio',
      year: '2025',
      role: 'Brand System & Interactive Prototyping',
      discipline: 'Brand / Digital Tool',
      accent: 'lime',
      layoutVariant: 'offset-block',
      summary:
        'A playful, grid-driven identity system and web specimen lab for bio-composite architectural surfaces.',
      challenge:
        'Material science studios often communicate either too clinically or with vague eco-clichés. Forma wanted a sharp, contemporary visual language that celebrated raw texture and industrial precision.',
      approach:
        'Paired acid lime structural labels with tactile photography and a browser-based sample configurator so architects can inspect surface grain and technical datasheets side by side.',
      outcome:
        'Unified physical sample boxes, trade-show booths, and the web catalog under one modular visual grammar.',
      deliverables: [
        'Visual Identity',
        'Sample Box System',
        'Interactive Web Specimen',
        'Art Direction',
      ],
      heroImage: {
        src: '/images/project-forma.webp',
        alt: 'Sculptural geometric composition with crisp lighting and material texture',
        caption: 'FIG 03.1 — SURFACE & FORM EXPLORATION',
      },
      gallery: [
        {
          src: '/images/project-monolith-2.webp',
          alt: 'Minimalist sculptural object on neutral surface',
          caption: 'FIG 03.2 — SAMPLE KIT PROPORTIONS',
        },
        {
          src: '/images/project-kinetika.webp',
          alt: 'Architectural geometry study in daylight',
          caption: 'FIG 03.3 — SPATIAL APPLICATION',
        },
      ],
      specs: [
        { label: 'Scope', value: 'Identity + Interactive Catalog' },
        { label: 'System', value: 'Modular Label & Grid Kit' },
        { label: 'Accent', value: 'Acid Lime #D6F36A' },
      ],
    },
    {
      slug: 'atelier-nord',
      index: '04',
      title: 'ATELIER NORD',
      subtitle: 'Exhibition identity, wayfinding, and digital companion for contemporary design',
      client: 'Kunsthalle Nord',
      year: '2024',
      role: 'Exhibition Identity & Web Companion',
      discipline: 'Spatial / Exhibition',
      accent: 'ink',
      layoutVariant: 'wide-monolith',
      summary:
        'High-contrast typographic wayfinding and a lightweight mobile exhibition guide built for gallery visitors.',
      challenge:
        'Visitors struggled to connect physical room installations with curatorial essays without staring at cluttered audio-guide apps.',
      approach:
        'Created a stark black-and-bone typographic language across gallery walls, printed floor sheets, and a fast static web companion keyed to room numbers.',
      outcome:
        'Delivered across six gallery halls with seamless visual continuity between physical signage and mobile reading.',
      deliverables: [
        'Exhibition Identity',
        'Spatial Wayfinding',
        'Mobile Web Guide',
        'Poster Series',
      ],
      heroImage: {
        src: '/images/project-atelier.webp',
        alt: 'Contemporary museum interior with dramatic architectural light and clean walls',
        caption: 'FIG 04.1 — GALLERY HALL & LIGHT AXIS',
      },
      gallery: [
        {
          src: '/images/project-kinetika.webp',
          alt: 'Modernist concrete exterior geometry',
          caption: 'FIG 04.2 — EXTERIOR SIGNAGE CONTEXT',
        },
        {
          src: '/images/about-studio.webp',
          alt: 'Editorial workspace with prints and architectural references',
          caption: 'FIG 04.3 — PRINTED CATALOGUE PROOFING',
        },
      ],
      specs: [
        { label: 'Scope', value: 'Spatial Identity + Web Guide' },
        { label: 'Medium', value: 'Environmental Type & Static Web' },
        { label: 'Palette', value: 'Carbon Ink & Warm Bone' },
      ],
    },
  ],
  about: {
    eyebrow: '02 / PRACTICE & BACKGROUND',
    heading: 'EDITORIAL DISCIPLINE MEETS INTERACTIVE PLAY.',
    lead: 'Trained in graphic design and front-end engineering, I treat the browser as a kinetic printing press rather than a stack of templates.',
    paragraphs: [
      'Over the past nine years, I have collaborated with independent architects, audio engineers, publishers, and design studios across Europe and Japan. My work sits at the intersection of Swiss typographic structure and tactile web motion.',
      'Instead of separating brand identity from code, I prototype directly in the browser—testing scale, cropping, grid tension, and micro-interactions in real viewports before anything is locked.',
    ],
    portrait: {
      src: '/images/about-studio.webp',
      alt: 'Creative studio desk with architectural prints, books, and natural daylight',
      caption: 'STUDIO ARCHIVE — AMSTERDAM WORKSPACE',
    },
    principles: [
      {
        code: 'P—01',
        title: 'Composition Over Decoration',
        detail: 'Every border, crop, and color block exists to guide the eye, never to fill empty space.',
      },
      {
        code: 'P—02',
        title: 'Motion With Weight',
        detail: 'Transitions should feel mechanical and intentional—masked reveals, crisp springs, zero floaty noise.',
      },
      {
        code: 'P—03',
        title: 'Built To Be Read',
        detail: 'Experimental layout never excuses poor legibility, broken keyboard navigation, or sluggish performance.',
      },
    ],
    experience: [
      {
        period: '2023 — NOW',
        role: 'Founder & Creative Director',
        organization: 'Kesten Studio',
        location: 'Amsterdam / Tokyo',
        focus: 'Independent brand systems, editorial flagships, and design engineering.',
      },
      {
        period: '2020 — 2023',
        role: 'Lead Interactive Designer',
        organization: 'Bureau Vakwerk',
        location: 'Amsterdam',
        focus: 'Cultural institutions, architectural monographs, and custom web archives.',
      },
      {
        period: '2018 — 2020',
        role: 'Senior Visual & Motion Designer',
        organization: 'Monoform Tokyo',
        location: 'Tokyo',
        focus: 'Hardware launch sites, kinetic typography, and exhibition identities.',
      },
      {
        period: '2016 — 2018',
        role: 'Graphic Designer',
        organization: 'Studio Halbe',
        location: 'Rotterdam',
        focus: 'Editorial print, Swiss grid systems, and type specimen design.',
      },
    ],
  },
  expertise: {
    eyebrow: '03 / CAPABILITIES',
    heading: 'FOUR DISCIPLINES, ONE COHESIVE SYSTEM.',
    intro:
      'Select a discipline to inspect deliverables and how each layer connects from brand concept to production code.',
    items: [
      {
        id: 'art-direction',
        code: '01',
        title: 'Art Direction & Identity',
        lead: 'Distinct visual worlds rooted in typography, proportion, and art-directed photography.',
        description:
          'Building visual identities that resist generic trends—combining custom typographic hierarchies, color-block systems, and strict editorial grids that scale from posters to screens.',
        capabilities: [
          'Visual Identity Systems',
          'Editorial & Monograph Grids',
          'Photography Art Direction',
          'Design Guidelines & Specimens',
        ],
        artifactLabel: 'PRIMARY OUTPUT',
        artifactNote: 'Identity manual, type scale, color architecture, and photographic direction.',
      },
      {
        id: 'interactive-web',
        code: '02',
        title: 'Experimental Web Design',
        lead: 'Bespoke websites engineered for visual impact, clarity, and fast static delivery.',
        description:
          'Designing asymmetric, modular web experiences where typography, cropping, and layout rhythm carry the story across every viewport from 320px to 1920px.',
        capabilities: [
          'Flagship & Campaign Websites',
          'Digital Archives & Exhibitions',
          'Responsive Modular Layouts',
          'WCAG 2.2 AA Accessibility',
        ],
        artifactLabel: 'PRIMARY OUTPUT',
        artifactNote: 'Production-ready Astro / React architecture with zero template bloat.',
      },
      {
        id: 'kinetic-motion',
        code: '03',
        title: 'Motion & Micro-Interaction',
        lead: 'Purposeful choreography that responds to scroll, pointer, and user intent.',
        description:
          'Crafting masked typography reveals, tactile hover transitions, subtle parallax, and interactive playgrounds with full respect for reduced-motion preferences.',
        capabilities: [
          'Staggered Typography Reveals',
          'Image Masking & Transitions',
          'Interactive Web Playgrounds',
          'Spring-Based Pointer States',
        ],
        artifactLabel: 'PRIMARY OUTPUT',
        artifactNote: 'Framer Motion choreography tuned for 60fps and accessible fallbacks.',
      },
      {
        id: 'design-systems',
        code: '04',
        title: 'Design Engineering & Tokens',
        lead: 'Clean, typed component architectures that keep expressive design maintainable.',
        description:
          'Translating bold editorial concepts into semantic CSS tokens, strict TypeScript data models, and modular UI primitives teams can extend without breaking the grid.',
        capabilities: [
          'CSS Variable Token Systems',
          'TypeScript Content Schemas',
          'Component Primitives',
          'Automated QA & Performance',
        ],
        artifactLabel: 'PRIMARY OUTPUT',
        artifactNote: 'Typed design tokens, documented components, and verified production builds.',
      },
    ],
  },
  playground: {
    eyebrow: '04 / DIGITAL PLAYGROUND',
    heading: 'TYPE / GRID LAB',
    intro:
      'Test the Neo-Modernist typographic engine behind PORTOFOLIO-3. Edit the headline, shift the composition, toggle the structural grid, and switch color-block modes live.',
    defaultText: 'FORM FOLLOWS RHYTHM',
  },
  contact: {
    eyebrow: '05 / START A CONVERSATION',
    headline: 'LET’S BUILD SOMETHING UNMISTAKABLE.',
    subline:
      'Open to select collaborations with studios, cultural institutions, and ambitious product teams.',
    email: 'studio@mirakesten.design',
    locationNote: 'AMSTERDAM (CET) / TOKYO (JST)',
    socials: [
      { label: 'Instagram', href: 'https://instagram.com', handle: '@mirakesten' },
      { label: 'Are.na', href: 'https://are.na', handle: 'mira-kesten' },
      { label: 'GitHub', href: 'https://github.com', handle: 'mirakesten' },
      { label: 'LinkedIn', href: 'https://linkedin.com', handle: 'in/mirakesten' },
    ],
    colophon: 'PORTOFOLIO-3 — DESIGNED & ENGINEERED WITH ASTRO 5, REACT 19 & FRAMER MOTION.',
  },
};

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return portfolioData.projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): ProjectItem {
  const idx = portfolioData.projects.findIndex((project) => project.slug === slug);
  if (idx === -1) {
    return portfolioData.projects[0];
  }
  return portfolioData.projects[(idx + 1) % portfolioData.projects.length];
}
