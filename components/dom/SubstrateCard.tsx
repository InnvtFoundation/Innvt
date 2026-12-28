import type { CSSProperties } from 'react';
import StatusPill from '@/components/dom/StatusPill';
import type { SubstratePillar } from '@/lib/content/substrate';

interface SubstrateCardProps {
  pillar: SubstratePillar;
  detailed?: boolean;
}

export default function SubstrateCard({ pillar, detailed = false }: SubstrateCardProps) {
  return (
    <article
      id={detailed ? pillar.id : undefined}
      className="glass-card justify-between gap-4"
      style={{ '--card-accent': pillar.accentToken } as CSSProperties}
    >
      <div className="space-y-3">
        <p className="mono-kicker" style={{ color: pillar.accentTextToken }}>
          {detailed ? pillar.role : pillar.shortRole}
        </p>
        <h3 className={detailed ? 'text-2xl font-bold text-[var(--text-primary)]' : 'text-xl font-bold text-[var(--text-primary)]'}>
          {pillar.name}
        </h3>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          {detailed ? pillar.longDescription : pillar.shortDescription}
        </p>
      </div>

      <div className="space-y-3 pt-1">
        {detailed && (
          <ul className="flex flex-wrap gap-2" aria-label={`${pillar.name} capabilities`}>
            {pillar.capabilities.map((cap) => (
              <li key={cap} className="tag-pill">
                {cap}
              </li>
            ))}
          </ul>
        )}
        <StatusPill status={pillar.status} />
      </div>
    </article>
  );
}
