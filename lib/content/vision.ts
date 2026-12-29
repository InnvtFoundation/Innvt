import type { LifecycleStatus } from './config';

export type PhaseSlug = 'genesis' | 'cultivation' | 'symbiosis' | 'horizon';

export interface PhaseProject {
  name: string;
  status: string;
  lifecycle: LifecycleStatus;
  description: string;
  details: string;
  tags: string[];
  accentToken?: string;
  reference?: { label: string; href: string };
}

export interface PhaseContent {
  slug: PhaseSlug;
  id: string;
  number: number;
  name: string;
  timeframe: string;
  headline: string;
  shortDescription: string;
  longDescription: string;
  currentState: string;
  href: string;
  accent: string;
  lifecycle: LifecycleStatus;
  projects: PhaseProject[];
  longRangeExplorations?: PhaseProject[];
}

export interface FoundingDiscipline {
  number: string;
  title: string;
  summary: string;
}

export const desertTreeBelief = {
  quote:
    'When we plant a tree, plant it in a desert, not in a forest, then there is a meaning for the word ‘shade’.',
  caption:
    'Build Beyond means choosing the harder ground where real shelter, sovereign tools, and civilization-scale responsibility begin.',
};

export const foundingDisciplines: FoundingDiscipline[] = [
  {
    number: '01',
    title: 'Execution, Technology & Legal Leadership',
    summary: 'Long-horizon institutional governance, IP stewardship, and engineering discipline.',
  },
  {
    number: '02',
    title: 'Finance & Capital Discipline',
    summary: 'Sustainable revenue-first compounding that funds foundational systems without drift.',
  },
  {
    number: '03',
    title: 'Technology & Experience Design',
    summary: 'Pure-Rust offline intelligence paired with WCAG-accessible Spatial Glassmorphism.',
  },
  {
    number: '04',
    title: 'Operations & Systems Execution',
    summary: 'Reliable multi-device engineering, air-gap safety, and zero-tracker infrastructure.',
  },
  {
    number: '05',
    title: 'Sales, Market & Business Development',
    summary: 'Earning real user trust across sovereign brands and external institutional partners.',
  },
];

export const foundingTeam = foundingDisciplines.map((d) => d.title);

export const operatingPrinciples = [
  {
    number: '01',
    title: 'Local-First & User-Controlled',
    description:
      'Intelligence and personal data belong on the user’s own hardware first — cloud synchronization remains optional and transparent.',
  },
  {
    number: '02',
    title: 'Shared Substrate, Sovereign Brands',
    description:
      'Build Ava Core, Ava, Omega OS, and Framework once with uncompromising quality, while honoring every product’s independent identity.',
  },
  {
    number: '03',
    title: 'Honest Engineering Posture',
    description:
      'Clearly separate active development today from planned post-Genesis systems and long-range research — never fabricate launches, licenses, or claims.',
  },
];

export const longRangeExplorations: PhaseProject[] = [
  {
    name: 'Dionysus',
    status: 'Future Exploration',
    lifecycle: 'Long-Range Research',
    description: 'Where the moments unfold — an Indian event ecosystem exploration.',
    details:
      'Preserved from Innvt’s early Genesis exploration deck: full-stack Indian event coordination covering guest lists, vendor discovery, budgets, and partner-led workflows when operational bandwidth matures.',
    tags: ['Events', 'Vendor ecosystem', 'R&D shelf'],
  },
  {
    name: 'Innvt Education',
    status: 'Future Exploration',
    lifecycle: 'Long-Range Research',
    description: 'Fixing the broken academic research publication journey.',
    details:
      'An early exploration for researchers, journals, and universities addressing delayed peer-review cycles and fragmented academic workflows.',
    tags: ['Researchers', 'Journals', 'R&D shelf'],
  },
  {
    name: 'Innvt Journey',
    status: 'Future Exploration',
    lifecycle: 'Long-Range Research',
    description: 'A travel and place-memory direction rooted in lived curiosity.',
    details:
      'A long-range exploration for planning, discovery, and movement across places shaped by the same curiosity driving the wider Build Beyond roadmap.',
    tags: ['Travel', 'Experience', 'R&D shelf'],
  },
  {
    name: 'Innvt Reminiscence',
    status: 'Future Exploration',
    lifecycle: 'Long-Range Research',
    description: 'A memory and personal legacy preservation exploration.',
    details:
      'An early exploration connected to achievement, remembrance, and personal life stories — informing long-term overlap across Palma and Folium.',
    tags: ['Memory', 'Legacy', 'R&D shelf'],
  },
];

