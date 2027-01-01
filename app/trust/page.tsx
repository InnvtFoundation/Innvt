import type { Metadata } from 'next';
import { PENDING_HUMAN_INPUT, SITE_URL, siteConfig } from '@/lib/content/config';

export const metadata: Metadata = {
  title: 'Trust — Innvt',
  description:
    'Privacy, local-first sovereignty, zero third-party CDN tracking, hardened CSP headers, and honest Apache-2.0 open-source governance at Innvt.',
  alternates: {
    canonical: `${SITE_URL}/trust`,
  },
  openGraph: {
    title: 'Trust — Innvt',
    description:
      'Sovereign by architecture, transparent by practice — local-first intelligence and zero-tracker web posture.',
    url: `${SITE_URL}/trust`,
    images: [{ url: '/og/trust.png', width: 1200, height: 630, alt: 'Trust at Innvt' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Trust — Innvt',
    description:
      'Sovereign by architecture, transparent by practice — local-first intelligence and zero-tracker web posture.',
    images: ['/og/trust.png'],
  },
};

const trustPillars = [
  {
    tag: 'Strict CSP · Zero unpkg.com · HSTS',
    title: 'Zero Third-Party CDN Trackers',
    description:
      'Runtime GPU detection uses a 100% local WebGL2 probe — eliminating third-party unpkg.com fetches completely. Fonts, scripts, icons, and social assets are served first-party behind hardened security headers and HSTS.',
  },
  {
    tag: 'Offline-Capable by Design',
    title: 'Local-First Intelligence & Privacy',
    description:
      'Ava Core and the 5-zone MemKernel execute directly on local Metal and ARM64 NEON hardware. Users control where their personal wealth, family trees, civic research, and communications live.',
  },
  {
    tag: `License: ${siteConfig.sourceLicense}`,
    title: 'Honest Open-Source & License Posture',
    description:
      'This official Innvt website repository is open-sourced under the Apache License, Version 2.0 (LICENSE) in InnvtFoundation/Innvt, with fail-closed zero-leak boundary guards keeping private core infrastructure strictly air-gapped.',
  },
  {
    tag: 'SECURITY.md · NSA CNSA 2.0',
    title: 'Private Security Disclosure',
    description: `Security vulnerabilities are reported privately via GitHub Private Vulnerability Reporting in SECURITY.md; dedicated institutional contact remains cleanly parameterized in lib/content/config.ts (${siteConfig.privateSecurityChannel ?? PENDING_HUMAN_INPUT}).`,
  },
];

export default function TrustPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-10 md:py-16 space-y-12">
        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker">Privacy, Security &amp; Open-Source Posture · /trust</p>
          <h1 className="display-hero gradient-gold">
            Sovereign by Architecture, Transparent by Practice
          </h1>
          <p className="text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Trust is enforced at the infrastructure level — from offline Rust inference and
            air-gap-gated OS modules down to zero third-party CDN tracking on innvt.in and
            innvt.com.
          </p>
        </header>

        <section aria-labelledby="trust-pillars-heading" className="grid gap-5 md:grid-cols-2">
          <h2 id="trust-pillars-heading" className="sr-only">
            Trust Pillars
          </h2>
          {trustPillars.map((pillar) => (
            <article key={pillar.title} className="glass-card gap-3">
              <p className="mono-kicker text-[var(--status-active)]">{pillar.tag}</p>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{pillar.title}</h3>
              <p className="text-sm leading-6 text-[var(--text-secondary)]">{pillar.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
