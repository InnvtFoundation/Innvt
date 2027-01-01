import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/content/config';
import { foundingDisciplines, operatingPrinciples } from '@/lib/content/vision';

export const metadata: Metadata = {
  title: 'About — Innvt',
  description:
    'Innvt institutional ethos, five founding disciplines, and local-first operating principles uniting sovereign intelligence and independent product brands.',
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: 'About — Innvt',
    description:
      'Built to compound across generations — Innvt’s five founding disciplines and operating principles.',
    url: `${SITE_URL}/about`,
    images: [{ url: '/og/about.png', width: 1200, height: 630, alt: 'About Innvt' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About — Innvt',
    description:
      'Built to compound across generations — Innvt’s five founding disciplines and operating principles.',
    images: ['/og/about.png'],
  },
};

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-10 md:py-16 space-y-12">
        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker">Institution &amp; Ethos · /about</p>
          <h1 className="display-hero gradient-gold">Built to Compound Across Generations</h1>
          <p className="text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Innvt is a parent engineering and research organization uniting sovereign Rust
            intelligence, a shared multi-device platform, a real-physics spatial metaverse engine,
            and independent consumer, civic, family, sports, identity, simulation, and incubation
            brands.
          </p>
        </header>

        <section aria-labelledby="disciplines-heading" className="space-y-5">
          <h2 id="disciplines-heading" className="mono-kicker text-[var(--accent-corporate-platinum)]">
            Five Founding Disciplines
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {foundingDisciplines.map((item) => (
              <article key={item.number} className="glass-card gap-3">
                <p className="mono-kicker">{item.number}</p>
                <h3 className="text-base font-semibold leading-snug text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs leading-5 text-[var(--text-secondary)]">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="principles-heading"
          className="glass-panel glass-panel--strong p-6 md:p-8 space-y-6"
        >
          <h2 id="principles-heading" className="mono-kicker">
            Operating Principles
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {operatingPrinciples.map((principle) => (
              <div key={principle.number} className="glass-subpanel p-5 space-y-2">
                <p className="mono-kicker">{principle.number}</p>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{principle.title}</h3>
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
