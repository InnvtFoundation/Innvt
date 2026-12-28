'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { rememberHomeScroll } from '@/lib/home-scroll';

interface PhaseSectionProps {
  id: string;
  phaseNumber: number;
  phaseName: string;
  title: string;
  timeframe: string;
  accent: string;
  description: string;
  href: string;
}

export default function PhaseSection({
  id,
  phaseNumber,
  phaseName,
  title,
  timeframe,
  accent,
  description,
  href,
}: PhaseSectionProps) {
  return (
    <section
      id={id}
      className="journey-section relative min-h-screen flex items-end justify-center px-6 py-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <p className="text-sm md:text-base font-semibold mb-3 gradient-gold uppercase tracking-wider text-glow">
            Phase {phaseNumber} &middot; {phaseName} &middot; {timeframe}
          </p>
          <h2 className="text-5xl md:text-7xl font-bold mb-5 gradient-gold text-glow">
            {title}
          </h2>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-foreground-tertiary">
            {accent}
          </p>
          <p className="text-xl md:text-2xl text-foreground-secondary leading-relaxed max-w-3xl mx-auto text-glow-soft">
            {description}
          </p>
        </div>

        <Link
          href={href}
          onClick={rememberHomeScroll}
          className="inline-flex items-center gap-2 text-lg font-semibold gradient-gold text-glow group/link hover:opacity-80 transition-opacity"
          aria-label={`Explore ${title}`}
        >
          <span>Explore {title}</span>
          <ArrowRight
            size={24}
            aria-hidden="true"
            className="group-hover/link:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </section>
  );
}
