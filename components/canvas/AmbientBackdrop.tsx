'use client';

import dynamic from 'next/dynamic';
import StaticVisualFallback from '@/components/dom/StaticVisualFallback';
import { useGPUDetection } from '@/components/shared/GPUDetectionProvider';
import { useReducedMotion } from '@/components/shared/useReducedMotion';
import { useVisualMode } from '@/components/shared/VisualModeProvider';

const LazyWebGLScene = dynamic(() => import('./Scene'), {
  ssr: false,
  loading: () => <StaticVisualFallback reason="ambient-loading" />,
});

/**
 * Lazy-loaded ambient visual backdrop.
 *
 * Reduced-motion, Still Mode, and Tier-0 visitors render the pure CSS/SVG
 * Spatial Glassmorphism backdrop without downloading Three.js or React Three Fiber.
 */
export default function AmbientBackdrop() {
  const reducedMotion = useReducedMotion();
  const { effectiveStatic } = useVisualMode();
  const { use2DFallback, isLoading, qualitySettings } = useGPUDetection();

  if (reducedMotion) {
    return <StaticVisualFallback reason="reduced-motion" />;
  }

  if (effectiveStatic) {
    return <StaticVisualFallback reason="still-mode" />;
  }

  if (isLoading || use2DFallback || !qualitySettings || qualitySettings.tier === 0) {
    return <StaticVisualFallback reason={isLoading ? 'gpu-probing' : 'gpu-fallback'} />;
  }

  return (
    <div className="canvas-container" aria-hidden="true">
      <LazyWebGLScene />
    </div>
  );
}
