import type { LifecycleStatus } from './config';

export type PhaseSlug = 'genesis' | 'cultivation' | 'symbiosis' | 'horizon';

export interface PhaseShowcaseItem {
  id: string;
  name: string;
  role: string;
  summary: string;
  status: string;
  accentToken: string;
  accentTextToken: string;
  href: string;
}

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
  scaleLabel: string;
  timeframe: string;
  headline: string;
  shortDescription: string;
  longDescription: string;
  currentState: string;
  href: string;
  accent: string;
  lifecycle: LifecycleStatus;
  constellationProducts: PhaseShowcaseItem[];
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
    summary: 'Pure-Rust offline intelligence paired with luminous, human-first spatial craft.',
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
    scaleLabel: 'Atomic Scale',
    timeframe: 'Now to 10 years',
    headline: 'Architecting sovereign intelligence and focused products.',
    shortDescription:
      'The first spark: practical, local-first products earning trust, real users, and operational strength.',
    longDescription:
      'Genesis is where Innvt lives today: engineering our shared pure-Rust intelligence and spatial substrate (Ava Core, Ava, Omega OS, Framework) alongside sovereign consumer, civic, family, sports, identity, governance simulation, and incubation brands. Earlier concepts evolved cleanly into Palma (from Hestia), Folium (from Yggdrasil), Godha (from Innvt Sports), and Tapal (from Innvt Drop), while early exploratory ideas remain preserved honestly on the Long-Range R&D shelf below.',
    currentState:
      'Active development today: 4 core Rust/Spatial substrate pillars + 10 canonical brands (Tapal, Kanakkupilla, Aquavelle, Rashtreeya, Palma, Godha, Folium, MinistersOfState, Veillumina, and Brahmand) + Flagship External Partner #1 Puliyanmakkal Shotokan Karate via Godha Connect.',
    href: '/genesis',
    accent: 'First spark',
    lifecycle: 'Active Development',
    constellationProducts: [
      {
        id: 'tapal',
        name: 'Tapal',
        role: 'Email & Comms',
        summary: 'Private, local-first email and communications built for clarity.',
        status: 'Active Development',
        accentToken: 'var(--brand-tapal)',
        accentTextToken: 'var(--brand-tapal-text)',
        href: '/products#tapal',
      },
      {
        id: 'kanakkupilla',
        name: 'Kanakkupilla',
        role: 'Personal Wealth',
        summary: 'Sovereign personal finance, multi-currency ledger, and wealth clarity.',
        status: 'Active Development',
        accentToken: 'var(--brand-kanakkupilla)',
        accentTextToken: 'var(--brand-kanakkupilla-text)',
        href: '/products#kanakkupilla',
      },
      {
        id: 'aquavelle',
        name: 'Aquavelle',
        role: 'Water & Commerce',
        summary: 'Clean hydration commerce and transparent delivery operations.',
        status: 'Active Development',
        accentToken: 'var(--brand-aquavelle)',
        accentTextToken: 'var(--brand-aquavelle-text)',
        href: '/products#aquavelle',
      },
      {
        id: 'rashtreeya',
        name: 'Rashtreeya',
        role: 'Civic Literacy',
        summary: 'Strictly non-partisan civic & political literacy across 22 Indian languages.',
        status: 'Active Development',
        accentToken: 'var(--brand-rashtreeya)',
        accentTextToken: 'var(--brand-rashtreeya-text)',
        href: '/products#rashtreeya',
      },
      {
        id: 'palma',
        name: 'Palma',
        role: 'Family Heritage',
        summary: 'Connecting generations and uniting families through living heritage trees.',
        status: 'Active Development',
        accentToken: 'var(--brand-palma)',
        accentTextToken: 'var(--brand-palma-text)',
        href: '/products#palma',
      },
      {
        id: 'godha',
        name: 'Godha',
        role: 'Sports & Dojos',
        summary: 'Sports training & championships + Godha Connect partner Puliyanmakkal Shotokan Karate.',
        status: 'Active Development',
        accentToken: 'var(--brand-godha)',
        accentTextToken: 'var(--brand-godha-text)',
        href: '/products#godha',
      },
      {
        id: 'folium',
        name: 'Folium',
        role: 'Global ID',
        summary: 'Cryptographic Global ID & Genuine Portfolio built on verified proof.',
        status: 'Active Development',
        accentToken: 'var(--brand-folium)',
        accentTextToken: 'var(--brand-folium-text)',
        href: '/products#folium',
      },
      {
        id: 'ministers-of-state',
        name: 'MinistersOfState',
        role: 'Bevy Rust Game',
        summary: 'Pure-Rust Bevy governance & political strategy simulation powered by Ava Core.',
        status: 'Upcoming',
        accentToken: 'var(--brand-minister)',
        accentTextToken: 'var(--brand-minister-text)',
        href: '/products#ministers-of-state',
      },
      {
        id: 'veillumina',
        name: 'Veillumina',
        role: 'Incubation Brand',
        summary: 'Active incubation brand exploring faceted light and luminous digital craft.',
        status: 'Upcoming',
        accentToken: 'var(--brand-veillumina)',
        accentTextToken: 'var(--brand-veillumina-text)',
        href: '/products#veillumina',
      },
      {
        id: 'brahmand-genesis',
        name: 'Brahmand',
        role: 'Seeded Here → Horizon',
        summary: 'Real-physics pure-Rust AR/VR + 2D Metaverse & Omniverse Engine seeded in Genesis.',
        status: 'Active Development',
        accentToken: 'var(--brand-brahmand)',
        accentTextToken: 'var(--brand-brahmand-text)',
        href: '/products#brahmand',
      },
    ],
    projects: [
      {
        name: 'Core Substrate (Ava Core · Ava · Omega OS · Framework)',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description:
          'Sovereign offline Rust inference, OS intelligence backbone, and shared multi-device spatial runtime.',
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
          'Tapal (private local-first email superseding early Innvt Drop), Kanakkupilla (private personal wealth & multi-currency ledger), and Aquavelle (clean hydration commerce & logistics).',
        tags: ['Tapal', 'Kanakkupilla', 'Aquavelle'],
        accentToken: 'var(--brand-tapal)',
      },
      {
        name: 'Rashtreeya · Palma · Folium',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description:
          'Non-partisan civic literacy, multi-generational family heritage, and cryptographic Global ID.',
        details:
          'Rashtreeya (strictly non-partisan civic literacy across 22 Indian languages), Palma (“Connecting Generations. Uniting Families”, evolved from Hestia), and Folium (cryptographic Global ID & Genuine Portfolio, evolved from Yggdrasil).',
        tags: ['Rashtreeya', 'Palma', 'Folium'],
        accentToken: 'var(--brand-palma)',
      },
      {
        name: 'Godha · MinistersOfState · Veillumina · Brahmand',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description:
          'Sports championships, Bevy Rust governance simulation, brand incubation, and the seeded Omniverse engine.',
        details:
          'Godha (evolved from Innvt Sports, plus Godha Connect partner Puliyanmakkal Shotokan Karate), MinistersOfState (pure-Rust Bevy governance game), Veillumina (active incubation brand), and Brahmand (real-physics pure-Rust + wgpu/Metal + Ava engine bridging toward Symbiosis and Horizon).',
        tags: ['Godha', 'MinistersOfState', 'Veillumina', 'Brahmand'],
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
    scaleLabel: 'Molecular Scale',
    timeframe: '5 to 8 years',
    headline: 'Creating the space for potential to build.',
    shortDescription:
      'Atoms bond into living root systems — shared institutional foundations for learning, economy, habitat, and dignified care.',
    longDescription:
      'Cultivation is where focused Genesis products compound into societal infrastructure. The work shifts from standalone tools to shared living foundations that empower communities to learn, coordinate, heal, and exchange value sustainably — anchored by civic, family, identity, and human-potential roots seeded in Genesis.',
    currentState:
      'Planned institutional systems, not launch claims. They define the second layer Innvt aims to earn the right to build as Genesis roots (Rashtreeya, Palma, Folium, Godha) mature.',
    href: '/cultivation',
    accent: 'Root system',
    lifecycle: 'Long-Range Research',
    constellationProducts: [
      {
        id: 'project-vidya',
        name: 'Project Vidya',
        role: 'Commune + Base-12',
        summary: 'Universal language and Base-12 numerical foundation for lifelong learning.',
        status: 'Foundational Research',
        accentToken: 'var(--accent-prism-violet)',
        accentTextToken: 'var(--accent-prism-violet-text)',
        href: '/cultivation',
      },
      {
        id: 'project-economy',
        name: 'Project Economy',
        role: 'Community Value',
        summary: 'Transparent value circulation, healthier incentives, and resilient exchange.',
        status: 'Systems Design',
        accentToken: 'var(--accent-corporate-gold)',
        accentTextToken: 'var(--accent-corporate-gold)',
        href: '/cultivation',
      },
      {
        id: 'project-habitat',
        name: 'Project Habitat',
        role: 'Living Environments',
        summary: 'Sustainable shelter, energy stewardship, and community ecological design.',
        status: 'Systems Design',
        accentToken: 'var(--brand-brahmand)',
        accentTextToken: 'var(--brand-brahmand-text)',
        href: '/cultivation',
      },
      {
        id: 'project-care',
        name: 'Project Care',
        role: 'Dignified Wellbeing',
        summary: 'Healthcare and human-support systems engineered around personal dignity.',
        status: 'Systems Design',
        accentToken: 'var(--brand-aquavelle)',
        accentTextToken: 'var(--brand-aquavelle-text)',
        href: '/cultivation',
      },
      {
        id: 'cultivation-roots',
        name: 'Seeded Roots: Rashtreeya · Palma · Folium · Godha',
        role: 'Genesis → Cultivation Bridge',
        summary: 'Active Genesis platforms laying civic, generational, trust, and human-potential roots.',
        status: 'Active Bridge',
        accentToken: 'var(--brand-rashtreeya)',
        accentTextToken: 'var(--brand-rashtreeya-text)',
        href: '/products',
      },
    ],
    projects: [
      {
        name: 'Project Vidya',
        status: 'Foundational Research',
        lifecycle: 'Long-Range Research',
        description: 'A new learning, language, and numerical foundation.',
        details:
          'Vidya combines Commune, a universal language with its own speaking, writing, and visual system, with a Base-12 number system inspired by divisibility, historical precedent, and practical counting efficiency.',
        tags: ['Commune', 'Base-12', 'Learning'],
        accentToken: 'var(--accent-prism-violet)',
      },
      {
        name: 'Project Economy',
        status: 'Systems Design',
        lifecycle: 'Long-Range Research',
        description: 'Reimagining how value moves through communities.',
        details:
          'A future economic systems direction focused on healthier incentives, transparent exchange, participation, and resilience once Innvt has earned deep operating trust.',
        tags: ['Value systems', 'Incentives', 'Resilience'],
        accentToken: 'var(--accent-corporate-gold)',
      },
      {
        name: 'Project Habitat',
        status: 'Systems Design',
        lifecycle: 'Long-Range Research',
        description: 'Sustainable living environments for real communities.',
        details:
          'A habitat direction connecting shelter, energy stewardship, environment, and community design with long-range planetary responsibility.',
        tags: ['Sustainable living', 'Environment', 'Community'],
        accentToken: 'var(--brand-brahmand)',
      },
      {
        name: 'Project Care',
        status: 'Systems Design',
        lifecycle: 'Long-Range Research',
        description: 'Healthcare and wellbeing systems built around dignity.',
        details:
          'A care platform direction for health, support, coordination, and human wellbeing designed as a foundational human system.',
        tags: ['Healthcare', 'Wellbeing', 'Coordination'],
        accentToken: 'var(--brand-aquavelle)',
      },
    ],
  },
  {
    slug: 'symbiosis',
    id: 'phase-3',
    number: 3,
    name: 'Symbiosis',
    scaleLabel: 'Solar Scale',
    timeframe: '10 to 20 years',
    headline: 'Engineering the system for a thriving world.',
    shortDescription:
      'Planetary harmony: frontier transit, clean hydrogen energy, sustainable agriculture, and Brahmand’s live 1:1 Solar System bridge.',
    longDescription:
      'Symbiosis brings people, institutions, science, land, clean energy, and planetary simulation into a resilient connected system. Every infrastructure direction is framed honestly as research-led long-horizon work, bridged today by Brahmand’s true-scale live Solar System engine.',
    currentState:
      'Long-range planetary research directions (Transit, Energy, Agri) bridged by Brahmand’s active 1:1 live NASA/JPL DE440 Solar System physics engine.',
    href: '/symbiosis',
    accent: 'Living system',
    lifecycle: 'Long-Range Research',
    constellationProducts: [
      {
        id: 'innvt-transit',
        name: 'Innvt Transit',
        role: 'Quantum Frontier Research',
        summary: 'Long-range study of quantum information and future transport frontiers.',
        status: 'Long-Range Research',
        accentToken: 'var(--accent-prism-violet)',
        accentTextToken: 'var(--accent-prism-violet-text)',
        href: '/symbiosis',
      },
      {
        id: 'innvt-energy',
        name: 'Innvt Energy',
        role: 'Clean Hydrogen',
        summary: 'Hydrogen engine and clean energy systems for sustainable civilization.',
        status: 'Infrastructure Ambition',
        accentToken: 'var(--brand-kanakkupilla)',
        accentTextToken: 'var(--brand-kanakkupilla-text)',
        href: '/symbiosis',
      },
      {
        id: 'innvt-agri',
        name: 'Innvt Agri',
        role: 'Ecological Agriculture',
        summary: 'Sustainable food, water, land, and ecological balance systems.',
        status: 'Infrastructure Ambition',
        accentToken: 'var(--brand-godha)',
        accentTextToken: 'var(--brand-godha-text)',
        href: '/symbiosis',
      },
      {
        id: 'brahmand-solar',
        name: 'Brahmand · Solar System Bridge',
        role: 'Live 1:1 DE440 Physics',
        summary: 'Active 1:1 true-scale photorealistic Solar System (NASA/JPL DE440, IAS15 + 1PN GR, zero mocks).',
        status: 'Active Development',
        accentToken: 'var(--brand-brahmand)',
        accentTextToken: 'var(--brand-brahmand-text)',
        href: '/products#brahmand',
      },
    ],
    projects: [
      {
        name: 'Brahmand — 1:1 Live Solar System Bridge',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description: 'True-scale real-physics Solar System & planetary Earth Time-Window.',
        details:
          'Milestone 1 of Brahmand’s pure-Rust wgpu/Metal engine: live NASA/JPL DE440 ephemerides, IAS15 + 1PN General Relativity orbital integration, realistic NOAA solar dynamics, infinite zoom, and zero mock data — bridging Symbiosis’s planetary vision with live engineering today.',
        tags: ['Brahmand', 'NASA/JPL DE440', 'Pure Rust + wgpu/Metal'],
        accentToken: 'var(--brand-brahmand)',
      },
      {
        name: 'Innvt Transit',
        status: 'Long-Range Research',
        lifecycle: 'Long-Range Research',
        description: 'Exploring the frontiers of quantum science and future transport.',
        details:
          'A long-range interest in quantum entanglement and future movement systems. Quantum teleportation transfers quantum information rather than people or physical matter; its connection to transport remains an open aspiration with no commercial system claimed.',
        tags: ['Quantum research', 'Transit', 'Frontier science'],
        accentToken: 'var(--accent-prism-violet)',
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
        accentToken: 'var(--brand-kanakkupilla)',
      },
      {
        name: 'Innvt Agri',
        status: 'Infrastructure Ambition',
        lifecycle: 'Long-Range Research',
        description: 'Sustainable agriculture for resilient communities.',
        details:
          'A food and agriculture direction for land, water, production, distribution, and ecological balance as part of a larger planetary system.',
        tags: ['Agriculture', 'Food systems', 'Sustainability'],
        accentToken: 'var(--brand-godha)',
      },
    ],
  },
  {
    slug: 'horizon',
    id: 'phase-4',
    number: 4,
    name: 'Horizon',
    scaleLabel: 'Galactic Scale',
    timeframe: 'Future',
    headline: 'Building beyond our known frontier.',
    shortDescription:
      'Across the spiral galaxy: Brahmand’s Omniverse engine, interplanetary responsibility, and a universal community of species.',
    longDescription:
      'Horizon looks past the edge of the current map — uniting Brahmand’s true-scale cosmic engine (Milky Way, 6,488+ NASA exoplanets, extragalactic cosmos, deep time) with interplanetary responsibility and the conviction that humanity should reach outward in relationship rather than extraction.',
    currentState:
      'Innvt’s furthest frontier — propelled today by Brahmand’s real-physics cosmic engine and earned step-by-step through Genesis, Cultivation, and Symbiosis.',
    href: '/horizon',
    accent: 'Known frontier',
    lifecycle: 'Long-Range Research',
    constellationProducts: [
      {
        id: 'brahmand-omniverse',
        name: 'Brahmand · Omniverse Engine',
        role: 'Real-Physics AR/VR + 2D Cosmos',
        summary: 'Pure-Rust wgpu/Metal + Ava engine scaling from Solar System to Milky Way, 6,488+ exoplanets & galaxies.',
        status: 'Active Development',
        accentToken: 'var(--brand-brahmand)',
        accentTextToken: 'var(--brand-brahmand-text)',
        href: '/products#brahmand',
      },
      {
        id: 'project-expansion',
        name: 'Project Expansion',
        role: 'Interplanetary Responsibility',
        summary: 'Exoplanet study, cosmic knowledge, and building responsibly beyond Earth.',
        status: 'Ultimate Horizon',
        accentToken: 'var(--accent-corporate-gold)',
        accentTextToken: 'var(--accent-corporate-gold)',
        href: '/horizon',
      },
      {
        id: 'project-commune',
        name: 'Project Commune',
        role: 'Universal Community',
        summary: 'Identifying, communicating with, and forming respectful relationships across the universe.',
        status: 'Ultimate Horizon',
        accentToken: 'var(--brand-omega)',
        accentTextToken: 'var(--brand-omega-text)',
        href: '/horizon',
      },
    ],
    projects: [
      {
        name: 'Brahmand — Real-Physics Metaverse & Omniverse Engine',
        status: 'Active Development',
        lifecycle: 'Active Development',
        description:
          'From 1:1 Solar System across the Milky Way, 6,488+ NASA exoplanets, and extragalactic deep space.',
        details:
          'Pure-Rust wgpu/Metal spatial metaverse and omniverse engine powered natively by Ava (Ava Core + MemKernel) across Desktop, Mobile, Vision Pro, Android XR, and Meta Quest — zero mock data, real orbital physics, and infinite cosmic scale.',
        tags: ['Brahmand', 'Omniverse', 'Exoplanets', 'Pure Rust + wgpu/Metal'],
        accentToken: 'var(--brand-brahmand)',
      },
      {
        name: 'Project Expansion',
        status: 'Ultimate Horizon',
        lifecycle: 'Long-Range Research',
        description: 'Going beyond Earth with responsibility.',
        details:
          'An interplanetary direction connected to exoplanet study, cosmic knowledge, and preparing humanity to live and build beyond Earth responsibly.',
        tags: ['Interplanetary', 'Exoplanets', 'Cosmos'],
        accentToken: 'var(--accent-corporate-gold)',
      },
      {
        name: 'Project Commune',
        status: 'Ultimate Horizon',
        lifecycle: 'Long-Range Research',
        description: 'A universal community of species.',
        details:
          'The ultimate expression of Innvt’s vision: identifying, communicating with, and forming respectful relationships with living species across the universe.',
        tags: ['Interspecies', 'Communication', 'Universal community'],
        accentToken: 'var(--brand-omega)',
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
