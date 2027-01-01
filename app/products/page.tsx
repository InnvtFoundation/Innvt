import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PartnerSpotlight from '@/components/dom/PartnerSpotlight';
import ProductCard from '@/components/dom/ProductCard';
import { SITE_URL } from '@/lib/content/config';
import { umbrellaProducts } from '@/lib/content/products';

export const metadata: Metadata = {
  title: 'Products — Innvt',
  description:
    'Innvt Phase Ecosystem products: Tapal, Kanakkupilla, Aquavelle, Brahmand, Rashtreeya, Palma, Godha (+ Godha Connect partner Puliyanmakkal Shotokan Karate), Folium, MinistersOfState, and Veillumina.',
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    title: 'Products — Innvt',
    description:
      'Ten sovereign brands showcased across Innvt’s Quantum-to-Universe phases, united by local-first Rust intelligence.',
    url: `${SITE_URL}/products`,
    images: [{ url: '/og/products.png', width: 1200, height: 630, alt: 'Innvt Products' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Products — Innvt',
    description:
      'Ten sovereign brands showcased across Innvt’s Quantum-to-Universe phases, united by local-first Rust intelligence.',
    images: ['/og/products.png'],
  },
};

export default function ProductsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-10 md:py-16 space-y-12">
        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker">Innvt Phase Product Ecosystem · /products</p>
          <h1 className="display-hero gradient-gold">Ten Sovereign Brands. One Foundation.</h1>
          <p className="text-base leading-7 text-[var(--text-secondary)] md:text-lg md:leading-8">
            Each Innvt product belongs to its evolutionary Phase across our Quantum-to-Universe
            journey — powered by our shared Ava Rust AI substrate (Ava Core + MemKernel), Framework
            spatial runtime, and native Rust/wgpu/Bevy engines. External portal links are
            parameterized cleanly pending Human launch sign-off.
          </p>
        </header>

        <section aria-labelledby="directory-heading" className="space-y-5">
          <h2 id="directory-heading" className="sr-only">
            Product Directory
          </h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {umbrellaProducts.map((product) => (
              <ProductCard key={product.slug} product={product} detailed />
            ))}
          </div>
        </section>

        <PartnerSpotlight />

        <section className="glass-panel p-6 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p className="mono-kicker">Next · Four Horizons</p>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Explore How Today’s Products Compound Across Every Phase
            </h2>
          </div>
          <Link href="/vision" className="btn-primary w-fit">
            <span>Explore Vision</span>
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
