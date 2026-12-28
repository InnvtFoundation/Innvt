'use client';

import { createContext, useContext, type MutableRefObject, type ReactNode } from 'react';
import { useFrame, type RenderCallback } from '@react-three/fiber';
import type { QualitySettings } from '@/lib/gpu-detection';

interface SceneRuntime {
  visible: MutableRefObject<boolean>;
  quality: QualitySettings;
}

const RuntimeContext = createContext<SceneRuntime | null>(null);

export function SceneRuntimeProvider({
  visible,
  quality,
  children,
}: SceneRuntime & { children: ReactNode }) {
  return <RuntimeContext.Provider value={{ visible, quality }}>{children}</RuntimeContext.Provider>;
}

/** Keep transition refs live while skipping work in completely hidden scenes. */
export function useSceneFrame(callback: RenderCallback, priority = 0) {
  const runtime = useContext(RuntimeContext);
  useFrame((state, delta, frame) => {
    if (runtime?.visible.current === false || document.hidden) return;
    callback(state, delta, frame);
  }, priority);
}

export function useSceneDetail() {
  const runtime = useContext(RuntimeContext);
  const tier = runtime?.quality.tier ?? 1;
  return {
    sphereSegments: tier >= 3 ? 48 : tier >= 2 ? 32 : 20,
    nucleusDetail: tier >= 3 ? 32 : tier >= 2 ? 20 : 10,
    sunDetail: tier >= 3 ? 48 : tier >= 2 ? 28 : 12,
    electronDetail: tier >= 3 ? 16 : tier >= 2 ? 10 : 5,
    orbitSegments: tier >= 3 ? 128 : tier >= 2 ? 96 : 64,
    starCount: tier >= 3 ? 3000 : tier >= 2 ? 2000 : 1000,
  };
}
