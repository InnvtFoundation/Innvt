'use client';

import { useRef, useMemo, type MutableRefObject } from 'react';
import { useSceneFrame, useSceneDetail } from './SceneRuntime';
import * as THREE from 'three';
import { SceneProps } from './types';
import { SOLAR_SYSTEM_CONFIG, PlanetConfig } from '@/lib/scene-constants';
import { NOISE_GLSL } from '@/lib/shaders/noise.glsl';
import Starfield from './orbital/Starfield';
import { planetVertexShader, PLANET_FRAGMENT_SHADERS } from './orbital/planet-shaders';

interface OrbitalHarmonyProps extends SceneProps {
  nextTransitionProgress?: number;
  transitionProgressRef?: MutableRefObject<number>;
  nextTransitionProgressRef?: MutableRefObject<number>;
}

// ─── Moon Configuration ─────────────────────────────────────────────────────
interface MoonConfig {
  name: string;
  radius: number;
  distance: number;
  speed: number;
  color: string;
  tilt: number;
}

const MOON_CONFIG: Record<string, MoonConfig[]> = {
  Earth: [
    { name: 'Moon', radius: 0.18, distance: 1.8, speed: 1.2, color: '#C8C8C8', tilt: 0.09 },
  ],
  Mars: [
    { name: 'Phobos', radius: 0.06, distance: 1.0, speed: 3.0, color: '#8B7D6B', tilt: 0.02 },
    { name: 'Deimos', radius: 0.04, distance: 1.5, speed: 1.8, color: '#9B8B7B', tilt: 0.03 },
  ],
  Jupiter: [
    { name: 'Io', radius: 0.15, distance: 3.8, speed: 2.0, color: '#E8C54A', tilt: 0.05 },
    { name: 'Europa', radius: 0.13, distance: 4.6, speed: 1.5, color: '#C8BFA0', tilt: 0.08 },
    { name: 'Ganymede', radius: 0.2, distance: 5.6, speed: 1.0, color: '#A09080', tilt: 0.03 },
    { name: 'Callisto', radius: 0.18, distance: 6.8, speed: 0.7, color: '#6B6050', tilt: 0.06 },
  ],
  Saturn: [
    { name: 'Titan', radius: 0.2, distance: 5.5, speed: 0.8, color: '#D4A852', tilt: 0.05 },
    { name: 'Rhea', radius: 0.08, distance: 4.2, speed: 1.3, color: '#C0C0C0', tilt: 0.03 },
  ],
  Uranus: [
    { name: 'Titania', radius: 0.1, distance: 3.2, speed: 1.0, color: '#B8B0A0', tilt: 0.04 },
    { name: 'Oberon', radius: 0.09, distance: 3.8, speed: 0.8, color: '#A09890', tilt: 0.06 },
  ],
  Neptune: [
    { name: 'Triton', radius: 0.12, distance: 3.0, speed: -1.2, color: '#B0C8D0', tilt: 0.25 },
  ],
  Pluto: [
    { name: 'Charon', radius: 0.12, distance: 0.8, speed: 0.5, color: '#9B8B7B', tilt: 0.0 },
  ],
};

