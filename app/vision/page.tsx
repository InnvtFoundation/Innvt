import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import StatusPill from '@/components/dom/StatusPill';
import { SITE_URL } from '@/lib/content/config';
import { desertTreeBelief, phases } from '@/lib/content/vision';

export const metadata: Metadata = {
  title: 'Vision — Innvt',
  description:
    'Innvt’s Build Beyond four-horizon master vision: Genesis, Cultivation, Symbiosis, and Horizon — from the Quantum Realm to a shared universe.',
  alternates: {
    canonical: `${SITE_URL}/vision`,
  },
  openGraph: {
    title: 'Vision — Innvt',
    description:
      'Build Beyond — compounding from practical sovereign products today toward foundational systems, clean infrastructure, and cosmic horizons.',
    url: `${SITE_URL}/vision`,
    images: [{ url: '/og/vision.png', width: 1200, height: 630, alt: 'Innvt Vision' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vision — Innvt',
    description:
      'Build Beyond — compounding from practical sovereign products today toward foundational systems, clean infrastructure, and cosmic horizons.',
    images: ['/og/vision.png'],
  },
};

export default function VisionPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-10 md:py-16 space-y-12">
        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker">Master Vision · /vision · Four Evolutionary Phases</p>
          <h1 className="display-hero gradient-gold">
            Build Beyond — From Practical Products to a Shared Cosmos
          </h1>
          <p className="text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Innvt compounds across four honest horizons — moving from Atomic foundations in Genesis
            through Molecular Cultivation, Solar Symbiosis, and Galactic Horizon. Each phase earns
            the operational strength and institutional trust needed to build the next.
          </p>
        </header>

        <section aria-labelledby="horizons-heading" className="grid gap-5 md:grid-cols-2">
          <h2 id="horizons-heading" className="sr-only">
            Four Horizons
          </h2>
          {phases.map((phase) => (
            <article
              key={phase.slug}
              className="glass-card justify-between gap-5"
              style={
                phase.number === 1 ? { borderColor: 'var(--border-glass-strong)' } : undefined
              }
            >
              <div className="space-y-3">
                <p className="mono-kicker">
                  Phase 0{phase.number} · {phase.scaleLabel} · {phase.timeframe}
                </p>
                <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                  {phase.name} — {phase.accent}
                </h3>
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  {phase.shortDescription}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <StatusPill status={phase.lifecycle} />
                <Link
                  href={phase.href}
                  className="mono-kicker inline-flex items-center gap-1.5 hover:underline"
                  aria-label={`Explore ${phase.name}`}
                >
                  <span>Explore {phase.name}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className="glass-subpanel p-6 md:p-7 space-y-3">
          <h2 className="mono-kicker text-[var(--accent-prism-violet-text)]">
            Long-Range R&amp;D &amp; Early Explorations (Historical Continuity)
          </h2>
          <p className="text-sm leading-7 text-[var(--text-secondary)]">
            Early exploratory concepts are preserved honestly on our{' '}
            <Link
              href="/genesis#explorations-heading"
              className="text-[var(--accent-corporate-gold)] underline"
            >
              Genesis R&amp;D shelf
            </Link>
            : Dionysus (Indian event ecosystem), Innvt Education (academic review and research
            publishing), Innvt Journey (travel curiosity), and Innvt Reminiscence (memory and
            legacy). Earlier placeholder lines have been retired while evolved initiatives now stand
            as Palma, Folium, Godha, and Tapal.
          </p>
        </section>

        <section className="glass-panel glass-panel--strong px-6 py-9 text-center md:px-12">
          <div className="mx-auto max-w-3xl space-y-3">
            <p className="mono-kicker">Our Belief</p>
            <blockquote className="gradient-gold text-xl font-semibold leading-snug md:text-2xl">
              &ldquo;{desertTreeBelief.quote}&rdquo;
            </blockquote>
            <p className="text-sm leading-6 text-[var(--text-secondary)]">
              {desertTreeBelief.caption}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
