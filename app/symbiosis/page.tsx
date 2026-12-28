import type { Metadata } from 'next';
import PhasePage from '@/components/dom/PhasePage';
import { requirePhase, SITE_URL } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'Symbiosis — Innvt',
  description:
    'Innvt Symbiosis frames the long-range infrastructure layer: Transit, Energy, and Agri as research-led systems for a thriving world.',
  alternates: {
    canonical: `${SITE_URL}/symbiosis`,
  },
  openGraph: {
    title: 'Symbiosis — Innvt',
    description:
      'Deep infrastructure, clean energy, agriculture, and long-horizon scientific systems.',
    url: `${SITE_URL}/symbiosis`,
    images: [{ url: '/og/symbiosis.png', width: 1200, height: 630, alt: 'Innvt Symbiosis' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Symbiosis — Innvt',
    description:
      'Deep infrastructure, clean energy, agriculture, and long-horizon scientific systems.',
    images: ['/og/symbiosis.png'],
  },
};

export default function SymbiosisPage() {
  return <PhasePage phase={requirePhase('symbiosis')} />;
}
