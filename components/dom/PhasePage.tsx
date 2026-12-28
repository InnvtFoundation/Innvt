import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ProjectCard from '@/components/dom/ProjectCard';
import { phases, type PhaseContent } from '@/lib/site-content';

interface PhasePageProps {
  phase: PhaseContent;
}

export default function PhasePage({ phase }: PhasePageProps) {
  const nextPhase = phases.find((candidate) => candidate.number === phase.number + 1);

  return (
    <main id="main-content" tabIndex={-1} className="phase-page">
      <div className="phase-page__background" aria-hidden="true" />

      <div className="phase-page__content mx-auto w-full max-w-7xl px-5 pt-28 pb-10 sm:px-6 md:pb-16 lg:px-8">
        <Link href="/" className="back-link" aria-label="Back to Innvt home page">
          <ArrowLeft size={20} aria-hidden="true" />
          Back to Home
        </Link>

        <header className="mt-12 max-w-5xl">
          <p className="phase-kicker">
            Phase {phase.number} · {phase.timeframe} · {phase.accent}
          </p>
          <h1 className="mt-5 text-hero font-bold gradient-gold">{phase.name}</h1>
          <p className="mt-6 max-w-3xl text-2xl leading-9 text-foreground-secondary">
            {phase.headline}
          </p>
          <p className="mt-8 max-w-4xl text-lg leading-8 text-foreground-tertiary">
            {phase.longDescription}
          </p>
        </header>

        <section className="mt-14 max-w-4xl rounded-sm border border-border bg-black/55 p-6 md:p-8">
          <h2 className="text-2xl font-semibold text-white">Current State</h2>
          <p className="mt-4 leading-8 text-foreground-secondary">{phase.currentState}</p>
        </section>

        <section className="mt-16" aria-labelledby="projects-heading">
          <div className="max-w-4xl">
            <p className="phase-kicker">Project constellation</p>
            <h2 id="projects-heading" className="mt-3 text-section font-bold text-white">
              What This Phase Builds
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {phase.projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-border pt-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="phase-kicker">Build Beyond</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                {nextPhase ? `Continue to ${nextPhase.name}` : 'Return to the full journey'}
              </h2>
            </div>
            <Link
              href={nextPhase?.href || '/'}
              className="cta-link"
              aria-label={nextPhase ? `Explore ${nextPhase.name}` : 'Return to the Innvt homepage'}
            >
              {nextPhase ? `Explore ${nextPhase.name}` : 'Return to the full journey'}
              <ArrowRight size={20} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
