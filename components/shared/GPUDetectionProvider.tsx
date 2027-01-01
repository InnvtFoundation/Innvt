'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import {
  detectGPUTier,
  getQualityPreset,
  isWebGLSupported,
  setQualityTier,
  type LocalGPUTierResult,
  type QualitySettings,
  type QualityTier,
} from '@/lib/gpu-detection';
import { useReducedMotion } from './useReducedMotion';
import { useVisualMode } from './VisualModeProvider';

interface GPUDetectionContextValue {
  gpuTier: LocalGPUTierResult | null;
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

export function GPUDetectionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const { mode, effectiveStatic } = useVisualMode();
  const [state, setState] = useState<GPUDetectionContextValue>({
    gpuTier: null,
    qualitySettings: null,
    isLoading: true,
    use2DFallback: false,
  });

  useEffect(() => {
    let cancelled = false;
    const apply = (gpuTier: LocalGPUTierResult, qualitySettings: QualitySettings) => {
      if (!cancelled) {
        setState({
          gpuTier,
          qualitySettings,
          isLoading: false,
          use2DFallback: qualitySettings.use2DFallback,
        });
      }
    };

    async function initialize() {
      if (pathname !== '/') return;
      if (effectiveStatic) {
        apply({ tier: 0, type: 'FALLBACK' }, getQualityPreset(0));
        return;
      }
      if (mode === 'webgl') {
        const tier: QualityTier = isWebGLSupported() ? 1 : 0;
        setQualityTier(tier);
        apply({ tier, type: 'SOFTWARE_WEBGL2', gpu: 'qa-webgl' }, getQualityPreset(tier));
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
    return () => {
      cancelled = true;
    };
  }, [pathname, effectiveStatic, mode, reducedMotion]);

  useEffect(() => {
    const adjusted = (event: Event) => {
      const tier = (event as CustomEvent<{ newTier?: number }>).detail?.newTier;
      if (typeof tier !== 'number' || !Number.isInteger(tier) || tier < 0 || tier > 3) return;
      const qualitySettings = getQualityPreset(tier as QualityTier);
      setQualityTier(tier as QualityTier);
      setState((previous) => ({
        ...previous,
        qualitySettings,
        use2DFallback: qualitySettings.use2DFallback,
        isLoading: false,
      }));
    };
    window.addEventListener('quality-adjusted', adjusted);
    return () => window.removeEventListener('quality-adjusted', adjusted);
  }, []);

  return (
    <GPUDetectionContext.Provider
      value={
        effectiveStatic
          ? {
              ...state,
              qualitySettings: getQualityPreset(0),
              use2DFallback: true,
              isLoading: false,
            }
          : state
      }
    >
      {children}
    </GPUDetectionContext.Provider>
  );
}