// ─── Animated Sun Corona (billboard plane with shader-based wisps) ───────────
function SunCorona({ opacityRef }: { opacityRef: MutableRefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacity: { value: 1 },
  }), []);

  useSceneFrame((state) => {
    if (meshRef.current) {
      meshRef.current.quaternion.copy(state.camera.quaternion);
    }
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uOpacity.value = opacityRef.current;
    }
  });

  return (
    <mesh ref={meshRef} renderOrder={2}>
      <planeGeometry args={[28, 28]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          varying vec2 vUv;

          void main() {
            vec2 center = vUv - 0.5;
            float dist = length(center) * 2.0;
            float sunEdge = 0.614;

            float glow = 0.12 * exp(-dist * 1.2)
                       + 0.08 * exp(-dist * 0.5)
                       + 0.04 * exp(-dist * 0.2);

            float d = max(dist - sunEdge, 0.0);
            vec3 noiseCoord = vec3(center * 4.0, uTime * 0.06);
            float wisps = pow(fbm(noiseCoord, 3) * 0.5 + 0.5, 2.0);
            glow += 0.03 * wisps * exp(-dist * 0.6);

            float angle = atan(center.y, center.x);
            float streaks = sin(angle * 12.0 + uTime * 0.15) * 0.5 + 0.5;
            streaks *= sin(angle * 7.0 - uTime * 0.1) * 0.5 + 0.5;
            glow += 0.015 * pow(streaks, 3.0) * exp(-dist * 0.4);

            vec3 color = mix(vec3(1.0, 0.6, 0.15), vec3(0.4, 0.1, 0.005), smoothstep(sunEdge * 0.5, sunEdge * 2.0, dist));

            float alpha = glow * uOpacity;
            alpha *= smoothstep(1.0, 0.35, dist);

            gl_FragColor = vec4(color, alpha);
          }
        `}
      />
    </mesh>
  );
}

// ─── Sun Component (Realistic: Worley granulation, limb darkening, sunspots) ─
function Sun({ opacityRef }: { opacityRef: MutableRefObject<number> }) {
  const { sunDetail } = useSceneDetail();
  const sunRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pointLightRef = useRef<THREE.PointLight>(null);

  const sunUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacity: { value: 1 },
    uIntensity: { value: 1.0 },
  }), []);

  useSceneFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uOpacity.value = opacityRef.current;
    }
    if (sunRef.current) {
      sunRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
    if (pointLightRef.current) {
      pointLightRef.current.intensity = opacityRef.current * 8.0;
    }
  });

  return (
    <group>
      <SunCorona opacityRef={opacityRef} />

      <mesh ref={sunRef}>
        <icosahedronGeometry args={[4.3, sunDetail]} />
        <shaderMaterial
          ref={materialRef}
          transparent
          depthWrite={false}
          toneMapped={false}
          uniforms={sunUniforms}
          vertexShader={`
            ${NOISE_GLSL}
            uniform float uTime;
            varying vec3 vPosition;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              vPosition = position;
              vNormal = normalize(normalMatrix * normal);
              vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
              vViewDir = normalize(-mvPos.xyz);
              float disp1 = fbm(position * 1.5 + uTime * 0.06, 3) * 0.08;
              float disp2 = fbm(position * 3.0 - uTime * 0.04, 2) * 0.03;
              float displacement = disp1 + disp2;
              vec3 newPosition = position + normal * displacement;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
            }
          `}
          fragmentShader={`
            ${NOISE_GLSL}
            uniform float uTime;
            uniform float uOpacity;
            uniform float uIntensity;
            varying vec3 vPosition;
            varying vec3 vNormal;
            varying vec3 vViewDir;

            void main() {
              float mu = max(dot(normalize(vNormal), normalize(vViewDir)), 0.0);
              vec2 w = worley3D(vPosition * 5.0 + uTime * 0.015);
              float granulation = smoothstep(0.0, 0.4, w.y - w.x);
              vec3 st = vPosition * 2.0;
              vec3 q;
              q.x = fbm(st + vec3(0.0, 0.0, uTime * 0.04), 3);
              q.y = fbm(st + vec3(5.2, 1.3, uTime * 0.04), 3);
              q.z = fbm(st + vec3(1.7, 9.2, uTime * 0.04), 3);
              float turbulence = fbm(st + q * 1.5, 3) * 0.5 + 0.5;
              float surface = mix(granulation, turbulence, 0.4);
              surface = mix(0.15, 1.0, smoothstep(0.1, 0.9, surface));
              float spotNoise = fbm(vPosition * 0.8 + uTime * 0.008, 3) * 0.5 + 0.5;
              float spotDarkening = smoothstep(0.15, 0.25, spotNoise);
              surface *= mix(0.15, 1.0, spotDarkening);
              vec3 centerColor = vec3(6.0, 3.0, 1.0);
              vec3 edgeColor = vec3(1.5, 0.5, 0.08);
              vec3 color = mix(edgeColor, centerColor, pow(mu, 0.35));
              color *= surface;
              color *= pow(mu, 0.15);
              gl_FragColor = vec4(color, uOpacity);
            }
          `}
        />
      </mesh>

      <pointLight
        ref={pointLightRef}
        color="#FFF0DD"
        intensity={0}
        distance={150}
        decay={2}
      />
    </group>
  );
}

// ─── Planet Atmosphere (parameterized) ───────────────────────────────────────
function Atmosphere({
  radius,
  color,
  opacityRef,
  thickness = 1.12,
  power = 3.0,
  density = 0.6,
}: {
  radius: number;
  color: string;
  opacityRef: MutableRefObject<number>;
  thickness?: number;
  power?: number;
  density?: number;
}) {
  const { sphereSegments } = useSceneDetail();
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useSceneFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uOpacity.value = opacityRef.current;
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[radius * thickness, sphereSegments, sphereSegments]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uColor: { value: new THREE.Color(color) },
          uOpacity: { value: 0 },
          uPower: { value: power },
          uDensity: { value: density },
        }}
        vertexShader={`
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `}
        fragmentShader={`
          uniform vec3 uColor;
          uniform float uOpacity;
          uniform float uPower;
          uniform float uDensity;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            float fresnel = pow(1.0 - dot(vNormal, vViewDir), uPower);
            gl_FragColor = vec4(uColor, fresnel * uOpacity * uDensity);
          }
        `}
      />
    </mesh>
  );
}

// ─── Ring Component (reusable for Saturn, Uranus) ───────────────────────────
function PlanetRing({
  innerRadius,
  outerRadius,
  opacityRef,
  color = '#B0A080',
  tilt = -1.2,
  ringOpacity = 0.6,
}: {
  innerRadius: number;
  outerRadius: number;
  opacityRef: MutableRefObject<number>;
  color?: string;
  tilt?: number;
  ringOpacity?: number;
}) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({
    uOpacity: { value: 0 },
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(color) },
    uRingOpacity: { value: ringOpacity },
  }), [color, ringOpacity]);

  useSceneFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uOpacity.value = opacityRef.current;
    }
    // Slow ring rotation around its own axis
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[tilt, 0, 0]}>
      <ringGeometry args={[innerRadius, outerRadius, 64]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uOpacity;
          uniform float uTime;
          uniform vec3 uColor;
          uniform float uRingOpacity;
          varying vec2 vUv;
          void main() {
            float t = vUv.y;
            vec3 color = uColor * mix(0.8, 1.2, t);
            float band = smoothstep(0.0, 0.02, abs(sin(t * 40.0)))
                       * smoothstep(0.0, 0.03, abs(sin(t * 25.0 + 1.5)));
            float cassini = smoothstep(0.56, 0.58, t) * (1.0 - smoothstep(0.62, 0.64, t));
            float alpha = band * (1.0 - cassini * 0.8);
            alpha *= smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.9, t);
            alpha *= 0.95 + 0.05 * sin(t * 80.0 + uTime * 0.5);
            gl_FragColor = vec4(color, alpha * uOpacity * uRingOpacity);
          }
        `}
      />
    </mesh>
  );
}

