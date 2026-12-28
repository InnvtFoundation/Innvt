import type { CSSProperties } from 'react';
import type { LifecycleStatus } from '@/lib/content/config';

const statusColorMap: Record<LifecycleStatus, { color: string; text: string }> = {
  'Active Development': { color: 'var(--status-active)', text: 'var(--status-active)' },
  'Internal Preview': { color: 'var(--status-preview)', text: 'var(--status-preview)' },
  Upcoming: { color: 'var(--status-upcoming)', text: 'var(--status-upcoming)' },
  'Long-Range Research': {
    color: 'var(--accent-prism-violet)',
    text: 'var(--accent-prism-violet-text)',
  },
};

interface StatusPillProps {
  status: LifecycleStatus;
  label?: string;
}

export default function StatusPill({ status, label }: StatusPillProps) {
  const { color, text } = statusColorMap[status];
  return (
    <span
      className="status-pill"
      style={{ '--pill-color': color, '--pill-text': text } as CSSProperties}
    >
      <span className="status-pill__dot" aria-hidden="true" />
      {label ?? status}
    </span>
  );
}
