'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '@/components/dom/Hero';
import PhaseSection from '@/components/dom/PhaseSection';
import Scene from '@/components/canvas/Scene';
import { useReducedMotion } from '@/components/shared/useReducedMotion';
import { foundingTeam, phases } from '@/lib/site-content';
import { useWheelSectionSnap } from '@/components/shared/useWheelSectionSnap';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useWheelSectionSnap(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Fade in animation on load
      gsap.from('.hero-content', {
        opacity: 0,
        y: 50,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      });
    }, mainRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <main id="main-content" tabIndex={-1} ref={mainRef} className="relative">
      {/* 3D Background Scene */}
      <div className="canvas-container" aria-hidden="true">
        <Scene />
      </div>

      {/* Content */}
      <div className="content-wrapper">
        <Hero />

        {/* Evolution Intro Section */}
        <section
          id="evolution"
          className="journey-section relative min-h-screen flex items-end justify-center px-6 py-16"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-section font-bold mb-6 text-glow">Our Evolution</h2>
            <p className="text-xl max-w-3xl mx-auto text-foreground-secondary text-glow-soft">
              Innvt begins with practical products and compounds toward foundational systems,
              deep infrastructure, and a future where humanity can build responsibly beyond Earth.
            </p>
            <div className="mt-8 grid gap-3 text-left md:grid-cols-5">
              {foundingTeam.map((role) => (
                <div key={role} className="rounded-sm border border-border bg-black/45 p-4 text-sm text-foreground-tertiary">
                  {role}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Phase Sections */}
        {phases.map((phase) => (
          <PhaseSection
            key={phase.id}
            id={phase.id}
            phaseNumber={phase.number}
            phaseName={phase.name}
            title={phase.name}
            timeframe={phase.timeframe}
            accent={phase.accent}
            description={phase.shortDescription}
            href={phase.href}
          />
        ))}

        {/* Belief Section */}
        <section
          id="belief-section"
          className="journey-section relative border-t border-border flex items-end py-16"
          style={{ minHeight: '100vh' }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-subsection font-bold mb-8">Our Belief</h2>
              <blockquote className="text-2xl md:text-3xl font-light italic leading-relaxed gradient-gold text-glow">
                &ldquo;When we plant a tree, plant it in a desert, not in a forest, then there is
                a meaning for the word &lsquo;shade&rsquo;.&rdquo;
              </blockquote>
              <p className="mt-8 text-lg leading-8 text-foreground-secondary">
                Build Beyond means choosing the harder ground because that is where real shelter,
                systems, and civilization-level responsibility begin.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
