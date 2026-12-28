import type { PhaseProject } from '@/lib/site-content';

interface ProjectCardProps {
  project: PhaseProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-2xl font-semibold text-white">{project.name}</h3>
        <span className="status-pill">{project.status}</span>
      </div>
      <p className="mt-4 text-lg text-foreground-secondary">{project.description}</p>
      <p className="mt-5 leading-7 text-foreground-tertiary">{project.details}</p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} focus areas`}>
        {project.tags.map((tag) => (
          <li key={tag} className="tag-pill">
            {tag}
          </li>
        ))}
      </ul>
      {project.reference && (
        <a href={project.reference.href} className="mt-5 inline-block text-sm text-accent-light underline">
          {project.reference.label}
        </a>
      )}
    </article>
  );
}
