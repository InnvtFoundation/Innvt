import type { CSSProperties } from 'react';
import type { LifecycleStatus } from '@/lib/content/config';

const statusColorMap: Record<LifecycleStatus, string> = {
  'Active Development': 'var(--status-active)',
  'Internal Preview': 'var(--status-preview)',
  Upcoming: 'var(--status-upcoming)',
  'Long-Range Research': 'var(--accent-prism-violet)',
};

interface StatusPillProps {
  status: LifecycleStatus;
  label?: string;
}

export default function StatusPill({ status, label }: StatusPillProps) {
  const color = statusColorMap[status];
  return (
    <span className="status-pill" style={{ '--pill-color': color } as CSSProperties}>
      <span className="status-pill__dot" aria-hidden="true" />
      {label ?? status}
    </span>
  );
}
