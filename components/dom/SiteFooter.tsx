import Link from 'next/link';
import { phases } from '@/lib/site-content';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <Link href="/" className="site-brand" aria-label="Innvt home">Innvt</Link>
          <p>Practical beginnings. A shared future.</p>
          <p className="site-footer__copyright">© {new Date().getFullYear()} Innvt.</p>
        </div>
        <nav className="site-footer__links" aria-label="Explore Innvt">
          {phases.map((phase) => (
            <Link key={phase.slug} href={phase.href}>{phase.name}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
