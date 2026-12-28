import { NOISE_GLSL } from '@/lib/shaders/noise.glsl';

// ─── Shared planet vertex shader with oblateness ─────────────────────────────
export const planetVertexShader = (oblateness: number = 0) => `
  ${NOISE_GLSL}
  uniform float uTime;
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorldNormal;
  void main() {
    vPosition = position;
    vec3 pos = position;
    ${oblateness > 0 ? `pos.y *= ${(1 - oblateness).toFixed(4)};` : ''}
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

// ─── Soft edge fade snippet (added to all planet fragment shaders) ──────────
// Fades planet edges to prevent hard border against dark background
const EDGE_FADE_GLSL = `
  // Soft edge fade — prevents hard circle border
  float edgeFade = smoothstep(0.0, 0.15, mu);
`;

// ─── Planet Fragment Shaders ─────────────────────────────────────────────────
// Each planet's unique fragment shader body, extracted verbatim.
export const PLANET_FRAGMENT_SHADERS: Record<string, string> = {
  Mercury: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            vec3 V = normalize(vViewDir);
            float mu = max(dot(N, V), 0.0);
            ${EDGE_FADE_GLSL}

            vec2 w1 = worley3D(vPosition * 8.0);
            vec2 w2 = worley3D(vPosition * 25.0);
            float craters = smoothstep(0.0, 0.3, w1.x) * 0.7 + smoothstep(0.0, 0.2, w2.x) * 0.3;

            float terrain = fbm(vPosition * 4.0, 3) * 0.5 + 0.5;
            vec3 darkGrey = vec3(0.31, 0.30, 0.32);
            vec3 lightGrey = vec3(0.91, 0.91, 0.93);
            vec3 color = mix(darkGrey, lightGrey, terrain * 0.6);
            color *= mix(0.5, 1.0, craters);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.85 + 0.15;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
  Venus: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}

            vec3 st = vPosition * 3.0;
            vec3 q;
            q.x = fbm(st + vec3(0.0, 0.0, uTime * 0.01), 4);
            q.y = fbm(st + vec3(5.2, 1.3, uTime * 0.01), 4);
            q.z = fbm(st + vec3(1.7, 9.2, uTime * 0.01), 4);
            float clouds = fbm(st + q * 2.0, 4) * 0.5 + 0.5;

            vec3 color1 = vec3(0.87, 0.85, 0.83);
            vec3 color2 = vec3(0.97, 0.89, 0.69);
            vec3 color = mix(color1, color2, clouds);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.4 + 0.6;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
  Earth: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            vec3 V = normalize(vViewDir);
            float mu = max(dot(N, V), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);

            float continent = fbm(vPosition * 3.0, 4) * 0.5 + 0.5;
            float landMask = smoothstep(0.45, 0.55, continent);

            vec3 deepOcean = vec3(0.067, 0.125, 0.357);
            vec3 shallowOcean = vec3(0.42, 0.58, 0.84);
            float oceanDepth = fbm(vPosition * 6.0, 2) * 0.5 + 0.5;
            vec3 ocean = mix(deepOcean, shallowOcean, oceanDepth * 0.4);

            vec3 green = vec3(0.29, 0.48, 0.24);
            vec3 brown = vec3(0.55, 0.42, 0.24);
            vec3 desert = vec3(0.82, 0.72, 0.50);
            float biome = fbm(vPosition * 5.0 + 10.0, 3) * 0.5 + 0.5;
            vec3 land = mix(green, brown, biome);
            land = mix(land, desert, smoothstep(0.7, 0.9, biome));

            float polar = smoothstep(0.65, 0.85, abs(pos.y));
            float iceNoise = fbm(vPosition * 8.0, 2) * 0.5 + 0.5;
            polar *= smoothstep(0.3, 0.6, iceNoise);

            vec3 surface = mix(ocean, land, landMask);
            surface = mix(surface, vec3(0.95, 0.97, 1.0), polar);

            float cloudNoise = fbm(vPosition * 4.0 + uTime * 0.02, 4) * 0.5 + 0.5;
            float clouds = smoothstep(0.45, 0.7, cloudNoise);
            surface = mix(surface, vec3(1.0), clouds * 0.35);

            float NdL = max(dot(N, uSunDir), 0.0);
            surface *= NdL * 0.8 + 0.2;

            vec3 R = reflect(-uSunDir, N);
            float spec = pow(max(dot(V, R), 0.0), 32.0) * (1.0 - landMask) * (1.0 - clouds);
            surface += vec3(0.3, 0.4, 0.5) * spec * NdL;

            gl_FragColor = vec4(surface, uOpacity * edgeFade);
          }
        `,
  Mars: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);

            float terrain = fbm(vPosition * 4.0, 4) * 0.5 + 0.5;

            vec3 rust = vec3(0.76, 0.27, 0.055);
            vec3 orange = vec3(0.91, 0.49, 0.067);
            vec3 darkRock = vec3(0.4, 0.22, 0.15);
            vec3 color = mix(darkRock, rust, smoothstep(0.2, 0.5, terrain));
            color = mix(color, orange, smoothstep(0.5, 0.8, terrain));

            float polar = smoothstep(0.75, 0.95, abs(pos.y));
            float iceNoise = fbm(vPosition * 10.0, 2) * 0.5 + 0.5;
            polar *= smoothstep(0.3, 0.5, iceNoise);
            color = mix(color, vec3(0.92, 0.95, 0.98), polar);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.85 + 0.15;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
  Jupiter: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);
            float lat = pos.y;

            float bandBase = sin(lat * 28.0);
            float bandPerturb = fbm(vec3(lat * 10.0, vPosition.x * 3.0, uTime * 0.02), 3) * 0.15;
            float band = smoothstep(-0.1, 0.1, bandBase + bandPerturb);

            vec3 cream = vec3(0.87, 0.86, 0.82);
            vec3 brownBelt = vec3(0.78, 0.55, 0.23);
            vec3 darkBelt = vec3(0.56, 0.38, 0.30);
            vec3 color = mix(brownBelt, cream, band);

            float swirl = fbm(vPosition * 6.0 + vec3(uTime * 0.015, 0.0, 0.0), 3) * 0.5 + 0.5;
            color = mix(color, darkBelt, swirl * 0.15);

            float spotLat = -0.37;
            vec2 spotCenter = vec2(0.5, spotLat);
            vec2 spotPos = vec2(atan(pos.x, pos.z) / 6.2832 + 0.5, lat);
            float spotDist = length((spotPos - spotCenter) * vec2(1.0, 2.5));
            float spotMask = 1.0 - smoothstep(0.06, 0.12, spotDist);
            float spotSwirl = fbm(vec3(spotPos * 30.0, uTime * 0.03), 3) * 0.5 + 0.5;
            vec3 spotColor = mix(vec3(0.71, 0.36, 0.24), vec3(0.85, 0.50, 0.30), spotSwirl);
            color = mix(color, spotColor, spotMask);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.75 + 0.25;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
  Saturn: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);
            float lat = pos.y;

            float bandBase = sin(lat * 16.0);
            float bandPerturb = fbm(vec3(lat * 8.0, vPosition.x * 2.0, uTime * 0.015), 3) * 0.1;
            float band = smoothstep(-0.15, 0.15, bandBase + bandPerturb);

            vec3 gold1 = vec3(0.89, 0.77, 0.54);
            vec3 gold2 = vec3(0.93, 0.86, 0.68);
            vec3 gold3 = vec3(0.77, 0.67, 0.43);
            vec3 color = mix(gold1, gold2, band);

            float turb = fbm(vPosition * 5.0 + uTime * 0.01, 3) * 0.5 + 0.5;
            color = mix(color, gold3, turb * 0.1);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.75 + 0.25;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
  Uranus: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);

            vec3 baseColor = vec3(0.69, 0.86, 0.96);

            float lat = pos.y;
            float band = sin(lat * 14.0) * 0.02;
            float noise = fbm(vPosition * 4.0, 2) * 0.02;
            baseColor += vec3(band + noise);

            float polarBright = smoothstep(0.6, 0.9, pos.y);
            baseColor += vec3(0.08, 0.06, 0.04) * polarBright;

            float NdL = max(dot(N, uSunDir), 0.0);
            baseColor *= NdL * 0.7 + 0.3;

            gl_FragColor = vec4(baseColor, uOpacity * edgeFade);
          }
        `,
  Neptune: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);
            float lat = pos.y;

            vec3 blue1 = vec3(0.24, 0.40, 0.98);
            vec3 blue2 = vec3(0.13, 0.27, 0.67);

            float bandBase = sin(lat * 20.0);
            float band = smoothstep(-0.2, 0.2, bandBase);
            vec3 color = mix(blue2, blue1, band * 0.5 + 0.5);

            float cloudLat = smoothstep(-0.5, -0.2, lat) * smoothstep(0.5, 0.2, lat);
            float cloudNoise = fbm(vec3(vPosition.x * 8.0 + uTime * 0.1, lat * 15.0, vPosition.z * 8.0), 3) * 0.5 + 0.5;
            float clouds = smoothstep(0.6, 0.8, cloudNoise) * cloudLat;
            color = mix(color, vec3(0.9, 0.95, 1.0), clouds * 0.25);

            float spotLat = -0.34;
            vec2 spotCenter = vec2(0.3, spotLat);
            vec2 spotPos = vec2(atan(pos.x, pos.z) / 6.2832 + 0.5, lat);
            float spotDist = length((spotPos - spotCenter) * vec2(1.0, 2.0));
            float spotMask = 1.0 - smoothstep(0.04, 0.09, spotDist);
            vec3 darkSpot = vec3(0.10, 0.13, 0.40);
            color = mix(color, darkSpot, spotMask * 0.7);
            float border = smoothstep(0.09, 0.12, spotDist) * (1.0 - smoothstep(0.12, 0.16, spotDist));
            color = mix(color, vec3(0.6, 0.7, 1.0), border * 0.3);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.75 + 0.25;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
  Pluto: `
          ${NOISE_GLSL}
          uniform float uTime;
          uniform float uOpacity;
          uniform vec3 uSunDir;
          varying vec3 vPosition;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            vec3 N = normalize(vNormal);
            float mu = max(dot(N, normalize(vViewDir)), 0.0);
            ${EDGE_FADE_GLSL}
            vec3 pos = normalize(vPosition);

            vec3 baseBrown = vec3(0.33, 0.26, 0.22);
            vec3 baseTan = vec3(0.55, 0.45, 0.35);
            float terrain = fbm(vPosition * 6.0, 3) * 0.5 + 0.5;
            vec3 color = mix(baseBrown, baseTan, terrain);

            float h1 = 1.0 - length(pos.xz - vec2(0.10, 0.55)) / 0.28;
            float h2 = 1.0 - length(pos.xz - vec2(-0.10, 0.55)) / 0.28;
            float heartMask = max(h1, h2);
            heartMask = smoothstep(0.0, 0.4, heartMask);
            vec3 ice = vec3(1.0, 0.95, 0.83);
            color = mix(color, ice, heartMask * 0.85);

            float eqBand = smoothstep(0.3, 0.1, abs(pos.y));
            float darkNoise = fbm(vPosition * 5.0 + 20.0, 3) * 0.5 + 0.5;
            float cthulhu = eqBand * smoothstep(0.3, 0.6, darkNoise);
            float oppositeSide = smoothstep(0.0, -0.3, pos.z);
            cthulhu *= oppositeSide;
            vec3 darkRegion = vec3(0.15, 0.01, 0.05);
            color = mix(color, darkRegion, cthulhu * 0.5);

            float NdL = max(dot(N, uSunDir), 0.0);
            color *= NdL * 0.6 + 0.3;

            gl_FragColor = vec4(color, uOpacity * edgeFade);
          }
        `,
};

