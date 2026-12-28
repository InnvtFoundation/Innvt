import type { CSSProperties } from 'react';
import StatusPill from '@/components/dom/StatusPill';
import type { PhaseProject } from '@/lib/content/vision';

interface ProjectCardProps {
  project: PhaseProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="glass-card justify-between gap-4"
      style={
        project.accentToken
          ? ({ '--card-accent': project.accentToken } as CSSProperties)
          : undefined
      }
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-[var(--text-primary)]">{project.name}</h3>
          <StatusPill status={project.lifecycle} label={project.status} />
        </div>
        <p className="text-base font-medium text-[var(--text-primary)]">{project.description}</p>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">{project.details}</p>
      </div>

      <div className="space-y-3 pt-1">
        <ul className="flex flex-wrap gap-2" aria-label={`${project.name} focus areas`}>
          {project.tags.map((tag) => (
            <li key={tag} className="tag-pill">
              {tag}
            </li>
          ))}
        </ul>
        {project.reference && (
          <a
            href={project.reference.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium text-[var(--accent-corporate-gold)] underline"
          >
            {project.reference.label}
          </a>
        )}
      </div>
    </article>
  );
}
