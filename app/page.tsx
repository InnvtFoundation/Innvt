import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AmbientBackdrop from '@/components/canvas/AmbientBackdrop';
import InnvtEmblem from '@/components/dom/InnvtEmblem';
import ProductCard from '@/components/dom/ProductCard';
import SubstrateCard from '@/components/dom/SubstrateCard';
import { umbrellaProducts } from '@/lib/content/products';
import { substratePillars } from '@/lib/content/substrate';
import { desertTreeBelief, phases } from '@/lib/content/vision';

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <AmbientBackdrop />

      <div className="innvt-container py-10 md:py-16 space-y-16 md:space-y-20">
        {/* Hero Panel */}
        <section
          id="hero"
          className="glass-panel glass-panel--strong px-6 py-10 text-center md:px-14 md:py-16"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 md:gap-6">
            <InnvtEmblem size={76} decorative={false} />

            <p className="glass-subpanel rounded-full px-4 py-1.5 mono-kicker">
              Innvt Umbrella Flagship · Ambient WebGL Lazy-Loaded
            </p>

            <h1 className="display-hero">Innvt — Build Beyond</h1>

            <p className="max-w-3xl text-base leading-7 text-[var(--text-secondary)] md:text-xl md:leading-8">
              We architect sovereign local-first intelligence, shared spatial foundations, and
              human-centered products that help life feel at home on Earth and beyond.
            </p>

            <div className="flex flex-col items-center justify-center gap-3.5 pt-2 sm:flex-row">
              <Link href="/products" className="btn-primary">
                <span>Explore Ecosystem</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/technology" className="btn-glass">
                <span>Explore Technology</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* Core Intelligence & OS Substrate Strip */}
        <section id="substrate" aria-labelledby="substrate-heading" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="mono-kicker">Core Intelligence &amp; OS Substrate (/technology)</p>
              <h2 id="substrate-heading" className="section-heading">
                Built on Sovereign Rust Intelligence &amp; Spatial Foundations
              </h2>
            </div>
            <Link
              href="/technology"
              className="mono-kicker inline-flex items-center gap-1.5 hover:underline"
            >
              <span>Full Architecture</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {substratePillars.map((pillar) => (
              <SubstrateCard key={pillar.id} pillar={pillar} />
            ))}
          </div>
        </section>

        {/* Umbrella Product Portfolio Constellation */}
        <section id="products" aria-labelledby="products-heading" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="mono-kicker">
                Innvt Umbrella Portfolio (/products) · 9 Sovereign Brands
              </p>
              <h2 id="products-heading" className="section-heading">
                Distinct Brands United by Shared Architecture
              </h2>
            </div>
            <Link
              href="/products"
              className="mono-kicker inline-flex items-center gap-1.5 hover:underline"
            >
              <span>All Products &amp; Partners</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {umbrellaProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>

        {/* Four-Horizon Build Beyond Master Arc */}
        <section id="vision-arc" aria-labelledby="vision-arc-heading" className="space-y-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="mono-kicker">The Build Beyond Master Arc (/vision)</p>
              <h2 id="vision-arc-heading" className="section-heading">
                Four Horizons of Institutional Compounding
              </h2>
            </div>
            <Link
              href="/vision"
              className="mono-kicker inline-flex items-center gap-1.5 hover:underline"
            >
              <span>Explore Vision</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase) => (
              <Link
                key={phase.slug}
                href={phase.href}
                className="glass-subpanel flex flex-col justify-between gap-3 p-5 no-underline transition-[border-color] hover:border-[var(--border-glass-strong)]"
                aria-label={`Explore ${phase.name}`}
              >
                <div className="space-y-2">
                  <p className="mono-kicker">
                    Phase 0{phase.number} · {phase.timeframe}
                  </p>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">{phase.name}</h3>
                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {phase.shortDescription}
                  </p>
                </div>
                <span className="mono-kicker inline-flex items-center gap-1.5 pt-1">
                  <span>Explore {phase.name}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Desert-Tree Ethos Panel */}
        <section
          id="belief-section"
          aria-labelledby="belief-heading"
          className="glass-panel glass-panel--strong px-6 py-10 text-center md:px-14 md:py-12"
        >
          <div className="mx-auto max-w-4xl space-y-4">
            <h2 id="belief-heading" className="mono-kicker">
              Our Belief
            </h2>
            <blockquote className="text-xl font-semibold leading-snug text-[var(--text-primary)] md:text-3xl">
              &ldquo;{desertTreeBelief.quote}&rdquo;
            </blockquote>
            <p className="text-sm leading-7 text-[var(--text-secondary)] md:text-base">
              {desertTreeBelief.caption}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
