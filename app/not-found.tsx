import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="relative z-10 mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-24">
      <p className="phase-kicker">404 · Beyond the map</p>
      <h1 className="mt-5 text-section font-bold text-white">This page could not be found.</h1>
      <p className="mt-6 text-lg leading-8 text-foreground-secondary">
        The link may have changed. Continue exploring Innvt from the beginning.
      </p>
      <Link href="/" className="cta-link mt-8 w-fit">Return to the full journey</Link>
    </main>
  );
}
