export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://innvt.com').replace(/\/+$/, '');

export const PENDING_HUMAN_INPUT = '[PENDING HUMAN INPUT]' as const;

export type LifecycleStatus =
  | 'Active Development'
  | 'Internal Preview'
  | 'Upcoming'
  | 'Long-Range Research';

export type ProductSlug =
  | 'tapal'
  | 'kanakkupilla'
  | 'aquavelle'
  | 'brahmand'
  | 'rashtreeya'
  | 'palma'
  | 'godha'
  | 'folium'
  | 'ministers-of-state'
  | 'veillumina';

export interface InnvtSiteConfig {
  canonicalSiteUrl: string;
  alternateHost: string;
  hostingTarget: string;
  sourceLicense: string;
  githubOrgUrl: string | null;
  websiteRepoUrl: string | null;
  publicContactChannel: string | null;
  privateSecurityChannel: string | null;
  conductReportingChannel: string | null;
  productPortalUrls: Record<ProductSlug, string | null>;
}

/**
 * Single parameterized configuration source for all external factual, legal,
 * and portal links. Unconfirmed channels intentionally stay null / pending so
 * no unverified email address, repository URL, or license grant is ever invented.
 */
export const siteConfig: InnvtSiteConfig = {
  canonicalSiteUrl: SITE_URL,
  alternateHost: 'www.innvt.com',
  hostingTarget: 'Next.js 16.5.3 Standalone (Traefik v3 / Docker)',
  sourceLicense: 'Apache-2.0',
  githubOrgUrl: 'https://github.com/InnvtFoundation',
  websiteRepoUrl: 'https://github.com/InnvtFoundation/Innvt',
  publicContactChannel: null,
  privateSecurityChannel: null,
  conductReportingChannel: null,
  productPortalUrls: {
    tapal: null,
    kanakkupilla: null,
    aquavelle: null,
    brahmand: null,
    rashtreeya: null,
    palma: null,
    godha: null,
    folium: null,
    'ministers-of-state': null,
    veillumina: null,
  },
};

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNavItems: NavItem[] = [
  { label: 'Genesis', href: '/genesis' },
  { label: 'Cultivation', href: '/cultivation' },
  { label: 'Symbiosis', href: '/symbiosis' },
  { label: 'Horizon', href: '/horizon' },
];

export const secondaryNavItems: NavItem[] = [
  { label: 'Technology', href: '/technology' },
  { label: 'Products', href: '/products' },
  { label: 'Vision', href: '/vision' },
  { label: 'About', href: '/about' },
  { label: 'Trust', href: '/trust' },
  { label: 'Contact', href: '/contact' },
];

export const publicRoutePaths = [
  '/',
  '/technology',
  '/products',
  '/vision',
  '/genesis',
  '/cultivation',
  '/symbiosis',
  '/horizon',
  '/about',
  '/trust',
  '/contact',
] as const;
