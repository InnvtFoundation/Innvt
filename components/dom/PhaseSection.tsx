'use client';

import { useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { rememberHomeScroll } from '@/lib/home-scroll';
import type { PhaseContent } from '@/lib/content/vision';

interface PhaseSectionProps {
  phase: PhaseContent;
}

/**
 * Full-viewport open-canvas cosmic Phase stage.
 * Upper 65–75% stays completely open for the living 3D scale (Atomic, Molecular,
 * Solar, or Galactic), while phase typography and the interactive belonging
 * product constellation anchor cleanly along the lower viewport edge.
 */
export default function PhaseSection({ phase }: PhaseSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(phase.constellationProducts[0]?.id ?? '');
  const activeProduct =
    phase.constellationProducts.find((item) => item.id === selectedId) ??
    phase.constellationProducts[0];

  return (
    <section
      id={phase.id}
      aria-labelledby={`${phase.id}-heading`}
      className="journey-section relative flex items-end justify-center px-5 pt-24 pb-12 md:px-10 md:pb-14"
    >
      <div className="mx-auto w-full max-w-5xl text-center">
        <div className="mb-5 space-y-2">
          <p className="mono-kicker text-glow text-[var(--accent-gold-bright)]">
            Phase 0{phase.number} &middot; {phase.scaleLabel} &middot; {phase.timeframe}
          </p>
          <h2
            id={`${phase.id}-heading`}
            className="gradient-gold text-glow text-5xl font-bold tracking-tight md:text-7xl"
          >
            {phase.name}
          </h2>
          <p className="mono-meta text-glow-soft uppercase tracking-[0.22em] text-[var(--text-secondary)]">
            {phase.accent}
          </p>
          <p className="text-glow-soft mx-auto max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-xl">
            {phase.shortDescription}
          </p>
        </div>

        {/* Phase-Embedded Belonging Product Constellation Strip */}
        <div className="mx-auto mb-5 max-w-4xl space-y-2.5">
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label={`${phase.name} belonging products and systems`}
          >
            {phase.constellationProducts.map((item) => {
              const isSelected = activeProduct?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  onMouseEnter={() => setSelectedId(item.id)}
                  aria-pressed={isSelected}
                  className="cosmic-pill"
                  style={{ '--pill-accent': item.accentToken } as CSSProperties}
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: item.accentToken }}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>

          {activeProduct && (
            <div
              className="cosmic-readout mx-auto flex flex-col items-center justify-between gap-2 px-4 py-2.5 text-left sm:flex-row sm:gap-4"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-sm">
                <span
                  className="font-semibold"
                  style={{ color: activeProduct.accentTextToken }}
                >
                  {activeProduct.name}
                </span>
                <span className="mono-meta" aria-hidden="true">
                  ·
                </span>
                <span className="text-[var(--text-secondary)]">{activeProduct.summary}</span>
              </div>
              <Link
                href={activeProduct.href}
                onClick={rememberHomeScroll}
                className="mono-kicker inline-flex shrink-0 items-center gap-1 text-[var(--accent-gold-bright)] hover:underline"
              >
                <span>{activeProduct.role}</span>
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>

        <Link
          href={phase.href}
          onClick={rememberHomeScroll}
          className="text-glow inline-flex items-center gap-2 text-base font-semibold text-[var(--accent-gold-bright)] no-underline hover:opacity-90 md:text-lg"
          aria-label={`Explore ${phase.name}`}
        >
          <span className="gradient-gold">Explore {phase.name}</span>
          <ArrowRight size={20} aria-hidden="true" className="text-[var(--accent-gold-bright)]" />
        </Link>
      </div>
    </section>
  );
}
