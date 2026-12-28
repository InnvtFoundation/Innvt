import type { Metadata } from 'next';
import PhasePage from '@/components/dom/PhasePage';
import { requirePhase, SITE_URL } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'Cultivation — Innvt',
  description:
    'Innvt Cultivation grows the second layer of the mission: Vidya, Economy, Habitat, and Care as foundational systems for future communities.',
  alternates: {
    canonical: `${SITE_URL}/cultivation`,
  },
  openGraph: {
    title: 'Cultivation — Innvt',
    description:
      'Foundational systems for learning, value, living environments, and wellbeing.',
    url: `${SITE_URL}/cultivation`,
    images: [{ url: '/og/cultivation.png', width: 1200, height: 630, alt: 'Innvt Cultivation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cultivation — Innvt',
    description:
      'Foundational systems for learning, value, living environments, and wellbeing.',
    images: ['/og/cultivation.png'],
  },
};

export default function CultivationPage() {
  return <PhasePage phase={requirePhase('cultivation')} />;
}
