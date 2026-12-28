import type { Metadata } from 'next';
import PhasePage from '@/components/dom/PhasePage';
import { requirePhase, SITE_URL } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'Genesis — Innvt',
  description:
    'Innvt Genesis turns the Build Beyond vision into practical products: Hestia, Dionysus, Yggdrasil, Education, Sports, Optics, Journey, Reminiscence, and Innvt Drop.',
  alternates: {
    canonical: `${SITE_URL}/genesis`,
  },
  openGraph: {
    title: 'Genesis — Innvt',
    description:
      'The first spark: focused products that earn trust, revenue, and operational strength.',
    url: `${SITE_URL}/genesis`,
    images: [{ url: '/og/genesis.png', width: 1200, height: 630, alt: 'Innvt Genesis' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Genesis — Innvt',
    description:
      'The first spark: focused products that earn trust, revenue, and operational strength.',
    images: ['/og/genesis.png'],
  },
};

export default function GenesisPage() {
  return <PhasePage phase={requirePhase('genesis')} />;
}
