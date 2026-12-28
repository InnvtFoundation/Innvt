import Link from 'next/link';
import InnvtEmblem from '@/components/dom/InnvtEmblem';
import { PENDING_HUMAN_INPUT, siteConfig } from '@/lib/content/config';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="innvt-container py-14 space-y-9">
        <div className="site-footer__grid">
          <div className="space-y-4">
            <Link href="/" className="site-brand" aria-label="Innvt home">
              <InnvtEmblem size={36} />
              <span className="site-brand__wordmark">
                <span className="site-brand__name">Innvt</span>
                <span className="site-brand__sub">Build Beyond</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
              Architecting sovereign intelligence, shared spatial foundations, and human-centered
              products that help life feel at home on Earth and beyond.
            </p>
          </div>

          <nav aria-label="Substrate" className="space-y-2.5">
            <p className="mono-kicker">Substrate</p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/technology#ava-core" className="hover:text-[var(--text-primary)]">
                  Ava Core
                </Link>
              </li>
              <li>
                <Link href="/technology#ava" className="hover:text-[var(--text-primary)]">
                  Ava
                </Link>
              </li>
              <li>
                <Link href="/technology#omega-os" className="hover:text-[var(--text-primary)]">
                  Omega OS
                </Link>
              </li>
              <li>
                <Link href="/technology#framework" className="hover:text-[var(--text-primary)]">
                  Framework
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Portfolio" className="space-y-2.5">
            <p className="mono-kicker">Portfolio</p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/products#tapal" className="hover:text-[var(--text-primary)]">
                  Tapal · Kanakkupilla · Aquavelle
                </Link>
              </li>
              <li>
                <Link href="/products#brahmand" className="hover:text-[var(--text-primary)]">
                  Brahmand · Rashtreeya · Palma
                </Link>
              </li>
              <li>
                <Link href="/products#godha" className="hover:text-[var(--text-primary)]">
                  Godha · Folium · MinisterOfState
                </Link>
              </li>
              <li>
                <Link href="/products#godha-connect" className="hover:text-[var(--text-primary)]">
                  Godha Connect · Puliyanmakkal Shotokan Karate
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Vision and Trust" className="space-y-2.5">
            <p className="mono-kicker">Vision &amp; Trust</p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/vision" className="hover:text-[var(--text-primary)]">
                  Vision Overview
                </Link>
              </li>
              <li className="flex flex-wrap gap-x-2 gap-y-1">
                <Link href="/genesis" className="hover:text-[var(--text-primary)]">
                  Genesis
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/cultivation" className="hover:text-[var(--text-primary)]">
                  Cultivation
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/symbiosis" className="hover:text-[var(--text-primary)]">
                  Symbiosis
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/horizon" className="hover:text-[var(--text-primary)]">
                  Horizon
                </Link>
              </li>
              <li className="flex flex-wrap gap-x-2 gap-y-1">
                <Link href="/about" className="hover:text-[var(--text-primary)]">
                  About
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/trust" className="hover:text-[var(--text-primary)]">
                  Trust
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/contact" className="hover:text-[var(--text-primary)]">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__legal">
          <p className="mono-meta">
            © 2025–{new Date().getFullYear()} Innvt. Build Beyond. Source license &amp; public
            contact channels: {siteConfig.sourceLicense === PENDING_HUMAN_INPUT ? PENDING_HUMAN_INPUT : siteConfig.sourceLicense}.
          </p>
          <p className="mono-meta text-[var(--accent-corporate-platinum)]">
            Local-First · Zero Third-Party CDN Trackers · WCAG 2.1 AA
          </p>
        </div>
      </div>
    </footer>
  );
}
