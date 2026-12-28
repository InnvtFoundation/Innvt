'use client';

import { createContext, Suspense, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { detectGPUTier, getQualityPreset, isWebGLSupported, setQualityTier, type QualitySettings, type QualityTier } from '@/lib/gpu-detection';
import type { TierResult } from 'detect-gpu';
import { useReducedMotion } from './useReducedMotion';

interface GPUDetectionContextValue {
  gpuTier: TierResult | null;
  qualitySettings: QualitySettings | null;
  isLoading: boolean;
  use2DFallback: boolean;
}

const GPUDetectionContext = createContext<GPUDetectionContextValue | null>(null);

export function useGPUDetection() {
  const context = useContext(GPUDetectionContext);
  if (!context) throw new Error('useGPUDetection must be used within GPUDetectionProvider');
  return context;
}

function VisualModeObserver({ onChange }: { onChange: (mode: string | null) => void }) {
  const params = useSearchParams();
  const mode = params.get('visual');
  useEffect(() => onChange(mode), [mode, onChange]);
  return null;
}

export function GPUDetectionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [visualMode, setVisualMode] = useState<string | null>(null);
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState<GPUDetectionContextValue>({
    gpuTier: null, qualitySettings: null, isLoading: true, use2DFallback: false,
  });

  useEffect(() => {
    let cancelled = false;
    const apply = (gpuTier: TierResult, qualitySettings: QualitySettings) => {
      if (!cancelled) setState({ gpuTier, qualitySettings, isLoading: false, use2DFallback: qualitySettings.use2DFallback });
    };
    async function initialize() {
      if (pathname !== '/') return;
      if (reducedMotion || visualMode === 'static') {
        apply({ tier: 0, type: 'FALLBACK' }, getQualityPreset(0));
        return;
      }
      // Explicit QA mode exercises the renderer even on software GPUs.
      if (visualMode === 'webgl') {
        const tier = isWebGLSupported() ? 1 : 0;
        setQualityTier(tier);
        apply({ tier, type: 'FALLBACK', gpu: 'qa-webgl' }, getQualityPreset(tier));
        return;
      }
      try {
        const result = await detectGPUTier();
        apply(result.gpuTier, result.qualitySettings);
      } catch {
        apply({ tier: 0, type: 'FALLBACK' }, getQualityPreset(0));
      }
    }
    void initialize();
    return () => { cancelled = true; };
  }, [pathname, reducedMotion, visualMode]);

  useEffect(() => {
    const adjusted = (event: Event) => {
      const tier = (event as CustomEvent<{ newTier?: number }>).detail?.newTier;
      if (typeof tier !== 'number' || !Number.isInteger(tier) || tier < 0 || tier > 3) return;
      const qualitySettings = getQualityPreset(tier as QualityTier);
      setQualityTier(tier as QualityTier);
      setState(previous => ({ ...previous, qualitySettings, use2DFallback: qualitySettings.use2DFallback, isLoading: false }));
    };
    window.addEventListener('quality-adjusted', adjusted);
    return () => window.removeEventListener('quality-adjusted', adjusted);
  }, []);

  // These modes take effect on the same render as navigation or a preference change.
  const forceStatic = reducedMotion || visualMode === 'static';
  return (
    <GPUDetectionContext.Provider value={forceStatic ? { ...state, qualitySettings: getQualityPreset(0), use2DFallback: true, isLoading: false } : state}>
      <Suspense fallback={null}><VisualModeObserver onChange={setVisualMode} /></Suspense>
      {children}
    </GPUDetectionContext.Provider>
  );
}
