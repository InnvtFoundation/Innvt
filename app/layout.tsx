import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { GPUDetectionProvider } from '@/components/shared/GPUDetectionProvider';
import { VisualModeProvider } from '@/components/shared/VisualModeProvider';
import SmoothScroll from '@/components/shared/SmoothScroll';
import SiteHeader from '@/components/dom/SiteHeader';
import SiteFooter from '@/components/dom/SiteFooter';
import SkipLink from '@/components/dom/SkipLink';
import JsonLd from '@/components/dom/JsonLd';
import { SITE_URL } from '@/lib/content/config';
import { buildOrganizationJsonLd } from '@/lib/content/jsonld';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Innvt — Build Beyond',
  description:
    'Innvt — Build Beyond. An abstract living journey from the Quantum Realm through Genesis, Cultivation, Symbiosis, and Horizon, showcasing sovereign local-first Rust intelligence and human-centered products inside each phase.',
  keywords: [
    'Innvt',
    'Build Beyond',
    'Ava Core',
    'Ava',
    'Omega OS',
    'Framework',
    'local-first AI',
    'Tapal',
    'Kanakkupilla',
    'Aquavelle',
    'Brahmand',
    'Rashtreeya',
    'Palma',
    'Godha',
    'Folium',
    'MinistersOfState',
    'Veillumina',
  ],
  authors: [{ name: 'Innvt' }],
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: '/icon.svg',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    title: 'Innvt — Build Beyond',
    description:
      'From the Quantum Realm through four evolutionary phases to a shared universe — sovereign tools, systems, and products for Earth and beyond.',
    url: SITE_URL,
    siteName: 'Innvt',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og/home.png', width: 1200, height: 630, alt: 'Innvt — Build Beyond' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Innvt — Build Beyond',
    description:
      'From the Quantum Realm through four evolutionary phases to a shared universe — sovereign tools, systems, and products for Earth and beyond.',
    images: ['/og/home.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <JsonLd data={buildOrganizationJsonLd()} />
      </head>
      <body className="antialiased bg-black text-white">
        <SkipLink />
        <VisualModeProvider>
          <GPUDetectionProvider>
            <SmoothScroll>
              <div className="relative flex min-h-screen flex-col">
                <SiteHeader />
                <div className="flex-1">{children}</div>
                <SiteFooter />
              </div>
            </SmoothScroll>
            <div className="noise-overlay" aria-hidden="true" />
          </GPUDetectionProvider>
        </VisualModeProvider>
      </body>
    </html>
  );
}
