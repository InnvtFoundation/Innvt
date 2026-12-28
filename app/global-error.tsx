'use client';

import { useEffect } from 'react';
import * as Sentry from '@sentry/nextjs';

export default function GlobalError({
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
    <html lang="en" data-theme="dark">
      <body
        style={{
          margin: 0,
          background: '#07080d',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <main
          id="main-content"
          tabIndex={-1}
          style={{ maxWidth: 680, margin: '0 auto', padding: '18vh 24px' }}
        >
          <p style={{ color: '#e0be58', fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>
            INNVT · BUILD BEYOND
          </p>
          <h1 style={{ fontSize: 34, marginTop: 12 }}>The journey could not load.</h1>
          <p style={{ color: '#c7cfdf', lineHeight: 1.6 }}>
            Please try again, or return to the beginning.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 28 }}>
            <button
              type="button"
              onClick={reset}
              style={{
                padding: '12px 22px',
                borderRadius: 999,
                border: 'none',
                background: '#e0be58',
                color: '#0a0c12',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Try again
            </button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                color: '#f8fafc',
                padding: '12px 18px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                textDecoration: 'none',
              }}
            >
              Return to the full journey
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
