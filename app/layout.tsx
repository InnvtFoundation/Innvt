import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { GPUDetectionProvider } from '@/components/shared/GPUDetectionProvider';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { VisualModeProvider } from '@/components/shared/VisualModeProvider';
import SiteHeader from '@/components/dom/SiteHeader';
import SiteFooter from '@/components/dom/SiteFooter';
import SkipLink from '@/components/dom/SkipLink';
import JsonLd from '@/components/dom/JsonLd';
import StaticVisualFallback from '@/components/dom/StaticVisualFallback';
import { SITE_URL } from '@/lib/content/config';
import { buildOrganizationJsonLd } from '@/lib/content/jsonld';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Innvt — Build Beyond',
  description:
    'Innvt architects sovereign local-first Rust intelligence (Ava Core, Ava, Omega OS), shared Spatial Glassmorphism foundations (Framework), and nine sovereign brands under the Build Beyond mandate.',
  keywords: [
    'Innvt',
    'Build Beyond',
    'Ava Core',
    'Ava',
    'Omega OS',
    'Framework',
    'local-first AI',
    'Spatial Glassmorphism',
    'Tapal',
    'Kanakkupilla',
    'Aquavelle',
    'Brahmand',
    'Rashtreeya',
    'Palma',
    'Godha',
    'Folium',
    'MinisterOfState',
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
      'Sovereign local-first Rust intelligence, shared spatial foundations, and human-centered products for Earth and beyond.',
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
      'Sovereign local-first Rust intelligence, shared spatial foundations, and human-centered products for Earth and beyond.',
    images: ['/og/home.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#07080d' },
    { media: '(prefers-color-scheme: light)', color: '#f4f6fa' },
  ],
};

const themeInitScript = `(function(){try{var p=new URLSearchParams(window.location.search).get('theme');if(p==='light'||p==='dark'){document.documentElement.dataset.theme=p;return;}var s=window.localStorage.getItem('innvt-theme');document.documentElement.dataset.theme=s==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={buildOrganizationJsonLd()} />
      </head>
      <body className="antialiased">
        <SkipLink />
        <ThemeProvider>
          <VisualModeProvider>
            <GPUDetectionProvider>
              <StaticVisualFallback reason="ambient-base" />
              <div className="relative z-10 flex min-h-screen flex-col">
                <SiteHeader />
                <div className="flex-1">{children}</div>
                <SiteFooter />
              </div>
            </GPUDetectionProvider>
          </VisualModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
