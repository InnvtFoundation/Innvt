'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import InnvtEmblem from '@/components/dom/InnvtEmblem';
import { useTheme } from '@/components/shared/ThemeProvider';
import { useVisualMode } from '@/components/shared/VisualModeProvider';
import { primaryNavItems } from '@/lib/content/config';

const visionSubRoutes = new Set(['/vision', '/genesis', '/cultivation', '/symbiosis', '/horizon']);

export default function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { effectiveStatic, toggleStillMode } = useVisualMode();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/vision') return visionSubRoutes.has(pathname);
    return pathname === href;
  };

  return (
    <header className="site-header">
      <div className="innvt-container site-header__inner">
        <Link
          href="/"
          className="site-brand"
          aria-label="Innvt home"
          onClick={() => setMenuOpen(false)}
        >
          <InnvtEmblem size={36} />
          <span className="site-brand__wordmark">
            <span className="site-brand__name">Innvt</span>
            <span className="site-brand__sub">Build Beyond</span>
          </span>
        </Link>

        <nav className="site-nav-desktop" aria-label="Primary">
          {primaryNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-nav-link"
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="glass-chip-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
            aria-pressed={theme === 'light'}
            data-testid="theme-toggle"
          >
            {theme === 'dark' ? (
              <Sun size={14} aria-hidden="true" />
            ) : (
              <Moon size={14} aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          {pathname === '/' && (
            <button
              type="button"
              className="glass-chip-btn hidden sm:inline-flex"
              onClick={toggleStillMode}
              aria-pressed={effectiveStatic}
              data-testid="visual-mode-toggle"
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{effectiveStatic ? 'Ambient Visual' : 'Still Mode'}</span>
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
          aria-label="Mobile primary navigation"
        >
          <div className="flex flex-col gap-3">
            {primaryNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="site-nav-link text-base"
                aria-current={isActive(item.href) ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            {pathname === '/' && (
              <button
                type="button"
                className="glass-chip-btn mt-2 w-fit"
                onClick={() => {
                  toggleStillMode();
                  setMenuOpen(false);
                }}
              >
                <Sparkles size={14} aria-hidden="true" />
                <span>{effectiveStatic ? 'Enable Ambient Visual' : 'Switch to Still Mode'}</span>
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
