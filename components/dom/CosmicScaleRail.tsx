'use client';

import { useEffect, useState } from 'react';

const scaleNodes = [
  { id: 'hero', label: 'Quantum' },
  { id: 'evolution', label: 'Evolution' },
  { id: 'phase-1', label: '01 Genesis' },
  { id: 'phase-2', label: '02 Cultivation' },
  { id: 'phase-3', label: '03 Symbiosis' },
  { id: 'phase-4', label: '04 Horizon' },
  { id: 'belief-section', label: 'Belief' },
] as const;

export default function CosmicScaleRail() {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const syncActive = () => {
      const mid = window.scrollY + window.innerHeight * 0.48;
      let current: string = scaleNodes[0].id;
      for (const node of scaleNodes) {
        const el = document.getElementById(node.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (mid >= top) {
          current = node.id;
        }
      }
      setActiveId(current);
    };

    syncActive();
    window.addEventListener('scroll', syncActive, { passive: true });
    window.addEventListener('resize', syncActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncActive);
      window.removeEventListener('resize', syncActive);
    };
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const targetTop = el.getBoundingClientRect().top + window.scrollY;
    if (window.__lenis) {
      window.__lenis.scrollTo(targetTop, { duration: 0.75 });
    } else {
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  return (
    <nav className="cosmic-rail" aria-label="Cosmic scale journey navigation">
      {scaleNodes.map((node) => {
        const active = activeId === node.id;
        return (
          <button
            key={node.id}
            type="button"
            onClick={() => jumpTo(node.id)}
            aria-current={active ? 'true' : undefined}
            aria-label={`Jump to ${node.label}`}
            className="cosmic-rail__item"
          >
            <span>{node.label}</span>
            <span className="cosmic-rail__dot" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
