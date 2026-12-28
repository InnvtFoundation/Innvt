import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SubstrateCard from '@/components/dom/SubstrateCard';
import { SITE_URL } from '@/lib/content/config';
import { substrateFlowSteps, substratePillars } from '@/lib/content/substrate';

export const metadata: Metadata = {
  title: 'Technology — Innvt',
  description:
    'Innvt core intelligence and OS substrate: Ava Core (56+ offline specialist models + 5-zone MemKernel), Ava (Rust AI + Firecrawl), Omega OS, and Framework Spatial Glassmorphism runtime.',
  alternates: {
    canonical: `${SITE_URL}/technology`,
  },
  openGraph: {
    title: 'Technology — Innvt',
    description:
      'Ava Core, Ava, Omega OS, and Framework — the sovereign Rust and Spatial Glassmorphism stack powering every Innvt product.',
    url: `${SITE_URL}/technology`,
    images: [{ url: '/og/technology.png', width: 1200, height: 630, alt: 'Innvt Technology' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Technology — Innvt',
    description:
      'Ava Core, Ava, Omega OS, and Framework — the sovereign Rust and Spatial Glassmorphism stack powering every Innvt product.',
    images: ['/og/technology.png'],
  },
};

export default function TechnologyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <div className="innvt-container py-12 md:py-16 space-y-12">
        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker">Core Intelligence &amp; OS Substrate · /technology</p>
          <h1 className="display-hero">The Vertical Stack Powering Every Innvt Product</h1>
          <p className="text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Local-first by default, sovereign in memory, and compiled in Rust — our intelligence
            engine, operating system, and spatial runtime serve both offline independence and
            seamless multi-device craft.
          </p>
        </header>

        {/* Substrate-to-Ecosystem Runtime Flow */}
        <section
          aria-labelledby="architecture-flow-heading"
          className="glass-panel glass-panel--strong p-6 md:p-7 space-y-4"
        >
          <h2
            id="architecture-flow-heading"
            className="mono-kicker text-[var(--accent-prism-violet-text)]"
          >
            Substrate-to-Ecosystem Data &amp; Runtime Flow
          </h2>
          <ol className="grid gap-3 md:grid-cols-4">
            {substrateFlowSteps.map((item) => (
              <li key={item.step} className="glass-subpanel p-4 space-y-1.5">
                <p className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</p>
                <p className="mono-meta leading-5">{item.summary}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 4 Deep Substrate Pillars */}
        <section aria-labelledby="pillars-heading" className="space-y-5">
          <h2 id="pillars-heading" className="sr-only">
            Core Substrate Pillars
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {substratePillars.map((pillar) => (
              <SubstrateCard key={pillar.id} pillar={pillar} detailed />
            ))}
          </div>
        </section>

        <section className="glass-panel p-6 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p className="mono-kicker">Next · Sovereign Brands</p>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Explore the 9 Umbrella Products Built on This Stack
            </h2>
          </div>
          <Link href="/products" className="btn-primary w-fit">
            <span>View Products</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
