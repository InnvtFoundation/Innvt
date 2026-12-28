export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://innvt.com';

export type PhaseSlug = 'genesis' | 'cultivation' | 'symbiosis' | 'horizon';

export interface PhaseProject {
  name: string;
  status: string;
  description: string;
  details: string;
  tags: string[];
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
  projects: PhaseProject[];
}

export const foundingTeam = [
  'Execution, technology, and legal leadership',
  'Finance and capital discipline',
  'Technology and experience design',
  'Operations and systems execution',
  'Sales, market, and business development',
];

export const phases: PhaseContent[] = [
  {
    slug: 'genesis',
    id: 'phase-1',
    number: 1,
    name: 'Genesis',
    timeframe: 'Now to 10 years',
    headline: 'Architecting the tools for a new reality.',
    shortDescription:
      'Innvt begins by building focused products that can earn trust, revenue, and operational strength.',
    longDescription:
      'Genesis is the first spark: practical products, real users, and the operating discipline required to turn an ambitious vision into a living institution. The immediate focus is Hestia and Dionysus, supported by a wider product constellation that explores family, events, verified identity, research, sport, travel, memory, and internal operating tools.',
    currentState:
      'This is where Innvt currently lives: building traction, validating markets, and choosing the first products strong enough to fund the larger mission.',
    href: '/genesis',
    accent: 'First spark',
    projects: [
      {
        name: 'Hestia',
        status: 'Immediate focus',
        description: 'Connecting generations. Uniting families.',
        details:
          'A family-centric platform bringing family trees and shared histories together, with an events services direction for families and organizations. It is an immediate focus within Genesis.',
        tags: ['Family graph', 'B2C', 'B2B events'],
      },
      {
        name: 'Dionysus',
        status: 'Immediate focus',
        description: 'Where the moments unfold.',
        details:
          'A full-stack Indian event management platform covering guest lists, vendor discovery, budgets, checklists, schedulers, e-cards, communication, event timers, and partner-led monetization inspired by marketplace models that do not force transactions through the app.',
        tags: ['Events', 'Vendor ecosystem', 'India'],
      },
      {
        name: 'Yggdrasil',
        status: 'Concept system',
        description: 'A global identity and genuine portfolio network.',
        details:
          'A verified achievement, certificate, and connection layer for individuals and enterprises: LinkedIn reimagined around trust, evidence, and portable reputation.',
        tags: ['Verified identity', 'Portfolio', 'Enterprise'],
      },
      {
        name: 'Innvt Education',
        status: 'Research platform',
        description: 'Fixing the broken research publication journey.',
        details:
          'A researcher and journal platform shaped by real academic pain: low review quality, delayed review cycles, email-bound communication, and publication follow-up fatigue.',
        tags: ['Researchers', 'Journals', 'Universities'],
      },
      {
        name: 'Innvt Sports',
        status: 'Training ecosystem',
        description: 'Achieve beyond your imagination.',
        details:
          'A sports training and performance direction connected to Innvt Sports Training Centre, competition operations, and the shooting championship world.',
        tags: ['ISTC', 'Training', 'Performance'],
      },
      {
        name: 'Innvt Optics',
        status: 'Exploration',
        description: 'A social and enterprise platform direction.',
        details:
          'A structured placeholder in the Genesis portfolio, reserved for a future product line once the first focus products create enough operational bandwidth.',
        tags: ['Social', 'Enterprise', 'Future line'],
      },
      {
        name: 'Innvt Journey',
        status: 'Exploration',
        description: 'A travel platform rooted in lived curiosity.',
        details:
          'A future product direction for planning, memory, and movement across places, shaped by the same long-range curiosity that drives the wider Innvt roadmap.',
        tags: ['Travel', 'Planning', 'Experience'],
      },
      {
        name: 'Innvt Reminiscence',
        status: 'Exploration',
        description: 'A memory and legacy preservation direction.',
        details:
          'A future product area connected to achievement, remembrance, and personal legacy, with possible overlap into sport, family, and life-story systems.',
        tags: ['Memory', 'Legacy', 'Life stories'],
      },
      {
        name: 'Innvt Drop',
        status: 'Internal backbone',
        description: 'Calendar and messaging tools for Innvt operations.',
        details:
          'A standalone internal toolset for coordination, communication, and operating cadence as the organization grows from early products into a wider system.',
        tags: ['Calendar', 'Messaging', 'Operations'],
      },
    ],
  },
  {
    slug: 'cultivation',
    id: 'phase-2',
    number: 2,
    name: 'Cultivation',
    timeframe: '5 to 8 years',
    headline: 'Creating the space for potential to build.',
    shortDescription:
      'Once the first products are alive, Innvt expands into foundational systems that help people learn, live, coordinate, heal, and exchange value.',
    longDescription:
      'Cultivation is where products become infrastructure. The work shifts from individual tools to the shared environments that allow new tools, communities, and institutions to grow.',
    currentState:
      'These are planned systems, not launch claims. They define the second layer Innvt wants to earn the right to build after Genesis products mature.',
    href: '/cultivation',
    accent: 'Root system',
    projects: [
      {
        name: 'Project Vidya',
        status: 'Foundational research',
        description: 'A new learning, language, and numerical foundation.',
        details:
          'Vidya combines Commune, a universal language with its own speaking, writing, and visual system, with a Base-12 number system inspired by divisibility, historical precedent, and practical counting efficiency.',
        tags: ['Commune', 'Base-12', 'Learning'],
      },
      {
        name: 'Project Economy',
        status: 'Systems design',
        description: 'Reimagining how value moves through communities.',
        details:
          'A future economic systems project focused on healthier incentives, exchange, participation, and resilience once Innvt has enough operating data and institutional trust.',
        tags: ['Value systems', 'Incentives', 'Resilience'],
      },
      {
        name: 'Project Habitat',
        status: 'Systems design',
        description: 'Sustainable living environments for real communities.',
        details:
          'A habitat direction for shelter, environment, energy use, and community design, intended to connect practical living systems with long-range planetary responsibility.',
        tags: ['Sustainable living', 'Environment', 'Community'],
      },
      {
        name: 'Project Care',
        status: 'Systems design',
        description: 'Healthcare and wellbeing systems built around dignity.',
        details:
          'A care platform direction for health, support, coordination, and wellbeing, designed as a foundational human system rather than a narrow service marketplace.',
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
      'Innvt moves from digital foundations into deep infrastructure, clean energy, agriculture, and long-horizon scientific systems.',
    longDescription:
      'Symbiosis brings people, institutions, technology, science, land, energy, and food into a connected system. This phase focuses on research-led infrastructure that could strengthen the communities supported by the earlier work.',
    currentState:
      'These are long-range research directions that depend on scientific progress, capital, regulation, and partnerships. They are ambitions for future work, rather than systems available today.',
    href: '/symbiosis',
    accent: 'Living system',
    projects: [
      {
        name: 'Innvt Transit',
        status: 'Long-range research',
        description: 'Exploring the frontiers of quantum science and future transport.',
        details:
          'A long-range interest in quantum entanglement and future movement systems. Quantum teleportation transfers quantum information, rather than people or objects; its connection to transport remains an open aspiration, with no commercial system claimed here.',
        tags: ['Quantum research', 'Transit', 'Frontier science'],
        reference: {
          label: 'Background: quantum teleportation',
          href: 'https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation',
        },
      },
      {
        name: 'Innvt Energy',
        status: 'Infrastructure ambition',
        description: 'Hydrogen engine and clean energy systems.',
        details:
          'A clean energy direction focused on practical infrastructure, hydrogen engine research, and energy systems that can support a sustainable civilization.',
        tags: ['Hydrogen', 'Clean energy', 'Infrastructure'],
      },
      {
        name: 'Innvt Agri',
        status: 'Infrastructure ambition',
        description: 'Sustainable agriculture for resilient communities.',
        details:
          'A food and agriculture direction for land, water, production, distribution, and ecological balance as part of a larger planetary operating system.',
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
      'Innvt’s endgame is not only better tools on Earth, but a civilization capable of reaching outward with responsibility and friendship.',
    longDescription:
      'Horizon is where the work looks past the edge of the current map. It connects interplanetary expansion, exoplanet curiosity, cosmic research, and the belief that humanity should become a species capable of relationship, not only extraction.',
    currentState:
      'This is the furthest horizon of Innvt’s vision. Progress toward it depends on the products, foundations, and infrastructure of the earlier phases becoming real.',
    href: '/horizon',
    accent: 'Known frontier',
    projects: [
      {
        name: 'Project Expansion',
        status: 'Ultimate horizon',
        description: 'Going beyond Earth with responsibility.',
        details:
          'An interplanetary direction connected to exoplanet study, cosmic knowledge, and the long project of preparing humanity to live and build beyond Earth.',
        tags: ['Interplanetary', 'Exoplanets', 'Cosmos'],
      },
      {
        name: 'Project Commune',
        status: 'Ultimate horizon',
        description: 'A universal community of species.',
        details:
          'The final expression of Innvt’s vision: identifying, communicating with, and forming respectful relationships with living species across the universe.',
        tags: ['Interspecies', 'Communication', 'Universal community'],
      },
    ],
  },
];

export function getPhase(slug: PhaseSlug) {
  return phases.find((phase) => phase.slug === slug);
}

export function requirePhase(slug: PhaseSlug) {
  const phase = getPhase(slug);
  if (!phase) {
    throw new Error(`Unknown phase: ${slug}`);
  }
  return phase;
}
