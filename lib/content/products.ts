import { PENDING_HUMAN_INPUT, siteConfig, type LifecycleStatus, type ProductSlug } from './config';

export interface UmbrellaProduct {
  slug: ProductSlug;
  name: string;
  category: string;
  shortCategory: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  brandToken: string;
  brandTextToken: string;
  stackLabel: string;
  status: LifecycleStatus;
  primaryPhase: 'genesis' | 'cultivation' | 'symbiosis' | 'horizon';
  portalUrl: string | null;
  portalLabel: string;
  legacyNote?: string;
}

export interface ExternalPartnerSpotlight {
  ecosystem: string;
  badge: string;
  name: string;
  description: string;
  brandToken: string;
  brandTextToken: string;
  connectedProduct: string;
  status: LifecycleStatus;
}

export const umbrellaProducts: UmbrellaProduct[] = [
  {
    slug: 'tapal',
    name: 'Tapal',
    category: 'Email & Communications',
    shortCategory: 'Email & Comms',
    tagline: 'Private, local-first email built for clarity.',
    shortDescription: 'Local-first, private email and communications built for clarity.',
    longDescription:
      'Local-first, private email and communications engineered for speed, user ownership, and open interoperability.',
    brandToken: 'var(--brand-tapal)',
    brandTextToken: 'var(--brand-tapal-text)',
    stackLabel: 'Framework + Ava FFI',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.tapal,
    portalLabel: siteConfig.productPortalUrls.tapal ? 'Open Tapal Portal' : `Portal: ${PENDING_HUMAN_INPUT}`,
    legacyNote: 'Supersedes earlier internal Innvt Drop messaging concept.',
  },
  {
    slug: 'kanakkupilla',
    name: 'Kanakkupilla',
    category: 'Personal Wealth',
    shortCategory: 'Personal Wealth',
    tagline: 'Private personal finance and wealth clarity.',
    shortDescription: 'Private personal finance, ledger clarity, and wealth stewardship.',
    longDescription:
      'Private personal finance, multi-currency ledger clarity, and sovereign household wealth stewardship without ad-tech surveillance.',
    brandToken: 'var(--brand-kanakkupilla)',
    brandTextToken: 'var(--brand-kanakkupilla-text)',
    stackLabel: 'Framework + Ava FFI',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.kanakkupilla,
    portalLabel: siteConfig.productPortalUrls.kanakkupilla
      ? 'Open Kanakkupilla Portal'
      : `Portal: ${PENDING_HUMAN_INPUT}`,
  },
  {
    slug: 'aquavelle',
    name: 'Aquavelle',
    category: 'Water & Commerce',
    shortCategory: 'Water & Commerce',
    tagline: 'Clean hydration commerce and delivery operations.',
    shortDescription: 'Sustainable hydration commerce and delivery operations.',
    longDescription:
      'Clean hydration commerce, logistics transparency, and sustainable water delivery operations.',
    brandToken: 'var(--brand-aquavelle)',
    brandTextToken: 'var(--brand-aquavelle-text)',
    stackLabel: 'Framework + Ava FFI',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.aquavelle,
    portalLabel: siteConfig.productPortalUrls.aquavelle
      ? 'Open Aquavelle Portal'
      : `Portal: ${PENDING_HUMAN_INPUT}`,
  },
  {
    slug: 'brahmand',
    name: 'Brahmand',
    category: 'Metaverse & Omniverse Engine',
    shortCategory: 'Metaverse & Omniverse',
    tagline: 'Real-Physics AR/VR + 2D Spatial Metaverse & Omniverse Engine.',
    shortDescription:
      'Real-physics AR/VR + 2D spatial metaverse & omniverse engine in pure Rust + wgpu/Metal + Ava.',
    longDescription:
      'Real-physics AR/VR + 2D spatial metaverse and omniverse engine in pure Rust + wgpu/Metal, powered natively by Ava (Ava Core + MemKernel) — beginning with a 1:1 true-scale photorealistic live Solar System (NASA/JPL DE440, live IAS15 + 1PN GR, zero mocks) scaling across the Milky Way, extragalactic cosmos, deep time, and AR Earth Time-Window across desktop, mobile, Vision Pro, Android XR, and Meta Quest.',
    brandToken: 'var(--brand-brahmand)',
    brandTextToken: 'var(--brand-brahmand-text)',
    stackLabel: 'Pure Rust + wgpu/Metal + Ava Core',
    status: 'Active Development',
    primaryPhase: 'horizon',
    portalUrl: siteConfig.productPortalUrls.brahmand,
    portalLabel: siteConfig.productPortalUrls.brahmand
      ? 'Open Brahmand Portal'
      : `Portal: ${PENDING_HUMAN_INPUT}`,
  },
  {
    slug: 'rashtreeya',
    name: 'Rashtreeya',
    category: 'Civic & Political Literacy',
    shortCategory: 'Civic Literacy',
    tagline: 'Strictly non-partisan civic & political literacy.',
    shortDescription:
      'Strictly non-partisan civic & political literacy in 22 Indian languages.',
    longDescription:
      'Strictly non-partisan civic and political literacy crafted in Indian Tricolour Civic Glassmorphism — starting with India’s 22 scheduled languages and scaling globally.',
    brandToken: 'var(--brand-rashtreeya)',
    brandTextToken: 'var(--brand-rashtreeya-text)',
    stackLabel: 'Framework + Ava + MemKernel',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.rashtreeya,
    portalLabel: siteConfig.productPortalUrls.rashtreeya
      ? 'Open Rashtreeya Portal'
      : `Portal: ${PENDING_HUMAN_INPUT}`,
  },
  {
    slug: 'palma',
    name: 'Palma',
    category: 'Family & Ancestral Heritage',
    shortCategory: 'Family & Heritage',
    tagline: 'Connecting Generations. Uniting Families.',
    shortDescription:
      'Connecting Generations. Uniting Families. Trees, stories & gatherings.',
    longDescription:
      '“Connecting Generations. Uniting Families.” Local-first multi-generational family trees, stories, ancestral roots, milestones, and family gatherings in Heritage Nilavilakku Maroon Glass.',
    brandToken: 'var(--brand-palma)',
    brandTextToken: 'var(--brand-palma-text)',
    stackLabel: 'Framework + Ava + MemKernel',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.palma,
    portalLabel: siteConfig.productPortalUrls.palma ? 'Open Palma Portal' : `Portal: ${PENDING_HUMAN_INPUT}`,
    legacyNote: 'Evolves earlier Genesis Hestia family concept.',
  },
  {
    slug: 'godha',
    name: 'Godha',
    category: 'Sports & Championships',
    shortCategory: 'Sports & Dojos',
    tagline: 'Achieve beyond your imagination.',
    shortDescription:
      'Achieve beyond your imagination. Championships + Godha Connect partner Puliyanmakkal Shotokan Karate.',
    longDescription:
      '“Achieve beyond your imagination.” End-to-end sports training centres, athlete development, and precision championship operations in Kinetic Championship Volt Glass, extensible to external dojos through Godha Connect.',
    brandToken: 'var(--brand-godha)',
    brandTextToken: 'var(--brand-godha-text)',
    stackLabel: 'Framework + Ava + Godha Connect',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.godha,
    portalLabel: siteConfig.productPortalUrls.godha ? 'Open Godha Portal' : `Portal: ${PENDING_HUMAN_INPUT}`,
    legacyNote: 'Evolves earlier Genesis Innvt Sports concept.',
  },
  {
    slug: 'folium',
    name: 'Folium',
    category: 'Global ID & Portfolio',
    shortCategory: 'Global ID',
    tagline: 'Global ID & Genuine Portfolio — built on verified proof, not claims.',
    shortDescription:
      'Global ID & Genuine Portfolio — built on verified proof, not claims.',
    longDescription:
      '“Global ID & Genuine Portfolio — built on verified proof, not claims.” Cryptographic Global ID, portable verified achievement portfolio, and enterprise credentialing in Sovereign Verified Teal Glass.',
    brandToken: 'var(--brand-folium)',
    brandTextToken: 'var(--brand-folium-text)',
    stackLabel: 'Framework + Ava FFI',
    status: 'Active Development',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.folium,
    portalLabel: siteConfig.productPortalUrls.folium ? 'Open Folium Portal' : `Portal: ${PENDING_HUMAN_INPUT}`,
    legacyNote: 'Evolves earlier Genesis Yggdrasil identity concept.',
  },
  {
    slug: 'ministers-of-state',
    name: 'MinistersOfState',
    category: 'Bevy Rust Governance Game',
    shortCategory: 'Bevy Rust Game',
    tagline: 'Bevy pure-Rust political & governance strategy simulation.',
    shortDescription:
      'Pure-Rust Bevy political & governance simulation linked with Rashtreeya.',
    longDescription:
      'Pure-Rust Bevy political and governance strategy simulation powered natively by Ava, Ava Core, and MemKernel for desktop and mobile platforms, linked directly and indirectly with Rashtreeya under the Innvt umbrella.',
    brandToken: 'var(--brand-minister)',
    brandTextToken: 'var(--brand-minister-text)',
    stackLabel: 'Bevy Pure Rust + Ava Core',
    status: 'Upcoming',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls['ministers-of-state'],
    portalLabel: siteConfig.productPortalUrls['ministers-of-state']
      ? 'Open MinistersOfState Portal'
      : `Portal: ${PENDING_HUMAN_INPUT}`,
  },
  {
    slug: 'veillumina',
    name: 'Veillumina',
    category: 'Active Incubation Brand',
    shortCategory: 'Incubation Brand',
    tagline: 'Faceted light & emerging brand incubation under the Innvt ecosystem.',
    shortDescription:
      'Active incubation brand exploring next-generation craft and luminous digital expression.',
    longDescription:
      'Active incubation brand under VeilluminaFoundation exploring next-generation craft, visual identity, and emerging product concepts nurtured alongside Innvt’s Genesis foundation.',
    brandToken: 'var(--brand-veillumina)',
    brandTextToken: 'var(--brand-veillumina-text)',
    stackLabel: 'Next.js Showcase · Incubation',
    status: 'Upcoming',
    primaryPhase: 'genesis',
    portalUrl: siteConfig.productPortalUrls.veillumina,
    portalLabel: siteConfig.productPortalUrls.veillumina
      ? 'Open Veillumina Portal'
      : `Portal: ${PENDING_HUMAN_INPUT}`,
  },
];

export const godhaConnectPartner: ExternalPartnerSpotlight = {
  ecosystem: 'Godha Connect · External Institution Ecosystem',
  badge: 'Flagship Partner #1',
  name: 'Puliyanmakkal Shotokan Karate',
  description:
    'Registered Shotokan Karate association serving as Flagship External Partner #1 connected to Godha’s multi-tenant external institution and dojo platform (Godha Connect) — demonstrating how independent sports institutions integrate cleanly with the Innvt ecosystem while owning their own public brand.',
  brandToken: 'var(--brand-godha)',
  brandTextToken: 'var(--brand-godha-text)',
  connectedProduct: 'Godha',
  status: 'Active Development',
};
