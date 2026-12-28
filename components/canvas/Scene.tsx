'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { ScaleJourneyManager } from '@/components/scenes/ScaleJourneyManager';
import { performanceMonitor } from '@/lib/performance-monitor';
import { useGPUDetection } from '@/components/shared/GPUDetectionProvider';
import { WebGLErrorBoundary } from '@/components/shared/WebGLErrorBoundary';
import StaticVisualFallback from '@/components/dom/StaticVisualFallback';
import { useReducedMotion } from '@/components/shared/useReducedMotion';

/**
 * Performance Monitor Component
 * Tracks FPS and adjusts quality automatically
 */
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
    const lost = (event: Event) => { event.preventDefault(); onLoss(); };
    gl.domElement.addEventListener('webglcontextlost', lost);
    return () => gl.domElement.removeEventListener('webglcontextlost', lost);
  }, [gl, onLoss]);
  return null;
}

/**
 * Minimal loading indicator shown while GPU detection runs.
 * Sits in the fixed canvas-container layer so it doesn't shift layout.
 */
function SceneLoading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-0 pointer-events-none">
      <div className="h-6 w-6 rounded-full border-2 border-neutral-700 border-t-neutral-400 animate-spin" />
    </div>
  );
}

export default function Scene() {
  const { use2DFallback, isLoading, qualitySettings, gpuTier } = useGPUDetection();
  const reducedMotion = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);
  const handleContextLoss = useCallback(() => setContextLost(true), []);
  const pageVisible = useSyncExternalStore(subscribeVisibility, () => !document.hidden, () => true);

  if (reducedMotion) {
    return <StaticVisualFallback reason="reduced-motion" />;
  }

  if (contextLost) return <StaticVisualFallback reason="webgl-context-lost" />;

  if (use2DFallback || qualitySettings?.tier === 0) {
    return <StaticVisualFallback reason="gpu-fallback" />;
  }

  // Show subtle spinner while detecting GPU
  if (isLoading || !qualitySettings) {
    return <SceneLoading />;
  }

  const maxDpr = qualitySettings.tier >= 3 ? 1.5 : 1;
  const bloomEnabled = qualitySettings.enableBloom && qualitySettings.tier >= 2;

  return (
    <WebGLErrorBoundary fallback={<StaticVisualFallback reason="webgl-error" />}>
      <Canvas
        key={qualitySettings.tier}
        frameloop={pageVisible ? 'always' : 'never'}
        fallback={<StaticVisualFallback reason="webgl-error" />}
        camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{
          antialias: qualitySettings.tier >= 2,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        dpr={[1, maxDpr]}
        performance={{ min: 0.5 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            'webglcontextlost',
            (event) => {
              event.preventDefault();
              handleContextLoss();
            },
            { once: true },
          );
        }}
      >
        <Suspense fallback={null}>
          {/* Performance monitoring */}
          <PerformanceMonitor autoAdjust={gpuTier?.gpu !== 'qa-webgl'} />
          <ContextLossGuard onLoss={handleContextLoss} />

          {/* Minimal lighting for black background aesthetic */}
          <ambientLight intensity={0.2} />

          {/* Scale Journey Manager - orchestrates the quantum-to-cosmic scenes */}
          <ScaleJourneyManager key={qualitySettings.tier} qualitySettings={qualitySettings} enableTransitions={true} />

          {/* Post-processing: Bloom for sun glow and galaxy cores */}
          {bloomEnabled && (
            <EffectComposer multisampling={0} frameBufferType={THREE.HalfFloatType}>
              <Bloom
                mipmapBlur
                luminanceThreshold={1.0}
                luminanceSmoothing={0.02}
                intensity={0.25}
                levels={4}
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </WebGLErrorBoundary>
  );
}
