'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Sparkles, X } from 'lucide-react';
import InnvtEmblem from '@/components/dom/InnvtEmblem';
import { useVisualMode } from '@/components/shared/VisualModeProvider';
import { primaryNavItems } from '@/lib/content/config';
import { rememberHomeScroll } from '@/lib/home-scroll';

export default function SiteHeader() {
  const pathname = usePathname();
  const { effectiveStatic, toggleStillMode } = useVisualMode();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="innvt-container site-header__inner">
        <Link
          href="/"
          className="site-brand"
          aria-label="Innvt home"
          onClick={() => {
            rememberHomeScroll();
            setMenuOpen(false);
          }}
        >
          <InnvtEmblem size={34} />
          <span className="site-brand__wordmark">
            <span className="site-brand__name">Innvt</span>
            <span className="site-brand__sub">Build Beyond</span>
          </span>
        </Link>

        <nav className="site-nav-desktop" aria-label="Primary phases">
          {primaryNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={rememberHomeScroll}
              className="site-nav-link"
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
          <Link
            href="/products"
            onClick={rememberHomeScroll}
            className="site-nav-link"
            aria-current={pathname === '/products' ? 'page' : undefined}
          >
            Products
          </Link>
          <Link
            href="/technology"
            onClick={rememberHomeScroll}
            className="site-nav-link"
            aria-current={pathname === '/technology' ? 'page' : undefined}
          >
            Substrate
          </Link>
        </nav>

        <div className="header-controls">
          {pathname === '/' && (
            <button
              type="button"
              className="glass-chip-btn hidden sm:inline-flex"
              onClick={toggleStillMode}
              aria-pressed={effectiveStatic}
              data-testid="visual-mode-toggle"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{effectiveStatic ? 'Live cosmos' : 'Still visual'}</span>
            </button>
          )}

          <button
            type="button"
            className="glass-chip-btn mobile-menu-trigger"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            data-testid="mobile-menu-toggle"
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-primary-nav"
          className="mobile-drawer"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {primaryNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav-link text-base"
                aria-current={pathname === item.href ? 'page' : undefined}
                onClick={() => {
                  rememberHomeScroll();
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="h-px bg-white/10" aria-hidden="true" />
            <Link
              href="/products"
              className="site-nav-link text-base"
              aria-current={pathname === '/products' ? 'page' : undefined}
              onClick={() => {
                rememberHomeScroll();
                setMenuOpen(false);
              }}
            >
              Products
            </Link>
            <Link
              href="/technology"
              className="site-nav-link text-base"
              aria-current={pathname === '/technology' ? 'page' : undefined}
              onClick={() => {
                rememberHomeScroll();
                setMenuOpen(false);
              }}
            >
              Substrate
            </Link>
            {pathname === '/' && (
              <button
                type="button"
                className="glass-chip-btn mt-1 w-fit"
                onClick={() => {
                  toggleStillMode();
                  setMenuOpen(false);
                }}
              >
                <Sparkles size={14} aria-hidden="true" />
                <span>{effectiveStatic ? 'Enable live cosmos' : 'Switch to still visual'}</span>
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
