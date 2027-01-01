'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { ScaleJourneyManager } from '@/components/scenes/ScaleJourneyManager';
import { performanceMonitor } from '@/lib/performance-monitor';
import { useGPUDetection } from '@/components/shared/GPUDetectionProvider';
import { WebGLErrorBoundary } from '@/components/shared/WebGLErrorBoundary';
import StaticVisualFallback from '@/components/dom/StaticVisualFallback';
import { useReducedMotion } from '@/components/shared/useReducedMotion';

function PerformanceMonitor({ autoAdjust }: { autoAdjust: boolean }) {
  useEffect(() => {
    performanceMonitor.start(autoAdjust);
    const reset = () => performanceMonitor.reset();
    document.addEventListener('visibilitychange', reset);
    return () => {
      document.removeEventListener('visibilitychange', reset);
      performanceMonitor.stop();
    };
  }, [autoAdjust]);

  useFrame((_state, delta) => {
    performanceMonitor.update(delta);
  });

  return null;
}

function subscribeVisibility(callback: () => void) {
  document.addEventListener('visibilitychange', callback);
  return () => document.removeEventListener('visibilitychange', callback);
}

function ContextLossGuard({ onLoss }: { onLoss: () => void }) {
  const { gl } = useThree();
  useEffect(() => {
    let active = true;
    const lost = (event: Event) => {
      event.preventDefault();
      if (active) onLoss();
    };
    gl.domElement.addEventListener('webglcontextlost', lost);
    return () => {
      active = false;
      gl.domElement.removeEventListener('webglcontextlost', lost);
    };
  }, [gl, onLoss]);
  return null;
}

export default function Scene() {
  const { use2DFallback, isLoading, qualitySettings, gpuTier } = useGPUDetection();
  const reducedMotion = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);
  const handleContextLoss = useCallback(() => setContextLost(true), []);
  const pageVisible = useSyncExternalStore(
    subscribeVisibility,
    () => !document.hidden,
    () => true,
  );

  if (reducedMotion) {
    return <StaticVisualFallback reason="reduced-motion" />;
  }

  if (contextLost) return <StaticVisualFallback reason="webgl-context-lost" />;

  if (use2DFallback || qualitySettings?.tier === 0) {
    return <StaticVisualFallback reason="gpu-fallback" />;
  }

  if (isLoading || !qualitySettings) {
    return <div className="fixed inset-0 bg-black pointer-events-none" aria-hidden="true" />;
  }

  const maxDpr = qualitySettings.tier >= 3 ? 1.5 : 1;
  const bloomEnabled =
    qualitySettings.enableBloom &&
    qualitySettings.tier >= 2 &&
    gpuTier?.type !== 'SOFTWARE_WEBGL2';
  const enableAutoAdjust = gpuTier?.type === 'LOCAL_PROBE';

  return (
    <WebGLErrorBoundary fallback={<StaticVisualFallback reason="webgl-error" />}>
      <Canvas
        frameloop={pageVisible ? 'always' : 'never'}
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{
          antialias: qualitySettings.tier >= 2,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        dpr={[1, maxDpr]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <PerformanceMonitor autoAdjust={enableAutoAdjust} />
          <ContextLossGuard onLoss={handleContextLoss} />
          <ambientLight intensity={0.22} />
          <ScaleJourneyManager
            key={qualitySettings.tier}
            qualitySettings={qualitySettings}
            enableTransitions={true}
          />
          {bloomEnabled && (
            <WebGLErrorBoundary fallback={null}>
              <EffectComposer multisampling={0} frameBufferType={THREE.HalfFloatType}>
                <Bloom
                  mipmapBlur
                  luminanceThreshold={0.95}
                  luminanceSmoothing={0.04}
                  intensity={0.32}
                  levels={4}
                />
              </EffectComposer>
            </WebGLErrorBoundary>
          )}
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
