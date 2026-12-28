import type { Metadata } from 'next';
import PhasePage from '@/components/dom/PhasePage';
import { SITE_URL } from '@/lib/content/config';
import { requirePhase } from '@/lib/content/vision';

export const metadata: Metadata = {
  title: 'Genesis — Innvt',
  description:
    'Innvt Genesis builds our core Rust/Spatial substrate (Ava Core, Ava, Omega OS, Framework) and nine canonical Umbrella products alongside preserved long-range R&D explorations.',
  alternates: {
    canonical: `${SITE_URL}/genesis`,
  },
  openGraph: {
    title: 'Genesis — Innvt',
    description:
      'The first spark: sovereign intelligence substrate and nine canonical Umbrella brands.',
    url: `${SITE_URL}/genesis`,
    images: [{ url: '/og/genesis.png', width: 1200, height: 630, alt: 'Innvt Genesis' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Genesis — Innvt',
    description:
      'The first spark: sovereign intelligence substrate and nine canonical Umbrella brands.',
    images: ['/og/genesis.png'],
  },
};

export default function GenesisPage() {
  return <PhasePage phase={requirePhase('genesis')} />;
}
