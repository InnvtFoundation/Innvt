'use client';

import { createContext, useCallback, useContext, useSyncExternalStore, type ReactNode } from 'react';
import { readLocalValue, writeLocalValue } from '@/lib/browser-storage';
import { useReducedMotion } from './useReducedMotion';

export type VisualMode = 'live' | 'static' | 'webgl';

// Version-namespaced key (v2) so stale 'static' values stored by pre-2027
// corporate builds never silently disable the restored living WebGL journey.
const VISUAL_STORAGE_KEY = 'innvt-cosmic-visual-v2';
const VISUAL_EVENT = 'innvt-visual-mode-change';

interface VisualModeContextValue {
  mode: VisualMode;
  effectiveStatic: boolean;
  toggleStillMode: () => void;
}

const VisualModeContext = createContext<VisualModeContextValue | null>(null);

function getClientVisualMode(): VisualMode {
  if (typeof window === 'undefined') return 'live';
  const param = new URLSearchParams(window.location.search).get('visual');
  if (param === 'static') return 'static';
  if (param === 'webgl') return 'webgl';
  const saved = readLocalValue(VISUAL_STORAGE_KEY);
  if (saved === 'static') return 'static';
  return 'live';
}

function subscribeVisualMode(callback: () => void) {
  window.addEventListener(VISUAL_EVENT, callback);
  window.addEventListener('popstate', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(VISUAL_EVENT, callback);
    window.removeEventListener('popstate', callback);
    window.removeEventListener('storage', callback);
  };
}

export function useVisualMode() {
  const ctx = useContext(VisualModeContext);
  if (!ctx) throw new Error('useVisualMode must be used within VisualModeProvider');
  return ctx;
}

export function VisualModeProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const mode = useSyncExternalStore<VisualMode>(
    subscribeVisualMode,
    getClientVisualMode,
    () => 'live',
  );

  const effectiveStatic = reducedMotion || mode === 'static';

  const toggleStillMode = useCallback(() => {
    const current = getClientVisualMode();
    const next: 'live' | 'static' = current === 'static' ? 'live' : 'static';
    writeLocalValue(VISUAL_STORAGE_KEY, next);
    if (typeof window !== 'undefined' && window.location.search.includes('visual=')) {
      const url = new URL(window.location.href);
      url.searchParams.delete('visual');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
    window.dispatchEvent(new Event(VISUAL_EVENT));
  }, []);

  return (
    <VisualModeContext.Provider value={{ mode, effectiveStatic, toggleStillMode }}>
      {children}
    </VisualModeContext.Provider>
  );
}
