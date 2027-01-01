'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import * as Sentry from '@sentry/nextjs';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-20 md:py-28">
        <div className="glass-panel glass-panel--strong mx-auto max-w-2xl p-8 md:p-12 space-y-5">
          <p className="mono-kicker text-[var(--accent-prism-violet-text)]">
            Runtime Recovery · Innvt
          </p>
          <h1 className="section-heading">Something interrupted the journey.</h1>
          <p className="text-base leading-7 text-[var(--text-secondary)]">
            Try loading this page again, or return to the Quantum Realm at the beginning of the
            journey.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="button" onClick={reset} className="btn-primary">
              Try again
            </button>
            <Link href="/" className="btn-glass">
              Return to the full journey
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
