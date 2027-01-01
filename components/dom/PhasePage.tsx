import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectCard from '@/components/dom/ProjectCard';
import StatusPill from '@/components/dom/StatusPill';
import { phases, type PhaseContent } from '@/lib/content/vision';

interface PhasePageProps {
  phase: PhaseContent;
}

export default function PhasePage({ phase }: PhasePageProps) {
  const nextPhase = phases.find((candidate) => candidate.number === phase.number + 1);

  return (
    <main id="main-content" tabIndex={-1} className="page-shell--subpage">
      <div className="subpage-nebula" aria-hidden="true" />
      <div className="innvt-container py-10 md:py-16 space-y-12">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="mono-kicker inline-flex items-center gap-2 text-[var(--accent-gold-bright)] hover:underline"
            aria-label="Back to Innvt cosmic journey"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Journey</span>
          </Link>
          <span className="mono-meta" aria-hidden="true">
            ·
          </span>
          <Link
            href="/vision"
            className="mono-meta hover:text-[var(--accent-gold-bright)] hover:underline"
            aria-label="View Vision overview"
          >
            Vision Overview
          </Link>
        </div>

        <header className="max-w-4xl space-y-4">
          <p className="mono-kicker text-[var(--accent-gold-bright)]">
            Phase 0{phase.number} · {phase.scaleLabel} · {phase.timeframe} · {phase.accent}
          </p>
          <h1 className="display-hero gradient-gold">{phase.name}</h1>
          <p className="text-xl leading-8 text-[var(--text-primary)] md:text-2xl">
            {phase.headline}
          </p>
          <p className="text-base leading-7 text-[var(--text-secondary)]">
            {phase.longDescription}
          </p>
          <div className="pt-1">
            <StatusPill status={phase.lifecycle} />
          </div>
        </header>

        {/* Belonging Products Quick Constellation */}
        <section className="space-y-3" aria-label={`Products and systems in ${phase.name}`}>
          <p className="mono-kicker">Belonging Products &amp; Systems</p>
          <div className="flex flex-wrap gap-2">
            {phase.constellationProducts.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="cosmic-pill no-underline"
                style={{ '--pill-accent': item.accentToken } as CSSProperties}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.accentToken }}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
                <span className="mono-meta text-[11px]">{item.role}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="glass-subpanel border-[var(--border-glass-strong)] p-6 md:p-7 space-y-2.5 max-w-4xl">
          <h2 className="mono-kicker">Current State</h2>
          <p className="text-sm leading-7 text-[var(--text-secondary)] md:text-base">
            {phase.currentState}
          </p>
        </section>

        <section className="space-y-6" aria-labelledby="projects-heading">
          <div className="space-y-2">
            <p className="mono-kicker">Phase Constellation</p>
            <h2 id="projects-heading" className="section-heading">
              What {phase.name} Showcases &amp; Builds
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {phase.projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        {phase.longRangeExplorations && phase.longRangeExplorations.length > 0 && (
          <section className="space-y-6" aria-labelledby="explorations-heading">
            <div className="space-y-2">
              <p className="mono-kicker text-[var(--accent-prism-violet-text)]">
                Long-Range R&amp;D &amp; Early Explorations
              </p>
              <h2 id="explorations-heading" className="section-heading">
                Preserved Early Concepts
              </h2>
              <p className="max-w-3xl text-sm leading-6 text-[var(--text-secondary)]">
                Early conceptual directions retained transparently on Innvt’s long-range R&amp;D
                shelf while engineering focus centers on our 4 core substrate pillars and 10
                canonical ecosystem brands.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {phase.longRangeExplorations.map((item) => (
                <ProjectCard key={item.name} project={item} />
              ))}
            </div>
          </section>
        )}

        <section className="glass-panel p-6 md:p-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p className="mono-kicker">Build Beyond Continuity</p>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {nextPhase ? `Continue to ${nextPhase.name}` : 'Return to the full journey'}
            </h2>
          </div>
          <Link
            href={nextPhase?.href || '/'}
            className="btn-primary w-fit"
            aria-label={nextPhase ? `Explore ${nextPhase.name}` : 'Return to the Innvt homepage'}
          >
            <span>{nextPhase ? `Explore ${nextPhase.name}` : 'Return to the full journey'}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
