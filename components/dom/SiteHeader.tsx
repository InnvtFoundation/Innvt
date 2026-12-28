'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { phases } from '@/lib/site-content';
import { rememberHomeScroll } from '@/lib/home-scroll';

function subscribeLocation(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const staticVisual = useSyncExternalStore(
    subscribeLocation,
    () => new URLSearchParams(window.location.search).get('visual') === 'static',
    () => false,
  );

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-brand" onClick={rememberHomeScroll} aria-label="Innvt home">
          Innvt<span>Build Beyond</span>
        </Link>
        <nav className="site-navigation" aria-label="Phases">
          {phases.map((phase) => (
            <Link
              key={phase.slug}
              href={phase.href}
              onClick={rememberHomeScroll}
              aria-current={pathname === phase.href ? 'page' : undefined}
            >
              {phase.name}
            </Link>
          ))}
        </nav>
        {pathname === '/' && (
          <a className="visual-mode-link" href={staticVisual ? '/' : '/?visual=static'}>
            {staticVisual ? 'Animated visual' : 'Still visual'}
          </a>
        )}
      </div>
    </header>
  );
}
