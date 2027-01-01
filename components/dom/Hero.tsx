'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import InnvtEmblem from '@/components/dom/InnvtEmblem';
import { useReducedMotion } from '@/components/shared/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-content', {
        opacity: 0,
        y: 36,
        duration: 1.1,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.to('.hero-content', {
        y: 90,
        opacity: 0.28,
        scrollTrigger: {
          id: 'home-hero-parallax',
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="journey-section relative flex flex-col items-center justify-center px-6 pt-24 pb-12"
    >
      <div className="hero-content mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-6">
          <InnvtEmblem size={68} decorative={false} />
        </div>

        <h1 className="mb-4 text-7xl font-bold tracking-tight text-white text-glow sm:text-8xl md:text-9xl">
          Innvt
        </h1>

        <p className="text-hero-cosmic gradient-gold text-glow mb-6 font-bold">
          Build Beyond
        </p>

        <p className="text-glow-soft max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] md:text-2xl">
          We build the tools, systems, and relationships that help life feel at home on Earth and
          beyond.
        </p>
      </div>

      <a
        href="#evolution"
        className="mono-kicker text-glow-soft absolute bottom-8 inline-flex items-center gap-2 text-[var(--accent-gold-bright)] no-underline hover:opacity-90"
        aria-label="Begin the journey from the Quantum Realm into Our Evolution"
      >
        <span>Quantum Realm · Scroll to expand scale</span>
        <ChevronDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
