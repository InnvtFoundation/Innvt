'use client';

import { useRef, useMemo, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { useSceneFrame } from '../SceneRuntime';
import { seededRandom } from '@/lib/seeded-random';

// ─── Starfield with varying brightness and occasional shooting stars ────────
export default function Starfield({ opacityRef, count = 3000 }: { opacityRef: MutableRefObject<number>; count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const shootingRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const shootingMatRef = useRef<THREE.ShaderMaterial>(null);

  const starData = useMemo(() => {
    const random = seededRandom(301);
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const brightness = new Float32Array(count);
    const twinkleSpeed = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      const r = 120 + random() * 130;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const sizeRand = random();
      if (sizeRand < 0.7) {
        sizes[i] = 0.4 + random() * 0.6;
        brightness[i] = 0.4 + random() * 0.3;
      } else if (sizeRand < 0.92) {
        sizes[i] = 1.0 + random() * 1.2;
        brightness[i] = 0.6 + random() * 0.3;
      } else {
        sizes[i] = 1.8 + random() * 2.0;
        brightness[i] = 0.85 + random() * 0.15;
      }
      twinkleSpeed[i] = 0.5 + random() * 3.0;
    }
    return { positions, sizes, brightness, twinkleSpeed };
  }, [count]);

  // Shooting stars: 5 pre-allocated trails
  const shootingData = useMemo(() => {
    const random = seededRandom(302);
    const positions = new Float32Array(5 * 3);
    const velocities = new Float32Array(5 * 3);
    const lifetimes = new Float32Array(5);
    const sizes = new Float32Array(5);

    for (let i = 0; i < 5; i++) {
      lifetimes[i] = -random() * 20;
      sizes[i] = 2.0 + random() * 2.0;
    }
    return { positions, velocities, lifetimes, sizes, random };
  }, []);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacity: { value: 1 },
  }), []);

  const shootingUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacity: { value: 1 },
  }), []);

  useSceneFrame((state, delta) => {
    const random = shootingData.random;
    const time = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = time;
      matRef.current.uniforms.uOpacity.value = opacityRef.current;
    }

    if (shootingRef.current && shootingMatRef.current) {
      shootingMatRef.current.uniforms.uTime.value = time;
      shootingMatRef.current.uniforms.uOpacity.value = opacityRef.current;
      const geo = shootingRef.current.geometry;
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const dt = Math.min(delta, 0.1);

      for (let i = 0; i < 5; i++) {
        shootingData.lifetimes[i] += dt;

        if (shootingData.lifetimes[i] > 2.0) {
          const theta = random() * Math.PI * 2;
          const phi = Math.acos(2 * random() - 1);
          const r = 100 + random() * 50;
          pos.setXYZ(i,
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
          );
          const speed = 30 + random() * 40;
          shootingData.velocities[i * 3] = (random() - 0.5) * speed;
          shootingData.velocities[i * 3 + 1] = (random() - 0.5) * speed;
          shootingData.velocities[i * 3 + 2] = (random() - 0.5) * speed;
          shootingData.lifetimes[i] = -5 - random() * 15;
        } else if (shootingData.lifetimes[i] > 0) {
          pos.setXYZ(i,
            pos.getX(i) + shootingData.velocities[i * 3] * dt,
            pos.getY(i) + shootingData.velocities[i * 3 + 1] * dt,
            pos.getZ(i) + shootingData.velocities[i * 3 + 2] * dt
          );
        }
      }
      pos.needsUpdate = true;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[starData.positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[starData.sizes, 1]} />
          <bufferAttribute attach="attributes-aBrightness" args={[starData.brightness, 1]} />
          <bufferAttribute attach="attributes-aTwinkleSpeed" args={[starData.twinkleSpeed, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={matRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={uniforms}
          vertexShader={`
            attribute float aSize;
            attribute float aBrightness;
            attribute float aTwinkleSpeed;
            varying float vBrightness;
            varying float vTwinkleSpeed;
            uniform float uTime;
            void main() {
              vBrightness = aBrightness;
              vTwinkleSpeed = aTwinkleSpeed;
              vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
              gl_PointSize = aSize * (250.0 / -mvPos.z);
              gl_Position = projectionMatrix * mvPos;
            }
          `}
          fragmentShader={`
            uniform float uTime;
            uniform float uOpacity;
            varying float vBrightness;
            varying float vTwinkleSpeed;
            void main() {
              float d = length(gl_PointCoord - 0.5) * 2.0;
              if (d > 1.0) discard;
              float alpha = 1.0 - d * d;

              float twinkle = 0.6 + 0.4 * sin(uTime * vTwinkleSpeed + vBrightness * 100.0);

              vec3 color = mix(vec3(0.75, 0.82, 1.0), vec3(1.0, 0.93, 0.8), vBrightness);

              gl_FragColor = vec4(color * 1.3, alpha * vBrightness * twinkle * uOpacity);
            }
          `}
        />
      </points>

      <points ref={shootingRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[shootingData.positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[shootingData.sizes, 1]} />
          <bufferAttribute attach="attributes-aLifetime" args={[shootingData.lifetimes, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={shootingMatRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={shootingUniforms}
          vertexShader={`
            attribute float aSize;
            attribute float aLifetime;
            varying float vLife;
            void main() {
              vLife = aLifetime;
              vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
              float visible = step(0.0, aLifetime) * step(aLifetime, 2.0);
              gl_PointSize = aSize * visible * (300.0 / -mvPos.z);
              gl_Position = projectionMatrix * mvPos;
            }
          `}
          fragmentShader={`
            uniform float uOpacity;
            varying float vLife;
            void main() {
              float d = length(gl_PointCoord - 0.5) * 2.0;
              if (d > 1.0) discard;

              float fade = smoothstep(0.0, 0.1, vLife) * smoothstep(2.0, 0.5, vLife);
              float alpha = (1.0 - d) * fade;

              vec3 color = vec3(1.0, 0.98, 0.9);
              gl_FragColor = vec4(color, alpha * uOpacity);
            }
          `}
        />
      </points>
    </group>
  );
}

