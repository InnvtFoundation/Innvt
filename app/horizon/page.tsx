import type { Metadata } from 'next';
import PhasePage from '@/components/dom/PhasePage';
import { requirePhase, SITE_URL } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'Horizon — Innvt',
  description:
    'Innvt Horizon holds the long-range vision: Expansion beyond Earth and Commune as a universal community of species.',
  alternates: {
    canonical: `${SITE_URL}/horizon`,
  },
  openGraph: {
    title: 'Horizon — Innvt',
    description:
      'The interplanetary and interspecies horizon of the Build Beyond mission.',
    url: `${SITE_URL}/horizon`,
    images: [{ url: '/og/horizon.png', width: 1200, height: 630, alt: 'Innvt Horizon' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Horizon — Innvt',
    description:
      'The interplanetary and interspecies horizon of the Build Beyond mission.',
    images: ['/og/horizon.png'],
  },
};

export default function HorizonPage() {
  return <PhasePage phase={requirePhase('horizon')} />;
}