export const phases: PhaseContent[] = [
  {
    slug: 'genesis',
    id: 'phase-1',
    number: 1,
    name: 'Genesis',
    timeframe: 'Now to 10 years',
    headline: 'Architecting sovereign intelligence and focused products.',
    shortDescription:
      'First Spark · Active Rust/Spatial substrate and 9 canonical Umbrella products earning real trust and operational strength.',
    longDescription:
      'Genesis is where Innvt lives today: engineering our shared pure-Rust intelligence and Spatial Glassmorphism substrate (Ava Core, Ava, Omega OS, Framework) alongside nine sovereign consumer, civic, family, sports, identity, and simulation brands. Earlier Genesis concepts evolved cleanly into Palma (from Hestia), Folium (from Yggdrasil), Godha (from Innvt Sports), and Tapal (from Innvt Drop), while early exploratory concepts remain preserved honestly in the Long-Range R&D shelf below.',
    currentState:
      'Where Innvt actively builds today: 4 core Rust/Spatial substrate pillars + 9 canonical Umbrella brands + Flagship External Partner #1 Puliyanmakkal Shotokan Karate via Godha Connect.',
    href: '/genesis',
    accent: 'First spark',
    lifecycle: 'Active Development',
    projects: [
      {
        name: 'Core Substrate (Ava Core · Ava · Omega OS · Framework)',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description: 'Sovereign offline Rust inference, OS intelligence backbone, and shared multi-device Spatial Glass runtime.',
        details:
          '56+ certified offline specialist models + 5-zone MemKernel (Ava Core), standalone Rust AI + Firecrawl + libava_mobile_ffi (Ava), offline-first Jarvis-grade Omega OS with rescue-plane armor, and shared Framework runtime.',
        tags: ['Ava Core', 'Ava', 'Omega OS', 'Framework'],
        accentToken: 'var(--accent-prism-violet)',
      },
      {
        name: 'Tapal · Kanakkupilla · Aquavelle',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description: 'Everyday communication, private wealth clarity, and sustainable water commerce.',
        details:
          'Tapal (Coral — private local-first email superseding early Innvt Drop), Kanakkupilla (Sovereign Gold — private personal wealth & ledger), and Aquavelle (Aqua-Cyan — clean hydration commerce).',
        tags: ['Tapal', 'Kanakkupilla', 'Aquavelle'],
        accentToken: 'var(--brand-tapal)',
      },
      {
        name: 'Brahmand · Rashtreeya · Palma',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description:
          'Real-physics spatial metaverse, non-partisan civic literacy, and multi-generational family heritage.',
        details:
          'Brahmand (Luminous Sage Green — real-physics AR/VR + 2D spatial metaverse & omniverse engine in pure Rust + wgpu/Metal + Ava), Rashtreeya (Indian Tricolour — strictly non-partisan civic literacy in 22 languages), and Palma (Nilavilakku Maroon — “Connecting Generations. Uniting Families”, evolved from Hestia).',
        tags: ['Brahmand', 'Rashtreeya', 'Palma'],
        accentToken: 'var(--brand-brahmand)',
      },
      {
        name: 'Godha · Folium · MinisterOfState',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description: 'Sports championship platforms, cryptographic Global ID, and Bevy pure-Rust governance simulation.',
        details:
          'Godha (Kinetic Volt — “Achieve beyond your imagination”, evolved from Innvt Sports, plus Godha Connect partner Puliyanmakkal Shotokan Karate), Folium (Verified Teal — Global ID & Genuine Portfolio, evolved from Yggdrasil), and upcoming MinisterOfState (Bevy pure Rust + Ava Core).',
        tags: ['Godha', 'Folium', 'MinisterOfState'],
        accentToken: 'var(--brand-godha)',
      },
    ],
    longRangeExplorations,
  },
  {
    slug: 'cultivation',
    id: 'phase-2',
    number: 2,
    name: 'Cultivation',
    timeframe: '5 to 8 years',
    headline: 'Creating the space for potential to build.',
    shortDescription:
      'Root System · Planned foundational systems for learning, community economy, habitat, and dignified care.',
    longDescription:
      'Cultivation is where focused products compound into institutional infrastructure. The work shifts from individual applications to shared environments that let communities learn, coordinate, heal, and exchange value sustainably.',
    currentState:
      'These are planned systems, not launch claims. They define the second layer Innvt aims to earn the right to build after Genesis products mature.',
    href: '/cultivation',
    accent: 'Root system',
    lifecycle: 'Long-Range Research',
    projects: [
      {
        name: 'Project Vidya',
        status: 'Foundational Research',
        lifecycle: 'Long-Range Research',
        description: 'A new learning, language, and numerical foundation.',
        details:
          'Vidya combines Commune, a universal language with its own speaking, writing, and visual system, with a Base-12 number system inspired by divisibility, historical precedent, and practical counting efficiency.',
        tags: ['Commune', 'Base-12', 'Learning'],
      },
      {
        name: 'Project Economy',
        status: 'Systems Design',
        lifecycle: 'Long-Range Research',
        description: 'Reimagining how value moves through communities.',
        details:
          'A future economic systems direction focused on healthier incentives, transparent exchange, participation, and resilience once Innvt has earned deep operating trust.',
        tags: ['Value systems', 'Incentives', 'Resilience'],
      },
      {
        name: 'Project Habitat',
        status: 'Systems Design',
        lifecycle: 'Long-Range Research',
        description: 'Sustainable living environments for real communities.',
        details:
          'A habitat direction connecting shelter, energy stewardship, environment, and community design with long-range planetary responsibility.',
        tags: ['Sustainable living', 'Environment', 'Community'],
      },
      {
        name: 'Project Care',
        status: 'Systems Design',
        lifecycle: 'Long-Range Research',
        description: 'Healthcare and wellbeing systems built around dignity.',
        details:
          'A care platform direction for health, support, coordination, and human wellbeing designed as a foundational human system.',
        tags: ['Healthcare', 'Wellbeing', 'Coordination'],
      },
    ],
  },
  {
    slug: 'symbiosis',
    id: 'phase-3',
    number: 3,
    name: 'Symbiosis',
    timeframe: '10 to 20 years',
    headline: 'Engineering the system for a thriving world.',
    shortDescription:
      'Living System · Long-range research across frontier transit, clean hydrogen energy, and sustainable agriculture.',
    longDescription:
      'Symbiosis brings people, institutions, science, land, clean energy, and food into a resilient connected system. Every direction here is framed transparently as research-led long-horizon work.',
    currentState:
      'These are long-range research directions that depend on scientific progress, capital, regulation, and partnerships. They are ambitions for future work rather than commercial systems available today.',
    href: '/symbiosis',
    accent: 'Living system',
    lifecycle: 'Long-Range Research',
    projects: [
      {
        name: 'Innvt Transit',
        status: 'Long-Range Research',
        lifecycle: 'Long-Range Research',
        description: 'Exploring the frontiers of quantum science and future transport.',
        details:
          'A long-range interest in quantum entanglement and future movement systems. Quantum teleportation transfers quantum information rather than people or physical matter; its connection to transport remains an open aspiration with no commercial system claimed.',
        tags: ['Quantum research', 'Transit', 'Frontier science'],
        reference: {
          label: 'Background: quantum teleportation (IBM Quantum)',
          href: 'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation',
        },
      },
      {
        name: 'Innvt Energy',
        status: 'Infrastructure Ambition',
        lifecycle: 'Long-Range Research',
        description: 'Hydrogen engine and clean energy systems.',
        details:
          'A clean energy direction focused on practical infrastructure, hydrogen engine research, and energy systems capable of supporting a sustainable civilization.',
        tags: ['Hydrogen', 'Clean energy', 'Infrastructure'],
      },
      {
        name: 'Innvt Agri',
        status: 'Infrastructure Ambition',
        lifecycle: 'Long-Range Research',
        description: 'Sustainable agriculture for resilient communities.',
        details:
          'A food and agriculture direction for land, water, production, distribution, and ecological balance as part of a larger planetary system.',
        tags: ['Agriculture', 'Food systems', 'Sustainability'],
      },
    ],
  },
  {
    slug: 'horizon',
    id: 'phase-4',
    number: 4,
    name: 'Horizon',
    timeframe: 'Future',
    headline: 'Building beyond our known frontier.',
    shortDescription:
      'Known Frontier · Interplanetary responsibility and universal community beyond Earth.',
    longDescription:
      'Horizon looks past the edge of the current map — uniting exoplanet curiosity, interplanetary responsibility, and the conviction that humanity should reach outward in relationship rather than extraction.',
    currentState:
      'This is the furthest horizon of Innvt’s vision. Progress toward Horizon depends entirely on Genesis, Cultivation, and Symbiosis becoming real.',
    href: '/horizon',
    accent: 'Known frontier',
    lifecycle: 'Long-Range Research',
    projects: [
      {
        name: 'Project Expansion',
        status: 'Ultimate Horizon',
        lifecycle: 'Long-Range Research',
        description: 'Going beyond Earth with responsibility.',
        details:
          'An interplanetary direction connected to exoplanet study, cosmic knowledge, and preparing humanity to live and build beyond Earth responsibly.',
        tags: ['Interplanetary', 'Exoplanets', 'Cosmos'],
      },
      {
        name: 'Project Commune',
        status: 'Ultimate Horizon',
        lifecycle: 'Long-Range Research',
        description: 'A universal community of species.',
        details:
          'The ultimate expression of Innvt’s vision: identifying, communicating with, and forming respectful relationships with living species across the universe.',
        tags: ['Interspecies', 'Communication', 'Universal community'],
      },
    ],
  },
];

export function getPhase(slug: PhaseSlug): PhaseContent | undefined {
  return phases.find((phase) => phase.slug === slug);
}

export function requirePhase(slug: PhaseSlug): PhaseContent {
  const phase = getPhase(slug);
  if (!phase) {
    throw new Error(`Unknown phase: ${slug}`);
  }
  return phase;
}
