'use client';

import { useRef, useMemo, type MutableRefObject } from 'react';
import { useSceneFrame } from './SceneRuntime';
import * as THREE from 'three';
import { SceneProps } from './types';
import { seededRandom } from '@/lib/seeded-random';

interface GalacticExpanseProps extends SceneProps {
  nextTransitionProgress?: number;
  transitionProgressRef?: MutableRefObject<number>;
  nextTransitionProgressRef?: MutableRefObject<number>;
}

export default function GalacticExpanse({
  particleCount,
  transitionProgress = 0,
  transitionProgressRef,
  nextTransitionProgressRef,
  nextTransitionProgress = 0,
}: GalacticExpanseProps) {
  const groupRef = useRef<THREE.Group>(null);
  const galaxyGroupRef = useRef<THREE.Group>(null);

  const diskMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const coreMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const dustMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const starsMaterialRef = useRef<THREE.ShaderMaterial>(null);

  // ─── Spiral Disk Particles ───────────────────────────────────────────────
  const diskData = useMemo(() => {
    const random = seededRandom(201);
    const count = Math.max(particleCount, 1000);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const rnd = new Float32Array(count);

    const arms = 2;
    const galaxyRadius = 35.0;
    const windFactor = 2.5;

    const colorCore = new THREE.Color('#FFF4D6');
    const colorGold = new THREE.Color('#D4A54A');
    const colorRed = new THREE.Color('#CC4422');
    const colorBlue = new THREE.Color('#3355BB');

    for (let i = 0; i < count; i++) {
      const rawR = random();
      const r = Math.pow(rawR, 0.6) * galaxyRadius;

      const armIndex = i % arms;
      const baseAngle = (armIndex / arms) * Math.PI * 2;
      const spinAngle = ((r * windFactor) / galaxyRadius) * Math.PI * 4;

      const isInterArm = random() < 0.6;
      let scatter: number;
      if (isInterArm) {
        scatter = random() * Math.PI * 2;
      } else {
        const armSpread = 0.4 + 1.0 * (r / galaxyRadius);
        scatter = Math.pow(random(), 1.5) * (random() < 0.5 ? 1 : -1) * armSpread;
      }

      const angle = isInterArm ? scatter : baseAngle + spinAngle + scatter;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const diskThickness = 0.2 + 2.0 * Math.exp(-r / 6);
      const y = (random() - 0.5) * diskThickness * Math.pow(random(), 0.5);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const t = r / galaxyRadius;
      let mixedColor: THREE.Color;
      if (t < 0.1) {
        mixedColor = colorCore.clone().lerp(colorGold, t / 0.1);
      } else if (t < 0.3) {
        mixedColor = colorGold.clone().lerp(colorRed, (t - 0.1) / 0.2);
      } else if (t < 0.6) {
        mixedColor = colorRed.clone().lerp(colorBlue, (t - 0.3) / 0.3);
      } else {
        mixedColor = colorBlue.clone().lerp(new THREE.Color('#27408B'), (t - 0.6) / 0.4);
      }
      const dimFactor = isInterArm ? 0.78 : 1.0;
      const colorVar = (0.9 + random() * 0.2) * dimFactor;
      col[i * 3] = mixedColor.r * colorVar;
      col[i * 3 + 1] = mixedColor.g * colorVar;
      col[i * 3 + 2] = mixedColor.b * colorVar;

      const baseSize =
        t < 0.15
          ? 3.0 + random() * 3.0
          : isInterArm
            ? 0.55 + random() * 1.1
            : 0.9 + random() * 2.0;
      siz[i] = baseSize * (1 - t * 0.2);
      rnd[i] = random();
    }

    return { pos, col, siz, rnd, count };
  }, [particleCount]);

  // ─── Luminous Desert Tree Morph Targets (Radiant Emerald + Champagne Gold) ─
  const treeData = useMemo(() => {
    const count = diskData.count;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const rand = seededRandom(999);

    const canopyCenterY = -3.5;
    const canopyRadiusX = 16.5;
    const canopyRadiusY = 12.8;
    const canopyRadiusZ = 14.0;

    const trunkBaseY = -22.5;
    const trunkTopY = -10.5;
    const trunkBaseWidth = 2.3;
    const trunkTopWidth = 1.25;

    const emeraldPalette = [
      new THREE.Color('#22C55E'),
      new THREE.Color('#34D399'),
      new THREE.Color('#4ADE80'),
      new THREE.Color('#6EE7B7'),
      new THREE.Color('#10B981'),
    ];
    const goldCrown = new THREE.Color('#F4E4C1');
    const goldWarm = new THREE.Color('#E0BE58');
    const trunkGoldPalette = [
      new THREE.Color('#D4AF37'),
      new THREE.Color('#E5C158'),
      new THREE.Color('#C89B3C'),
    ];

    const canopyCount = Math.floor(count * 0.68);
    const branchCount = Math.floor(count * 0.14);
    const trunkCount = Math.floor(count * 0.12);
    const groundCount = count - canopyCount - branchCount - trunkCount;

    let idx = 0;

    // 1. Radiant bioluminescent canopy dome with champagne-gold sunlit crown
    for (let p = 0; p < canopyCount && idx < count; p++) {
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(1 - rand() * 1.26);
      const shellR = 0.86 + rand() * 0.18;
      const x = Math.sin(phi) * Math.cos(theta) * canopyRadiusX * shellR;
      const y = Math.cos(phi) * canopyRadiusY * shellR + canopyCenterY;
      const z = Math.sin(phi) * Math.sin(theta) * canopyRadiusZ * shellR;

      pos[idx * 3] = x;
      pos[idx * 3 + 1] = y;
      pos[idx * 3 + 2] = z;

      const heightFrac = Math.min(
        1,
        Math.max(0, (y - (canopyCenterY - canopyRadiusY * 0.3)) / (canopyRadiusY * 1.35)),
      );
      const c = emeraldPalette[Math.floor(rand() * emeraldPalette.length)].clone();
      if (heightFrac > 0.72) {
        c.lerp(goldCrown, 0.45 + rand() * 0.45);
      } else if (heightFrac > 0.42) {
        c.lerp(goldWarm, rand() * 0.35);
      }
      const bright = 0.85 + rand() * 0.35;
      col[idx * 3] = c.r * bright;
      col[idx * 3 + 1] = c.g * bright;
      col[idx * 3 + 2] = c.b * bright;
      idx++;
    }

    // 2. Luminous golden internal branches reaching into the canopy
    const branches = [
      { dirX: -1.0, dirZ: 0.25, len: 11.5, lift: 9.2 },
      { dirX: 1.0, dirZ: -0.2, len: 11.8, lift: 9.0 },
      { dirX: -0.55, dirZ: -0.75, len: 10.2, lift: 10.8 },
      { dirX: 0.6, dirZ: 0.7, len: 10.4, lift: 10.6 },
      { dirX: 0.05, dirZ: 0.05, len: 6.5, lift: 12.0 },
    ];
    for (let p = 0; p < branchCount && idx < count; p++) {
      const b = branches[p % branches.length];
      const t = rand();
      const spread = (1 - t) * 0.55 + 0.12;
      const x = b.dirX * b.len * Math.pow(t, 0.85) + (rand() - 0.5) * spread;
      const y = trunkTopY - 1.2 + b.lift * t + Math.sin(t * Math.PI) * 1.1;
      const z = b.dirZ * b.len * Math.pow(t, 0.85) + (rand() - 0.5) * spread;

      pos[idx * 3] = x;
      pos[idx * 3 + 1] = y;
      pos[idx * 3 + 2] = z;

      const c = trunkGoldPalette[Math.floor(rand() * trunkGoldPalette.length)]
        .clone()
        .lerp(goldCrown, t * 0.65);
      col[idx * 3] = c.r * 1.15;
      col[idx * 3 + 1] = c.g * 1.15;
      col[idx * 3 + 2] = c.b * 1.15;
      idx++;
    }

    // 3. Glowing champagne-gold tapered trunk
    for (let p = 0; p < trunkCount && idx < count; p++) {
      const t = rand();
      const y = trunkBaseY + t * (trunkTopY - trunkBaseY);
      const flare = t < 0.18 ? (0.18 - t) * 7.5 : 0;
      const width = trunkBaseWidth + flare + t * (trunkTopWidth - trunkBaseWidth);
      const curveOffset = Math.sin(t * Math.PI) * 0.45;
      const angle = rand() * Math.PI * 2;
      const r = width * (0.82 + rand() * 0.18);

      pos[idx * 3] = Math.cos(angle) * r + curveOffset;
      pos[idx * 3 + 1] = y;
      pos[idx * 3 + 2] = Math.sin(angle) * r;

      const c = trunkGoldPalette[Math.floor(rand() * trunkGoldPalette.length)].clone();
      const bright = 0.85 + rand() * 0.35;
      col[idx * 3] = c.r * bright;
      col[idx * 3 + 1] = c.g * bright;
      col[idx * 3 + 2] = c.b * bright;
      idx++;
    }

    // 4. Shimmering golden desert horizon dune beneath the roots
    for (let p = 0; p < groundCount && idx < count; p++) {
      const angle = rand() * Math.PI * 2;
      const radius = 2.0 + Math.pow(rand(), 0.65) * 18.0;
      pos[idx * 3] = Math.cos(angle) * radius;
      pos[idx * 3 + 1] = trunkBaseY - 0.3 + Math.sin(radius * 0.35) * 0.45;
      pos[idx * 3 + 2] = Math.sin(angle) * radius * 0.6;

      const fade = 1.0 - radius / 22.0;
      const c = goldWarm.clone().lerp(goldCrown, fade * 0.5);
      col[idx * 3] = c.r * (0.45 + fade * 0.55);
      col[idx * 3 + 1] = c.g * (0.45 + fade * 0.55);
      col[idx * 3 + 2] = c.b * (0.45 + fade * 0.55);
      idx++;
    }

    return { pos, col };
  }, [diskData.count]);

  // ─── Bright Core Particles ──────────────────────────────────────────────
  const coreData = useMemo(() => {
    const random = seededRandom(202);
    const count = Math.min(8000, Math.max(800, Math.floor(particleCount * 0.08)));
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    const coreColor = new THREE.Color('#FFF0C8');
    const warmColor = new THREE.Color('#FFBA50');

    for (let i = 0; i < count; i++) {
      const r = Math.pow(random(), 2.0) * 10.0;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.3;
      pos[i * 3 + 2] = r * Math.cos(phi);

      const t = r / 10.0;
      const c = coreColor.clone().lerp(warmColor, t);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      siz[i] = (1 - t) * 4.0 + random() * 2.0;
    }

    return { pos, col, siz, count };
  }, [particleCount]);

  // ─── Dust Lane Particles ────────────────────────────────────────────────
  const dustData = useMemo(() => {
    const random = seededRandom(203);
    const count = Math.min(4000, Math.max(400, Math.floor(particleCount * 0.04)));
    const pos = new Float32Array(count * 3);
    const siz = new Float32Array(count);

    const galaxyRadius = 45.0;
    const arms = 2;

    for (let i = 0; i < count; i++) {
      const r = Math.pow(random(), 0.6) * galaxyRadius * 0.7;
      const armIndex = i % arms;
      const baseAngle = (armIndex / arms) * Math.PI * 2;
      const spinAngle = ((r * 1.8) / galaxyRadius) * Math.PI * 4;
      const offset = 0.3 + random() * 0.2;
      const angle = baseAngle + spinAngle + offset;

      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = (random() - 0.5) * 0.3;
      pos[i * 3 + 2] = Math.sin(angle) * r;

      siz[i] = 2.0 + random() * 3.0;
    }

    return { pos, siz, count };
  }, [particleCount]);

  // ─── Background Stars ─────────────────────────────────────────────────
  const starsData = useMemo(() => {
    const random = seededRandom(204);
    const count = Math.min(8000, Math.max(800, Math.floor(particleCount * 0.08)));
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    const rnd = new Float32Array(count);

    const starColors = [
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#FFE4C4'),
      new THREE.Color('#FFD2A1'),
      new THREE.Color('#FFB870'),
      new THREE.Color('#FF8866'),
      new THREE.Color('#AACCFF'),
      new THREE.Color('#88AAFF'),
    ];

    for (let i = 0; i < count; i++) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const radius = 40 + random() * 160;

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const colorIndex =
        random() < 0.6
          ? Math.floor(random() * 3)
          : Math.floor(random() * starColors.length);
      const c = starColors[colorIndex];
      const brightness = 0.65 + random() * 0.35;
      col[i * 3] = c.r * brightness;
      col[i * 3 + 1] = c.g * brightness;
      col[i * 3 + 2] = c.b * brightness;

      const roll = random();
      if (roll < 0.1) {
        siz[i] = 1.5 + random() * 2.5;
      } else {
        siz[i] = 0.5 + random() * 1.0;
      }
      rnd[i] = random();
    }

    return { pos, col, siz, rnd, count };
  }, [particleCount]);

  useSceneFrame((state) => {
    if (!groupRef.current) return;
    const tp = transitionProgressRef ? transitionProgressRef.current : transitionProgress;
    const ntp = nextTransitionProgressRef ? nextTransitionProgressRef.current : nextTransitionProgress;
    if (tp === 0 && ntp === 0) return;

    const time = state.clock.elapsedTime;

    const driftPhase = Math.max((tp - 0.5) / 0.5, 0);
    const driftEase = driftPhase * driftPhase * (3 - 2 * driftPhase);
    groupRef.current.position.y = THREE.MathUtils.lerp(8, 22, driftEase);

    const morphProgress = tp;
    const ntpEased = ntp * ntp * (3 - 2 * ntp);

    if (galaxyGroupRef.current) {
      const tiltFade = 1 - ntpEased;
      galaxyGroupRef.current.rotation.x = 0.45 * tiltFade;
      galaxyGroupRef.current.rotation.y = 0.3 * tiltFade;
      galaxyGroupRef.current.rotation.z = 0.1 * tiltFade;
    }

    const galaxyOpacity = tp;

    if (diskMaterialRef.current) {
      diskMaterialRef.current.uniforms.uTime.value = time;
      diskMaterialRef.current.uniforms.uOpacity.value = galaxyOpacity;
      diskMaterialRef.current.uniforms.uMorphProgress.value = morphProgress;
      diskMaterialRef.current.uniforms.uTreeMorph.value = ntp;
    }
    if (coreMaterialRef.current) {
      coreMaterialRef.current.uniforms.uTime.value = time;
      coreMaterialRef.current.uniforms.uOpacity.value = tp * Math.max(1 - ntp * 2.5, 0);
      coreMaterialRef.current.uniforms.uMorphProgress.value = morphProgress;
      coreMaterialRef.current.uniforms.uCoreBoost.value = 1.0;
    }
    if (dustMaterialRef.current) {
      dustMaterialRef.current.uniforms.uTime.value = time;
      dustMaterialRef.current.uniforms.uOpacity.value = tp * Math.max(1 - ntp * 2.0, 0);
      dustMaterialRef.current.uniforms.uMorphProgress.value = morphProgress;
    }
    if (starsMaterialRef.current) {
      starsMaterialRef.current.uniforms.uTime.value = time;
      const starsOpacity = Math.max((tp - 0.5) / 0.5, 0);
      starsMaterialRef.current.uniforms.uOpacity.value = starsOpacity * Math.max(1 - ntp * 0.35, 0.55);
    }
  }, -1);

  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 2;

  return (
    <group ref={groupRef}>
      <group ref={galaxyGroupRef} rotation={[0.45, 0.3, 0.1]}>
        {/* ─── Spiral Disk Stars → Luminous Desert Tree Morph ─── */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[diskData.pos, 3]} />
            <bufferAttribute attach="attributes-color" args={[diskData.col, 3]} />
            <bufferAttribute attach="attributes-aSize" args={[diskData.siz, 1]} />
            <bufferAttribute attach="attributes-aRandom" args={[diskData.rnd, 1]} />
            <bufferAttribute attach="attributes-aTreePos" args={[treeData.pos, 3]} />
            <bufferAttribute attach="attributes-aTreeCol" args={[treeData.col, 3]} />
          </bufferGeometry>
          <shaderMaterial
            ref={diskMaterialRef}
            depthWrite={false}
            transparent
            blending={THREE.AdditiveBlending}
            vertexColors
            uniforms={{
              uTime: { value: 0 },
              uOpacity: { value: 0 },
              uSize: { value: 84.0 * dpr },
              uMorphProgress: { value: 0 },
              uTreeMorph: { value: 0 },
            }}
            vertexShader={`
              uniform float uTime;
              uniform float uSize;
              uniform float uMorphProgress;
              uniform float uTreeMorph;
              attribute float aSize;
              attribute float aRandom;
              attribute vec3 aTreePos;
              attribute vec3 aTreeCol;
              varying vec3 vColor;
              varying float vAlpha;
              varying float vTreeBlend;
              void main() {
                float twinkle = 0.86 + 0.14 * sin(uTime * (1.2 + aRandom * 3.0) + aRandom * 100.0);
                vAlpha = twinkle;

                float radius = length(position.xz);
                float maxRadius = 35.0;
                float normalizedR = clamp(radius / maxRadius, 0.0, 1.0);
                float staggerStart = normalizedR * 0.6;
                float staggerEnd = staggerStart + 0.4;
                float particleMorph = smoothstep(staggerStart, staggerEnd, uMorphProgress);
                vec3 morphedPos = position * particleMorph;

                float rotationFade = 1.0 - uTreeMorph;
                float morphedRadius = length(morphedPos.xz);
                float angularSpeed = 0.4 / (morphedRadius + 0.5) * rotationFade;
                float angle = -uTime * angularSpeed;
                float cosA = cos(angle);
                float sinA = sin(angle);
                vec3 rotatedPos = vec3(
                  morphedPos.x * cosA - morphedPos.z * sinA,
                  morphedPos.y,
                  morphedPos.x * sinA + morphedPos.z * cosA
                );

                // Gentle living breeze sway once morphed into the Desert Tree
                vec3 livingTreePos = aTreePos;
                float canopyWeight = smoothstep(-12.0, 4.0, aTreePos.y);
                livingTreePos.x += sin(uTime * 1.1 + aTreePos.y * 0.25 + aRandom * 6.0) * 0.26 * canopyWeight;

                float treeStagger = smoothstep(aRandom * 0.3, aRandom * 0.3 + 0.5, uTreeMorph);
                vec3 finalPos = mix(rotatedPos, livingTreePos, treeStagger);
                vTreeBlend = treeStagger;

                vColor = mix(color, aTreeCol, treeStagger);

                vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
                float sizeMorph = mix(0.3, 1.0, particleMorph);
                float treeSizeFactor = mix(1.0, 1.18, treeStagger);
                gl_PointSize = max(aSize * uSize * sizeMorph * treeSizeFactor * (1.0 / max(-mvPosition.z, 1.0)), 1.2);
                gl_Position = projectionMatrix * mvPosition;
              }
            `}
            fragmentShader={`
              varying vec3 vColor;
              varying float vAlpha;
              varying float vTreeBlend;
              uniform float uOpacity;
              void main() {
                float dist = length(gl_PointCoord - vec2(0.5));
                if (dist > 0.5) discard;
                float strength = 1.0 - dist * 2.0;
                strength = pow(strength, mix(1.5, 1.35, vTreeBlend));
                float emission = mix(1.85, 2.05, vTreeBlend);
                vec3 finalColor = min(vColor * emission, vec3(2.4));
                float alpha = strength * vAlpha * uOpacity;
                gl_FragColor = vec4(finalColor, alpha);
              }
            `}
          />
        </points>

        {/* ─── Galactic Core / Bulge ─── */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[coreData.pos, 3]} />
            <bufferAttribute attach="attributes-color" args={[coreData.col, 3]} />
            <bufferAttribute attach="attributes-aSize" args={[coreData.siz, 1]} />
          </bufferGeometry>
          <shaderMaterial
            ref={coreMaterialRef}
            depthWrite={false}
            transparent
            blending={THREE.AdditiveBlending}
            vertexColors
            uniforms={{
              uTime: { value: 0 },
              uOpacity: { value: 0 },
              uSize: { value: 80.0 * dpr },
              uMorphProgress: { value: 0 },
              uCoreBoost: { value: 1.0 },
            }}
            vertexShader={`
              uniform float uSize;
              uniform float uTime;
              uniform float uMorphProgress;
              attribute float aSize;
              varying vec3 vColor;
              void main() {
                vColor = color;
                float radius = length(position.xz);
                float maxRadius = 10.0;
                float normalizedR = clamp(radius / maxRadius, 0.0, 1.0);
                float staggerStart = normalizedR * 0.3;
                float staggerEnd = staggerStart + 0.3;
                float particleMorph = smoothstep(staggerStart, staggerEnd, uMorphProgress);
                vec3 morphedPos = position * particleMorph;

                float morphedRadius = length(morphedPos.xz);
                float angularSpeed = 0.35 / (morphedRadius + 0.5);
                float angle = -uTime * angularSpeed;
                float cosA = cos(angle);
                float sinA = sin(angle);
                vec3 rotatedPos = vec3(
                  morphedPos.x * cosA - morphedPos.z * sinA,
                  morphedPos.y,
                  morphedPos.x * sinA + morphedPos.z * cosA
                );

                vec4 mvPosition = modelViewMatrix * vec4(rotatedPos, 1.0);
                float pulse = 1.0 + 0.05 * sin(uTime * 0.5);
                float sizeMorph = mix(0.5, 1.0, particleMorph);
                gl_PointSize = max(aSize * uSize * pulse * sizeMorph * (1.0 / max(-mvPosition.z, 1.0)), 0.5);
                gl_Position = projectionMatrix * mvPosition;
              }
            `}
            fragmentShader={`
              varying vec3 vColor;
              uniform float uOpacity;
              uniform float uCoreBoost;
              void main() {
                float dist = length(gl_PointCoord - vec2(0.5));
                if (dist > 0.5) discard;
                float strength = 1.0 - dist * 2.0;
                strength = pow(strength, 1.4);
                vec3 finalColor = min(vColor * 0.14 * uCoreBoost, vec3(0.65));
                float alpha = strength * uOpacity;
                gl_FragColor = vec4(finalColor, alpha);
              }
            `}
          />
        </points>

        {/* ─── Dust Lanes ─── */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dustData.pos, 3]} />
            <bufferAttribute attach="attributes-aSize" args={[dustData.siz, 1]} />
          </bufferGeometry>
          <shaderMaterial
            ref={dustMaterialRef}
            depthWrite={false}
            transparent
            blending={THREE.NormalBlending}
            uniforms={{
              uTime: { value: 0 },
              uOpacity: { value: 0 },
              uSize: { value: 100.0 * dpr },
              uMorphProgress: { value: 0 },
            }}
            vertexShader={`
              uniform float uSize;
              uniform float uTime;
              uniform float uMorphProgress;
              attribute float aSize;
              void main() {
                float radius = length(position.xz);
                float maxRadius = 31.5;
                float normalizedR = clamp(radius / maxRadius, 0.0, 1.0);
                float staggerStart = normalizedR * 0.6;
                float staggerEnd = staggerStart + 0.4;
                float particleMorph = smoothstep(staggerStart, staggerEnd, uMorphProgress);
                vec3 morphedPos = position * particleMorph;

                float morphedRadius = length(morphedPos.xz);
                float angularSpeed = 0.4 / (morphedRadius + 0.5);
                float angle = -uTime * angularSpeed;
                float cosA = cos(angle);
                float sinA = sin(angle);
                vec3 rotatedPos = vec3(
                  morphedPos.x * cosA - morphedPos.z * sinA,
                  morphedPos.y,
                  morphedPos.x * sinA + morphedPos.z * cosA
                );

                vec4 mvPosition = modelViewMatrix * vec4(rotatedPos, 1.0);
                gl_PointSize = max(aSize * uSize * particleMorph * (1.0 / max(-mvPosition.z, 1.0)), 0.5);
                gl_Position = projectionMatrix * mvPosition;
              }
            `}
            fragmentShader={`
              uniform float uOpacity;
              void main() {
                float dist = length(gl_PointCoord - vec2(0.5));
                if (dist > 0.5) discard;
                float strength = 1.0 - dist * 2.0;
                strength = pow(strength, 3.0);
                float alpha = strength * 0.15 * uOpacity;
                gl_FragColor = vec4(0.0, 0.0, 0.0, alpha);
              }
            `}
          />
        </points>

        {/* ─── Background Stars ─── */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[starsData.pos, 3]} />
            <bufferAttribute attach="attributes-color" args={[starsData.col, 3]} />
            <bufferAttribute attach="attributes-aSize" args={[starsData.siz, 1]} />
            <bufferAttribute attach="attributes-aRandom" args={[starsData.rnd, 1]} />
          </bufferGeometry>
          <shaderMaterial
            ref={starsMaterialRef}
            depthWrite={false}
            transparent
            blending={THREE.AdditiveBlending}
            vertexColors
            uniforms={{
              uTime: { value: 0 },
              uOpacity: { value: 0 },
              uSize: { value: 80.0 * dpr },
            }}
            vertexShader={`
              uniform float uTime;
              uniform float uSize;
              attribute float aSize;
              attribute float aRandom;
              varying vec3 vColor;
              varying float vAlpha;
              void main() {
                vColor = color;
                float twinkle = 0.8 + 0.2 * sin(uTime * (0.3 + aRandom * 0.7) + aRandom * 200.0);
                vAlpha = twinkle;
                vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = max(aSize * uSize * (1.0 / max(-mvPosition.z, 1.0)), 0.5);
                gl_Position = projectionMatrix * mvPosition;
              }
            `}
            fragmentShader={`
              varying vec3 vColor;
              varying float vAlpha;
              uniform float uOpacity;
              void main() {
                float dist = length(gl_PointCoord - vec2(0.5));
                if (dist > 0.5) discard;
                float strength = 1.0 - dist * 2.0;
                float core = pow(strength, 3.0);
                float halo = pow(strength, 1.2) * 0.3;
                float alpha = (core + halo) * vAlpha * uOpacity;
                gl_FragColor = vec4(vColor, alpha);
              }
            `}
          />
        </points>
      </group>
    </group>
  );
}
