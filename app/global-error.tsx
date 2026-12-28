'use client';

import { useEffect } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { Sentry.captureException(error); }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#000', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
        <main id="main-content" tabIndex={-1} style={{ maxWidth: 720, margin: '0 auto', padding: '20vh 24px' }}>
          <p style={{ color: '#f4e4c1' }}>Innvt · Build Beyond</p>
          <h1>The journey could not load.</h1>
          <p>Please try again, or return to the beginning.</p>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 32 }}>
            <button type="button" onClick={reset} style={{ padding: '12px 20px', font: 'inherit', cursor: 'pointer' }}>Try again</button>
            {/* A document navigation also works when the root layout has failed. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" style={{ color: '#f4e4c1', padding: '12px 0' }}>Return to the full journey</a>
          </div>
        </main>
      </body>
    </html>
  );
}
