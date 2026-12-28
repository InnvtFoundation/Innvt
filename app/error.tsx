'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import * as Sentry from '@sentry/nextjs';

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { Sentry.captureException(error); }, [error]);

  return (
    <main id="main-content" tabIndex={-1} className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <p className="phase-kicker">Innvt · Build Beyond</p>
      <h1 className="mt-5 text-section font-bold text-white">Something interrupted the journey.</h1>
      <p className="mt-6 text-lg leading-8 text-foreground-secondary">Try loading this page again, or return to the beginning.</p>
      <div className="mt-8 flex flex-wrap gap-6">
        <button type="button" onClick={reset} className="cta-link">Try again</button>
        <Link href="/" className="cta-link">Return to the full journey</Link>
      </div>
    </main>
  );
}
