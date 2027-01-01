'use client';

import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { QualitySettings } from '@/lib/gpu-detection';
import { getJourneyState, type JourneySections } from '@/lib/journey-state';
import { SceneRuntimeProvider } from './SceneRuntime';
import { QuantumField } from './QuantumField';
import CinematicAtom from './CinematicAtom';
import MolecularNetwork from './MolecularNetwork';
import OrbitalHarmony from './OrbitalHarmony';
import GalacticExpanse from './GalacticExpanse';

interface ScaleJourneyManagerProps {
  qualitySettings: QualitySettings;
  enableTransitions?: boolean;
}

/**
 * Restored 1:1 Quantum -> Atomic -> Molecular -> Solar -> Galactic -> Desert-Tree
 * scale journey manager derived directly from measured 7-chapter DOM positions.
 */
export function ScaleJourneyManager({
  qualitySettings,
  enableTransitions = true,
}: ScaleJourneyManagerProps) {
  const { camera, gl } = useThree();
  const quantumGroupRef = useRef<THREE.Group>(null);
  const atomicGroupRef = useRef<THREE.Group>(null);
  const molecularGroupRef = useRef<THREE.Group>(null);
  const solarGroupRef = useRef<THREE.Group>(null);
  const galacticGroupRef = useRef<THREE.Group>(null);
  const quantumVisible = useRef(true);
  const atomicVisible = useRef(false);
  const molecularVisible = useRef(false);
  const solarVisible = useRef(false);
  const galacticVisible = useRef(false);
  const quantumMorphRef = useRef(0);
  const atomicTransRef = useRef(0);
  const atomicNextRef = useRef(0);
  const molecularTransRef = useRef(0);
  const molecularNextRef = useRef(0);
  const solarTransRef = useRef(0);
  const solarNextRef = useRef(0);
  const galacticTransRef = useRef(0);
  const galacticNextRef = useRef(0);
  const cameraZRef = useRef(5);

  useEffect(() => {
    gl.domElement.dataset.qualityTier = String(qualitySettings.tier);
    gl.domElement.dataset.quantumParticles = String(qualitySettings.particleCount.quantum);
    gl.domElement.dataset.galacticParticles = String(qualitySettings.particleCount.galactic);

    const syncDataset = () => {
      quantumVisible.current = quantumMorphRef.current < 1;
      atomicVisible.current = atomicTransRef.current > 0 && atomicNextRef.current < 1;
      molecularVisible.current = molecularTransRef.current > 0 && molecularNextRef.current < 1;
      solarVisible.current = solarTransRef.current > 0 && solarNextRef.current < 1;
      galacticVisible.current = galacticTransRef.current > 0;

      const active: string[] = [];
      if (quantumVisible.current) active.push('quantum');
      if (atomicVisible.current) active.push('atomic');
      if (molecularVisible.current) active.push('molecular');
      if (solarVisible.current) active.push('solar');
      if (galacticVisible.current) active.push('galactic');

      const nextValue = active.join(',');
      if (gl.domElement.dataset.activeScenes !== nextValue) {
        gl.domElement.dataset.activeScenes = nextValue;
      }
      gl.domElement.dataset.treeMorph = galacticNextRef.current.toFixed(2);
      gl.domElement.dataset.cameraZ = cameraZRef.current.toFixed(1);
    };

    if (!enableTransitions) {
      syncDataset();
      return;
    }

    let sections: JourneySections | null = null;
    const measure = () => {
      const ids: Record<keyof JourneySections, string> = {
        hero: 'hero',
        evolution: 'evolution',
        molecular: 'phase-2',
        solar: 'phase-3',
        galactic: 'phase-4',
        belief: 'belief-section',
      };
      const measured: Partial<JourneySections> = {};
      for (const [key, id] of Object.entries(ids)) {
        const element = document.getElementById(id);
        if (!element) return;
        measured[key as keyof JourneySections] = {
          top: element.getBoundingClientRect().top + window.scrollY,
          height: element.offsetHeight,
        };
      }
      sections = measured as JourneySections;
    };

    const update = () => {
      if (!sections) {
        syncDataset();
        return;
      }
      const state = getJourneyState(window.scrollY, window.innerHeight, sections);
      quantumMorphRef.current = state.quantumExit;
      atomicTransRef.current = state.atomicEntry;
      atomicNextRef.current = state.molecularEntry;
      molecularTransRef.current = state.molecularEntry;
      molecularNextRef.current = state.solarEntry;
      solarTransRef.current = state.solarEntry;
      solarNextRef.current = state.galacticEntry;
      galacticTransRef.current = state.galacticEntry;
      galacticNextRef.current = state.treeMorph;
      cameraZRef.current = state.cameraZ;
      syncDataset();
    };

    measure();
    update();

    const onResize = () => {
      measure();
      update();
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('lenis-ready', onResize);
    const observer = new ResizeObserver(onResize);
    const content = document.getElementById('main-content');
    if (content) observer.observe(content);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('lenis-ready', onResize);
    };
  }, [enableTransitions, gl, qualitySettings]);

  useFrame((_state, delta) => {
    camera.position.z = THREE.MathUtils.damp(camera.position.z, cameraZRef.current, 8, delta);
    quantumVisible.current = quantumMorphRef.current < 1;
    atomicVisible.current = atomicTransRef.current > 0 && atomicNextRef.current < 1;
    molecularVisible.current = molecularTransRef.current > 0 && molecularNextRef.current < 1;
    solarVisible.current = solarTransRef.current > 0 && solarNextRef.current < 1;
    galacticVisible.current = galacticTransRef.current > 0;

    const groups = [
      ['quantum', quantumGroupRef, quantumVisible],
      ['atomic', atomicGroupRef, atomicVisible],
      ['molecular', molecularGroupRef, molecularVisible],
      ['solar', solarGroupRef, solarVisible],
      ['galactic', galacticGroupRef, galacticVisible],
    ] as const;

    for (const [, group, visible] of groups) {
      if (group.current) group.current.visible = visible.current;
    }

    const activeScenes = groups
      .filter(([, , visible]) => visible.current)
      .map(([name]) => name)
      .join(',');
    if (gl.domElement.dataset.activeScenes !== activeScenes) {
      gl.domElement.dataset.activeScenes = activeScenes;
    }
  }, -2);

  return (
    <>
      <group ref={quantumGroupRef} name="quantum">
        <SceneRuntimeProvider visible={quantumVisible} quality={qualitySettings}>
          <QuantumField
            particleCount={qualitySettings.particleCount.quantum}
            transitionProgressRef={quantumMorphRef}
          />
        </SceneRuntimeProvider>
      </group>
      <group ref={atomicGroupRef} name="atomic" visible={false}>
        <SceneRuntimeProvider visible={atomicVisible} quality={qualitySettings}>
          <CinematicAtom
            particleCount={qualitySettings.particleCount.atomic}
            transitionProgressRef={atomicTransRef}
            nextTransitionProgressRef={atomicNextRef}
          />
        </SceneRuntimeProvider>
      </group>
      <group ref={molecularGroupRef} name="molecular" visible={false}>
        <SceneRuntimeProvider visible={molecularVisible} quality={qualitySettings}>
          <MolecularNetwork
            particleCount={qualitySettings.particleCount.molecular}
            transitionProgressRef={molecularTransRef}
            nextTransitionProgressRef={molecularNextRef}
          />
        </SceneRuntimeProvider>
      </group>
      <group ref={solarGroupRef} name="solar" visible={false}>
        <SceneRuntimeProvider visible={solarVisible} quality={qualitySettings}>
          <OrbitalHarmony
            particleCount={qualitySettings.particleCount.solar}
            transitionProgressRef={solarTransRef}
            nextTransitionProgressRef={solarNextRef}
          />
        </SceneRuntimeProvider>
      </group>
      <group ref={galacticGroupRef} name="galactic" visible={false}>
        <SceneRuntimeProvider visible={galacticVisible} quality={qualitySettings}>
          <GalacticExpanse
            particleCount={qualitySettings.particleCount.galactic}
            transitionProgressRef={galacticTransRef}
            nextTransitionProgressRef={galacticNextRef}
          />
        </SceneRuntimeProvider>
      </group>
    </>
  );
}
