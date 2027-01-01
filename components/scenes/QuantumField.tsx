'use client';

/**
 * Quantum Field — Scale 1 (Opening Quantum Realm)
 *
 * High-luminance GPU curl-noise volumetric quantum particle field.
 * Tuned for unmistakable first-frame radiance and smooth continuous motion on
 * both standard and Retina (DPR=2) displays before the user even scrolls:
 * champagne-gold (#D4AF37 / #F4E4C1) braided with quantum violet-blue currents.
 */

import { useRef, useMemo, useEffect, type MutableRefObject } from 'react';
import { useSceneFrame } from './SceneRuntime';
import * as THREE from 'three';
import { SceneProps } from './types';
import { curlNoise } from '@/lib/shaders/noise.glsl';
import { seededRandom } from '@/lib/seeded-random';

class QuantumParticleMaterial extends THREE.ShaderMaterial {
  constructor() {
    super({
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 2.15 },
        uViewportWidth: { value: typeof window !== 'undefined' ? window.innerWidth : 1440 },
        uPixelRatio: {
          value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1,
        },
        uNoiseScale: { value: 0.17 },
        uNoiseSpeed: { value: 0.24 },
        uNoiseStrength: { value: 1.45 },
        uTransitionProgress: { value: 0 },
      },
      vertexShader: `
        uniform float uTime;
        uniform float uSize;
        uniform float uViewportWidth;
        uniform float uPixelRatio;
        uniform float uNoiseScale;
        uniform float uNoiseSpeed;
        uniform float uNoiseStrength;
        uniform float uTransitionProgress;

        attribute vec3 aInitialPosition;
        attribute float aRandomOffset;
        attribute float aScale;

        varying vec3 vPosition;
        varying float vDistance;
        varying float vRandomOffset;
        varying float vTransitionProgress;

        ${curlNoise}

        void main() {
          vec3 pos = aInitialPosition;

          // Gentle continuous 3D quantum field rotation so the opening scene visibly breathes on load
          float driftAngle = uTime * 0.09 + aRandomOffset * 0.02;
          float c = cos(driftAngle);
          float s = sin(driftAngle);
          pos.xz = mat2(c, -s, s, c) * pos.xz;

          // Harmonic quantum wave breathing
          float radial = length(pos.xy);
          pos.z += sin(radial * 0.42 - uTime * 1.15 + aRandomOffset) * 0.38;

          // GPU curl-noise organic swirling currents
          vec3 noiseInput = pos * uNoiseScale + uTime * uNoiseSpeed + aRandomOffset * 0.35;
          vec3 displacement = curlNoise(noiseInput) * uNoiseStrength;
          pos += displacement;

          vPosition = pos;
          vRandomOffset = aRandomOffset;
          vTransitionProgress = uTransitionProgress;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          vDistance = length(mvPosition.xyz);

          float viewportScale = clamp(uViewportWidth / 1440.0, 0.72, 1.35);
          float rawPointSize = uSize * aScale * viewportScale * uPixelRatio * (38.0 / max(-mvPosition.z, 3.0));
          gl_PointSize = clamp(rawPointSize, 1.35 * uPixelRatio, 8.2 * uPixelRatio);

          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;

        varying vec3 vPosition;
        varying float vDistance;
        varying float vRandomOffset;
        varying float vTransitionProgress;

        void main() {
          vec2 center = gl_PointCoord - 0.5;
          float dist = length(center);
          if (dist > 0.5) discard;

          // Crisp starlight core + silky Gaussian aura (never chunky bokeh blobs)
          float halo = 1.0 - smoothstep(0.0, 0.5, dist);
          float softHalo = pow(halo, 3.4);
          float hotCore = pow(1.0 - smoothstep(0.0, 0.22, dist), 2.1);

          // Champagne-gold primary filaments braided with quantum violet & sapphire-cyan currents
          float wave = clamp(sin(vPosition.x * 0.24 + vPosition.y * 0.20 + uTime * 0.48 + vRandomOffset) * 0.5 + 0.5, 0.0, 1.0);
          vec3 goldDeep = vec3(0.831, 0.686, 0.216);
          vec3 goldChampagne = vec3(0.957, 0.894, 0.757);
          vec3 quantumViolet = vec3(0.545, 0.435, 0.985);
          vec3 quantumCyan = vec3(0.32, 0.72, 1.0);

          vec3 warmTone = mix(goldDeep, goldChampagne, wave);
          vec3 coolTone = mix(quantumViolet, quantumCyan, wave);
          float coolBlend = smoothstep(0.58, 0.92, fract(vRandomOffset * 1.37));
          vec3 baseColor = mix(warmTone, coolTone, coolBlend * 0.68);

          vec3 finalColor = mix(baseColor * 1.25, vec3(1.0, 0.97, 0.90) * 1.45, hotCore * 0.55);

          float pulse = 0.80 + 0.20 * sin(uTime * 2.1 + vRandomOffset * 9.0);
          finalColor *= pulse;

          // Keep a calm, legible sanctuary behind the center Hero typography while letting
          // luminous orbital filaments frame and sweep around the entire viewport
          float centerClarity = mix(0.32, 1.0, smoothstep(1.3, 4.6, length(vPosition.xy)));

          float distanceFade = 1.0 - smoothstep(14.0, 42.0, vDistance);
          float fadeOut = 1.0 - smoothstep(0.0, 0.82, vTransitionProgress);
          float finalAlpha = (softHalo * 0.56 + hotCore * 0.36) * distanceFade * centerClarity * 0.78 * fadeOut;

          gl_FragColor = vec4(finalColor, finalAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
    });
  }
}

interface QuantumFieldProps extends SceneProps {
  transitionProgress?: number;
  transitionProgressRef?: MutableRefObject<number>;
}

export function QuantumField({
  particleCount,
  transitionProgress = 0,
  transitionProgressRef,
}: QuantumFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const random = seededRandom(101);
    const geo = new THREE.BufferGeometry();

    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const randomOffsets = new Float32Array(particleCount);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const bandRoll = random();

      let x: number;
      let y: number;
      let z: number;

      if (bandRoll < 0.36) {
        // Luminous elliptical quantum probability ring framing the Hero typography
        const angle = random() * Math.PI * 2;
        const ringR = 5.6 + (random() - 0.5) * 3.0;
        const tilt = Math.sin(angle * 2.0) * 1.25;
        x = Math.cos(angle) * ringR * 1.15;
        y = Math.sin(angle) * ringR * 0.62 + tilt * 0.4 + (random() - 0.5) * 1.0;
        z = (random() - 0.5) * 4.4 - 4.8;
        scales[i] = 0.85 + random() * 0.75;
      } else {
        // Deep volumetric quantum nebula positioned cleanly in front of camera z=5
        const radius = 3.2 + Math.pow(random(), 0.78) * 15.0;
        const theta = random() * Math.PI * 2;
        const phi = Math.acos(2 * random() - 1);
        x = radius * Math.sin(phi) * Math.cos(theta);
        y = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
        z = Math.min(1.0, radius * Math.cos(phi) - 6.2);
        scales[i] = 0.55 + random() * 0.75;
      }

      positions[i3 + 0] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      initialPositions[i3 + 0] = x;
      initialPositions[i3 + 1] = y;
      initialPositions[i3 + 2] = z;

      randomOffsets[i] = random() * 10.0;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aInitialPosition', new THREE.BufferAttribute(initialPositions, 3));
    geo.setAttribute('aRandomOffset', new THREE.BufferAttribute(randomOffsets, 1));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    return geo;
  }, [particleCount]);

  const material = useMemo(() => new QuantumParticleMaterial(), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !material) return;

    const updateViewport = () => {
      material.uniforms.uViewportWidth.value = window.innerWidth;
      material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    };

    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, [material]);

  useSceneFrame((state) => {
    if (!material) return;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    const tp = transitionProgressRef ? transitionProgressRef.current : transitionProgress;
    material.uniforms.uTransitionProgress.value = tp;
  });

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);
  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}
