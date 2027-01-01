'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AmbientBackdrop from '@/components/canvas/AmbientBackdrop';
import CosmicScaleRail from '@/components/dom/CosmicScaleRail';
import Hero from '@/components/dom/Hero';
import PhaseSection from '@/components/dom/PhaseSection';
import { useReducedMotion } from '@/components/shared/useReducedMotion';
import { useWheelSectionSnap } from '@/components/shared/useWheelSectionSnap';
import { substratePillars } from '@/lib/content/substrate';
import { desertTreeBelief, phases } from '@/lib/content/vision';
import { rememberHomeScroll } from '@/lib/home-scroll';

/**
 * Restored 7-Chapter Abstract Quantum Realm -> Phases -> Universe Experience.
 *
 * Chapter 0 (#hero):           QuantumField
 * Chapter 1 (#evolution):      Quantum -> Atomic crossfade + Core Substrate Constellation
 * Chapter 2 (#phase-1):        CinematicAtom + Genesis belonging products
 * Chapter 3 (#phase-2):        MolecularNetwork + Cultivation societal roots
 * Chapter 4 (#phase-3):        OrbitalHarmony (Solar System) + Symbiosis + Brahmand Solar Bridge
 * Chapter 5 (#phase-4):        GalacticExpanse (Spiral Galaxy) + Horizon + Brahmand Omniverse
 * Chapter 6 (#belief-section): Spiral Galaxy -> Luminous Desert Tree morph + Our Belief
 */
export default function CosmicJourneyHome() {
  const reducedMotion = useReducedMotion();
  useWheelSectionSnap(reducedMotion);

  return (
    <main id="main-content" tabIndex={-1} className="relative bg-transparent">
      {/* Full-viewport living 3D Quantum -> Universe WebGL canvas (ON BY DEFAULT) */}
      <AmbientBackdrop />

      {/* Right-edge subtle cosmic elevation rail */}
      <CosmicScaleRail />

      {/* 7 Full-Viewport Open-Canvas Chapters */}
      <div className="content-wrapper">
        {/* Stage 0: Quantum Realm */}
        <Hero />

        {/* Stage 1: Our Evolution (Quantum -> Atomic Crossfade + Core Intelligence & OS Substrate) */}
        <section
          id="evolution"
          aria-labelledby="evolution-heading"
          className="journey-section relative flex items-end justify-center px-5 pt-24 pb-12 md:px-10 md:pb-16"
        >
          <div className="mx-auto w-full max-w-5xl text-center">
            <p className="mono-kicker text-glow mb-2 text-[var(--accent-gold-bright)]">
              Quantum &rarr; Atomic &middot; Core Intelligence &amp; OS Substrate
            </p>
            <h2
              id="evolution-heading"
              className="text-section-cosmic text-glow mb-3 font-bold text-white"
            >
              Our Evolution
            </h2>
            <p className="text-glow-soft mx-auto mb-6 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] md:text-xl">
              Innvt begins with sovereign offline intelligence and practical tools, compounding
              through four evolutionary phases toward deep infrastructure and a shared universe.
            </p>

            {/* Translucent Floating Substrate Constellation */}
            <div className="mx-auto mb-5 grid max-w-4xl gap-2.5 text-left sm:grid-cols-2 lg:grid-cols-4">
              {substratePillars.map((pillar) => (
                <Link
                  key={pillar.id}
                  href={`/technology#${pillar.id}`}
                  onClick={rememberHomeScroll}
                  className="cosmic-readout flex flex-col justify-between gap-1.5 px-4 py-3 no-underline transition-[border-color] hover:border-[var(--accent-corporate-gold)]"
                  style={{ '--pill-accent': pillar.accentToken } as CSSProperties}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: pillar.accentToken }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold text-white">{pillar.name}</span>
                  </div>
                  <p className="text-xs leading-5 text-[var(--text-secondary)]">
                    {pillar.shortRole}
                  </p>
                </Link>
              ))}
            </div>

            <Link
              href="/technology"
              onClick={rememberHomeScroll}
              className="mono-kicker text-glow inline-flex items-center gap-1.5 text-[var(--accent-gold-bright)] hover:underline"
            >
              <span>Inspect the Sovereign Substrate</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Stages 2–5: Four Evolutionary Phases (Each Showcasing Its Belonging Products) */}
        {phases.map((phase) => (
          <PhaseSection key={phase.id} phase={phase} />
        ))}

        {/* Stage 6: Our Belief (Spiral Galaxy -> Luminous Desert Tree Morph) */}
        <section
          id="belief-section"
          aria-labelledby="belief-heading"
          className="journey-section relative flex items-end justify-center px-6 pt-24 pb-16"
        >
          <div className="mx-auto max-w-4xl text-center">
            <h2
              id="belief-heading"
              className="mono-kicker text-glow mb-4 text-[var(--accent-gold-bright)]"
            >
              Our Belief
            </h2>
            <blockquote className="gradient-gold text-glow text-2xl font-light italic leading-relaxed md:text-4xl">
              &ldquo;{desertTreeBelief.quote}&rdquo;
            </blockquote>
            <p className="text-glow-soft mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--text-secondary)] md:text-lg">
              {desertTreeBelief.caption}
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