// ─── Moon Component ─────────────────────────────────────────────────────────
function PlanetMoon({ moon, opacityRef }: { moon: MoonConfig; opacityRef: MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useSceneFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    const angle = time * moon.speed;
    groupRef.current.position.x = Math.cos(angle) * moon.distance;
    groupRef.current.position.z = Math.sin(angle) * moon.distance;
    groupRef.current.position.y = Math.sin(angle * 0.7) * moon.tilt;
    if (matRef.current) {
      matRef.current.opacity = opacityRef.current;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[moon.radius, 16, 16]} />
        <meshStandardMaterial
          ref={matRef}
          color={moon.color}
          roughness={0.8}
          metalness={0.1}
          emissive={moon.color}
          emissiveIntensity={0.03}
          transparent
          depthWrite
          opacity={0}
        />
      </mesh>
    </group>
  );
}

// ─── Shared Shader Planet Component ─────────────────────────────────────────
// Replaces 9 individual planet components with a single reusable one.
function ShaderPlanet({
  config,
  opacityRef,
  fragmentShader,
}: {
  config: PlanetConfig;
  opacityRef: MutableRefObject<number>;
  fragmentShader: string;
}) {
  const { sphereSegments } = useSceneDetail();
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacity: { value: 1 },
    uSunDir: { value: new THREE.Vector3(1, 0.3, 0.5).normalize() },
  }), []);

  useSceneFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      matRef.current.uniforms.uOpacity.value = opacityRef.current;
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[config.radius, sphereSegments, sphereSegments]} />
      <shaderMaterial
        ref={matRef}
        transparent
        depthWrite
        uniforms={uniforms}
        vertexShader={planetVertexShader(config.oblateness || 0)}
        fragmentShader={fragmentShader}
      />
    </mesh>
  );
}

// ─── Planet Dispatcher ──────────────────────────────────────────────────────
function PlanetBody({ config, opacityRef }: { config: PlanetConfig; opacityRef: MutableRefObject<number> }) {
  const fragmentShader = PLANET_FRAGMENT_SHADERS[config.name];
  if (fragmentShader) {
    return <ShaderPlanet config={config} opacityRef={opacityRef} fragmentShader={fragmentShader} />;
  }
  return <PlanetBodyDefault config={config} opacityRef={opacityRef} />;
}

