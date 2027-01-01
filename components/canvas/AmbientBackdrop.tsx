'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import StaticVisualFallback from '@/components/dom/StaticVisualFallback';
import { useGPUDetection } from '@/components/shared/GPUDetectionProvider';
import { useReducedMotion } from '@/components/shared/useReducedMotion';
import { useVisualMode } from '@/components/shared/VisualModeProvider';

const LazyWebGLScene = dynamic(() => import('./Scene'), {
  ssr: false,
  loading: () => (
    <div
      className="canvas-container cosmic-preload-aura"
      aria-hidden="true"
      data-testid="cosmic-canvas-loading"
    />
  ),
});

/**
 * Full-viewport living Quantum -> Phases -> Universe WebGL canvas.
 *
 * Runs ON BY DEFAULT on load whenever WebGL2 is available (adaptive Tiers 1–3).
 * Falls back gracefully to StaticVisualFallback ONLY when WebGL2 is genuinely
 * absent, prefers-reduced-motion is enabled, or Still visual mode is selected.
 */
export default function AmbientBackdrop() {
  const reducedMotion = useReducedMotion();
  const { effectiveStatic } = useVisualMode();
  const { use2DFallback, isLoading, qualitySettings } = useGPUDetection();

  useEffect(() => {
    if (!reducedMotion && !effectiveStatic) {
      void import('./Scene');
    }
  }, [reducedMotion, effectiveStatic]);

  if (reducedMotion) {
    return <StaticVisualFallback reason="reduced-motion" />;
  }

  if (effectiveStatic) {
    return <StaticVisualFallback reason="still-mode" />;
  }

  if (isLoading) {
    return (
      <div
        className="canvas-container cosmic-preload-aura"
        aria-hidden="true"
        data-testid="cosmic-canvas-loading"
      />
    );
  }

  if (use2DFallback || !qualitySettings || qualitySettings.tier === 0) {
    return <StaticVisualFallback reason="gpu-fallback" />;
  }

  return (
    <div className="canvas-container" aria-hidden="true">
      <LazyWebGLScene />
    </div>
  );
}
