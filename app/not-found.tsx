import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="page-shell">
      <div className="innvt-container py-24 md:py-32">
        <div className="glass-panel glass-panel--strong mx-auto max-w-2xl p-8 md:p-12 space-y-5">
          <p className="mono-kicker text-[var(--accent-prism-violet-text)]">404 · Beyond the map</p>
          <h1 className="section-heading">This page could not be found.</h1>
          <p className="text-base leading-7 text-[var(--text-secondary)]">
            The link may have changed. Continue exploring Innvt’s sovereign technology, products,
            and four-horizon vision from the beginning.
          </p>
          <div className="pt-2">
            <Link href="/" className="btn-primary w-fit">
              <span>Return to the full journey</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