function PlanetBodyDefault({ config, opacityRef }: { config: PlanetConfig; opacityRef: MutableRefObject<number> }) {
  const { sphereSegments } = useSceneDetail();
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useSceneFrame(() => {
    if (matRef.current) {
      matRef.current.opacity = opacityRef.current;
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[config.radius, sphereSegments, sphereSegments]} />
      <meshStandardMaterial ref={matRef} color={config.color} transparent depthWrite opacity={0} />
    </mesh>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export default function OrbitalHarmony({
  transitionProgress = 0,
  nextTransitionProgress = 0,
  transitionProgressRef,
  nextTransitionProgressRef,
}: OrbitalHarmonyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const sunGroupRef = useRef<THREE.Group>(null);
  const planetsRef = useRef<THREE.Group>(null);
  const opacityRef = useRef(0);

  const planets = SOLAR_SYSTEM_CONFIG;
  const { starCount } = useSceneDetail();

  useSceneFrame((state) => {
    if (!groupRef.current) return;

    const tp = transitionProgressRef ? transitionProgressRef.current : transitionProgress;
    const ntp = nextTransitionProgressRef ? nextTransitionProgressRef.current : nextTransitionProgress;

    // Fade out quickly on exit so galaxy morph is visible (matches atom/molecule pattern)
    opacityRef.current = tp * Math.max(1 - ntp * 2.5, 0);

    if (tp === 0 && ntp === 0) return;

    const time = state.clock.elapsedTime;

    if (sunGroupRef.current) {
      const scale = 1 + Math.sin(time * 1.5) * 0.02;
      sunGroupRef.current.scale.setScalar(scale);
    }

    if (planetsRef.current) {
      planetsRef.current.children.forEach((child, index) => {
        const planet = planets[index];
        if (!planet) return;
        const angle = time * planet.speed * 0.3 + index * 1.2;
        const ecc = planet.eccentricity;
        const r = planet.distance * (1 - ecc * ecc) / (1 + ecc * Math.cos(angle));
        child.position.x = Math.cos(angle) * r;
        child.position.z = Math.sin(angle) * r;
        // Spin the planet mesh (first child of the group)
        const planetMesh = child.children[0];
        if (planetMesh) {
          const rotSpeed = planet.rotationSpeed ?? 0.5;
          planetMesh.rotation.y = time * rotSpeed;
        }
      }, -1);
    }

    // Animate position from molecule's y=3.5 to solar's y=8 during entry
    const posProgress = Math.min(tp * 2, 1);
    const easedPos = posProgress * posProgress * (3 - 2 * posProgress);
    groupRef.current.position.y = THREE.MathUtils.lerp(3.5, 8, easedPos);

    // No shrink on exit — stay in place so galaxy can morph from solar system
    const entryScale = THREE.MathUtils.lerp(0.1, 1, tp);
    groupRef.current.scale.setScalar(entryScale);
  });

  return (
    <group ref={groupRef} position={[0, 3.5, 0]} rotation={[0.524, 0.1, 0.02]} scale={0.75}>
      {/* Background starfield */}
      <Starfield opacityRef={opacityRef} count={starCount} />

      {/* Sun with fiery shader + corona + point light */}
      <group ref={sunGroupRef}>
        <Sun opacityRef={opacityRef} />
      </group>

      {/* Planets with procedural shaders */}
      <group ref={planetsRef}>
        {planets.map((planet, i) => (
          <group
            key={i}
            position={[planet.distance, 0, 0]}
            rotation={[0, 0, planet.axialTilt ?? 0]}
          >
            <PlanetBody config={planet} opacityRef={opacityRef} />
            {planet.hasAtmosphere && planet.atmosphereColor && (
              <Atmosphere
                radius={planet.radius}
                color={planet.atmosphereColor}
                opacityRef={opacityRef}
                thickness={planet.atmosphereThickness}
                power={planet.atmospherePower}
                density={planet.atmosphereDensity}
              />
            )}
            {planet.hasRing && (
              <PlanetRing
                innerRadius={planet.radius * (planet.name === 'Uranus' ? 1.6 : 1.4)}
                outerRadius={planet.radius * (planet.name === 'Uranus' ? 2.0 : 2.4)}
                opacityRef={opacityRef}
                color={planet.ringColor ?? '#B0A080'}
                ringOpacity={planet.name === 'Uranus' ? 0.3 : 0.6}
              />
            )}
            {/* Moons */}
            {MOON_CONFIG[planet.name]?.map((moon, j) => (
              <PlanetMoon key={j} moon={moon} opacityRef={opacityRef} />
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}
