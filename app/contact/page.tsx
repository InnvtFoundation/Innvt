import type { Metadata } from 'next';
import { PENDING_HUMAN_INPUT, SITE_URL, siteConfig } from '@/lib/content/config';

export const metadata: Metadata = {
  title: 'Contact — Innvt',
  description:
    'Verified public contact, private security disclosure, conduct reporting, and source repository channels for Innvt.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact — Innvt',
    description:
      'Verified institutional, security disclosure, and community channels managed transparently.',
    url: `${SITE_URL}/contact`,
    images: [{ url: '/og/contact.png', width: 1200, height: 630, alt: 'Contact Innvt' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact — Innvt',
    description:
      'Verified institutional, security disclosure, and community channels managed transparently.',
    images: ['/og/contact.png'],
  },
};

export default function ContactPage() {
  const channels = [
    {
      configKey: 'config.publicContactChannel',
      label: 'General & Institutional Inquiries',
      value: siteConfig.publicContactChannel ?? PENDING_HUMAN_INPUT,
      isPending: !siteConfig.publicContactChannel,
    },
    {
      configKey: 'config.privateSecurityChannel',
      label: 'Private Security Vulnerability Reporting',
      value: siteConfig.privateSecurityChannel ?? PENDING_HUMAN_INPUT,
      isPending: !siteConfig.privateSecurityChannel,
    },
    {
      configKey: 'config.conductReportingChannel',
      label: 'Code of Conduct Reporting',
      value: siteConfig.conductReportingChannel ?? PENDING_HUMAN_INPUT,
      isPending: !siteConfig.conductReportingChannel,
    },
    {
      configKey: 'config.websiteRepoUrl · config.sourceLicense',
      label: 'Source Repository & License',
      value: siteConfig.websiteRepoUrl
        ? `${siteConfig.websiteRepoUrl} (${siteConfig.sourceLicense})`
        : siteConfig.sourceLicense,
      isPending: !siteConfig.websiteRepoUrl || siteConfig.sourceLicense === PENDING_HUMAN_INPUT,
    },
  ];

  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-10 md:py-16 space-y-12">
        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker">Verified Channels · /contact · Parameterized Config</p>
          <h1 className="display-hero gradient-gold">Connect With Innvt</h1>
          <p className="text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            All public contact, security disclosure, conduct reporting, and source repository
            channels are parameterized in <code>lib/content/config.ts</code> — zero unverified
            addresses or license grants are ever fabricated.
          </p>
        </header>

        <section aria-labelledby="channels-heading" className="grid gap-5 md:grid-cols-2">
          <h2 id="channels-heading" className="sr-only">
            Parameterized Contact Channels
          </h2>
          {channels.map((ch) => (
            <article
              key={ch.configKey}
              className="glass-card gap-3"
              style={{ borderColor: 'var(--border-glass-strong)' }}
            >
              <p className="mono-meta">{ch.configKey}</p>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">{ch.label}</h3>
              <p
                className="mono-kicker"
                style={{
                  color: ch.isPending ? 'var(--status-upcoming)' : 'var(--status-active)',
                }}
              >
                {ch.value}
              </p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
