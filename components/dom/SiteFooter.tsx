import Link from 'next/link';
import InnvtEmblem from '@/components/dom/InnvtEmblem';
import { siteConfig } from '@/lib/content/config';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="innvt-container py-14 space-y-9">
        <div className="site-footer__grid">
          <div className="space-y-4">
            <Link href="/" className="site-brand" aria-label="Innvt home">
              <InnvtEmblem size={34} />
              <span className="site-brand__wordmark">
                <span className="site-brand__name">Innvt</span>
                <span className="site-brand__sub">Build Beyond</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
              From the Quantum Realm through four evolutionary phases to a shared universe —
              practical beginnings, sovereign tools, and civilization-scale stewardship.
            </p>
          </div>

          <nav aria-label="Footer phases" className="space-y-2.5">
            <p className="mono-kicker">Phases</p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/genesis" className="hover:text-[var(--accent-gold-bright)]">
                  01 · Genesis (Atomic)
                </Link>
              </li>
              <li>
                <Link href="/cultivation" className="hover:text-[var(--accent-gold-bright)]">
                  02 · Cultivation (Molecular)
                </Link>
              </li>
              <li>
                <Link href="/symbiosis" className="hover:text-[var(--accent-gold-bright)]">
                  03 · Symbiosis (Solar)
                </Link>
              </li>
              <li>
                <Link href="/horizon" className="hover:text-[var(--accent-gold-bright)]">
                  04 · Horizon (Galactic)
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Ecosystem" className="space-y-2.5">
            <p className="mono-kicker">Ecosystem</p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/technology" className="hover:text-[var(--accent-gold-bright)]">
                  Ava Core · Ava · Omega OS · Framework
                </Link>
              </li>
              <li>
                <Link href="/products#tapal" className="hover:text-[var(--accent-gold-bright)]">
                  Tapal · Kanakkupilla · Aquavelle
                </Link>
              </li>
              <li>
                <Link href="/products#brahmand" className="hover:text-[var(--accent-gold-bright)]">
                  Brahmand · Rashtreeya · Palma · Folium
                </Link>
              </li>
              <li>
                <Link href="/products#godha" className="hover:text-[var(--accent-gold-bright)]">
                  Godha · MinistersOfState · Veillumina
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Institution" className="space-y-2.5">
            <p className="mono-kicker">Institution</p>
            <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link href="/vision" className="hover:text-[var(--accent-gold-bright)]">
                  Vision Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--accent-gold-bright)]">
                  About Innvt
                </Link>
              </li>
              <li>
                <Link href="/trust" className="hover:text-[var(--accent-gold-bright)]">
                  Trust &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--accent-gold-bright)]">
                  Contact &amp; Channels
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__legal">
          <p className="mono-meta">
            © 2025–{new Date().getFullYear()} Innvt. Build Beyond. Open-source website ({siteConfig.sourceLicense}) · InnvtFoundation/Innvt.
          </p>
          <p className="mono-meta text-[var(--accent-corporate-platinum)]">
            Local-First · Zero Third-Party CDN Trackers · WCAG 2.1 AA
          </p>
        </div>
      </div>
    </footer>
  );
}
