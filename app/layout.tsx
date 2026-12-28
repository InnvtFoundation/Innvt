import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import SmoothScroll from '@/components/shared/SmoothScroll';
import { GPUDetectionProvider } from '@/components/shared/GPUDetectionProvider';
import { SITE_URL } from '@/lib/site-content';
import SiteHeader from '@/components/dom/SiteHeader';
import SiteFooter from '@/components/dom/SiteFooter';
import SkipLink from '@/components/dom/SkipLink';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Innvt - Build Beyond',
  description:
    'Build Beyond is more than just a tagline; it\'s our operational mandate. We architect the foundational tools and systems that empower humanity to solve its greatest challenges.',
  keywords: [
    'innovation',
    'technology',
    'future',
    'build beyond',
    'transformation',
    'sustainability',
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
    title: 'Innvt - Build Beyond',
    description:
      'To create a thriving, sustainable world where every being feels at home - on Earth and beyond.',
    url: SITE_URL,
    siteName: 'Innvt',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og/home.png', width: 1200, height: 630, alt: 'Innvt Build Beyond' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Innvt - Build Beyond',
    description:
      'To create a thriving, sustainable world where every being feels at home - on Earth and beyond.',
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
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="antialiased">
        <SkipLink />
        <GPUDetectionProvider>
          <SmoothScroll>
            <SiteHeader />
            {children}
            <SiteFooter />
          </SmoothScroll>
          <div className="noise-overlay" aria-hidden="true" />
        </GPUDetectionProvider>
      </body>
    </html>
  );
}
