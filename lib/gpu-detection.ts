/**
 * Local Zero-CDN WebGL2 Capability Detection & Adaptive Quality Presets
 *
 * Replaces third-party unpkg.com detect-gpu benchmark fetches with a 100% local,
 * privacy-preserving WebGL2 hardware probe.
 *
 * Policy (2027-01-01): The living Quantum -> Phases -> Universe WebGL journey
 * runs ON BY DEFAULT whenever WebGL2 is supported (adaptive Tiers 1–3).
 * Tier 0 (static fallback) is used ONLY when WebGL2 is genuinely absent,
 * reduced motion is requested, WebGL context is lost, or the visitor opts
 * into Still visual mode.
 */

export type QualityTier = 0 | 1 | 2 | 3;

export interface LocalGPUTierResult {
  tier: QualityTier;
  type: 'LOCAL_PROBE' | 'SOFTWARE_WEBGL2' | 'FALLBACK' | 'WEBGL_UNSUPPORTED';
  gpu?: string;
  fps?: number;
}

export interface QualitySettings {
  tier: QualityTier;
  particleCount: {
    quantum: number;
    atomic: number;
    molecular: number;
    solar: number;
    galactic: number;
    cosmic: number;
  };
  atomCount: number;
  postProcessing: boolean;
  shadowQuality: 'none' | 'low' | 'medium' | 'high';
  particleSize: 'small' | 'medium' | 'large';
  useWebGL: boolean;
  use2DFallback: boolean;
  maxFPS: number;
  enableBloom: boolean;
  enableGlow: boolean;
  shaderComplexity: 'low' | 'medium' | 'high';
}

export const QUALITY_PRESETS: Record<QualityTier, QualitySettings> = {
  0: {
    tier: 0,
    particleCount: {
      quantum: 0,
      atomic: 0,
      molecular: 0,
      solar: 0,
      galactic: 0,
      cosmic: 0,
    },
    atomCount: 0,
    postProcessing: false,
    shadowQuality: 'none',
    particleSize: 'small',
    useWebGL: false,
    use2DFallback: true,
    maxFPS: 30,
    enableBloom: false,
    enableGlow: false,
    shaderComplexity: 'low',
  },
  1: {
    tier: 1,
    particleCount: {
      quantum: 12000,
      atomic: 10,
      molecular: 100,
      solar: 10,
      galactic: 10000,
      cosmic: 5000,
    },
    atomCount: 75,
    postProcessing: false,
    shadowQuality: 'none',
    particleSize: 'small',
    useWebGL: true,
    use2DFallback: false,
    maxFPS: 30,
    enableBloom: false,
    enableGlow: true,
    shaderComplexity: 'low',
  },
  2: {
    tier: 2,
    particleCount: {
      quantum: 32000,
      atomic: 10,
      molecular: 200,
      solar: 15,
      galactic: 40000,
      cosmic: 24000,
    },
    atomCount: 220,
    postProcessing: false,
    shadowQuality: 'low',
    particleSize: 'medium',
    useWebGL: true,
    use2DFallback: false,
    maxFPS: 60,
    enableBloom: true,
    enableGlow: true,
    shaderComplexity: 'medium',
  },
  3: {
    tier: 3,
    particleCount: {
      quantum: 45000,
      atomic: 10,
      molecular: 400,
      solar: 20,
      galactic: 80000,
      cosmic: 40000,
    },
    atomCount: 600,
    postProcessing: true,
    shadowQuality: 'high',
    particleSize: 'large',
    useWebGL: true,
    use2DFallback: false,
    maxFPS: 60,
    enableBloom: true,
    enableGlow: true,
    shaderComplexity: 'high',
  },
};

export function getQualityPreset(tier: QualityTier): QualitySettings {
  return QUALITY_PRESETS[tier];
}

let cachedGPUTier: LocalGPUTierResult | null = null;
let cachedQualitySettings: QualitySettings | null = null;
let webGL2Supported: boolean | null = null;

function createWebGL2Context(): WebGL2RenderingContext | null {
  try {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { antialias: false });
    webGL2Supported = Boolean(context);
    return context;
  } catch {
    webGL2Supported = false;
    return null;
  }
}

function releaseContext(context: WebGL2RenderingContext) {
  context.getExtension('WEBGL_lose_context')?.loseContext();
}

function classifyLocalGPU(context: WebGL2RenderingContext): LocalGPUTierResult {
  const debugInfo = context.getExtension('WEBGL_debug_renderer_info');
  const renderer = debugInfo
    ? String(context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
    : String(context.getParameter(context.RENDERER) || '');
  const lower = renderer.toLowerCase();

  // Keep the living WebGL journey ON BY DEFAULT on software WebGL2 renderers
  // using the lightweight Tier 1 preset (12k quantum / 10k galactic, bloom off).
  if (/swiftshader|llvmpipe|software|microsoft basic render/.test(lower)) {
    return { tier: 1, type: 'SOFTWARE_WEBGL2', gpu: renderer || 'software-webgl2', fps: 30 };
  }

  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const maxTextureSize = Number(context.getParameter(context.MAX_TEXTURE_SIZE) || 4096);
  const isDiscreteOrAppleSilicon =
    /apple m|apple gpu|rtx|radeon rx|radeon pro|geforce|arc|adreno 7|mali-g7/.test(lower);

  if (isDiscreteOrAppleSilicon && cores >= 8 && maxTextureSize >= 8192) {
    return { tier: 3, type: 'LOCAL_PROBE', gpu: renderer, fps: 60 };
  }
  if (cores >= 4 && maxTextureSize >= 4096) {
    return { tier: 2, type: 'LOCAL_PROBE', gpu: renderer || 'webgl2', fps: 60 };
  }
  return { tier: 1, type: 'LOCAL_PROBE', gpu: renderer || 'webgl2-low', fps: 30 };
}

export async function detectGPUTier(): Promise<{
  gpuTier: LocalGPUTierResult;
  qualitySettings: QualitySettings;
}> {
  if (cachedGPUTier && cachedQualitySettings) {
    return { gpuTier: cachedGPUTier, qualitySettings: cachedQualitySettings };
  }

  const context = createWebGL2Context();
  let gpuTier: LocalGPUTierResult;
  if (!context) {
    gpuTier = { tier: 0, type: 'WEBGL_UNSUPPORTED' };
  } else {
    try {
      gpuTier = classifyLocalGPU(context);
    } finally {
      releaseContext(context);
    }
  }

  cachedGPUTier = gpuTier;
  cachedQualitySettings = QUALITY_PRESETS[gpuTier.tier];
  return { gpuTier, qualitySettings: cachedQualitySettings };
}

export function getQualitySettings(): QualitySettings {
  return cachedQualitySettings ?? QUALITY_PRESETS[1];
}

export function setQualityTier(tier: QualityTier): void {
  cachedQualitySettings = QUALITY_PRESETS[tier];
}

export function isWebGLSupported(): boolean {
  if (webGL2Supported !== null) return webGL2Supported;
  const context = createWebGL2Context();
  if (context) releaseContext(context);
  return webGL2Supported === true;
}

export function shouldUse2DFallback(): boolean {
  const settings = getQualitySettings();
  return settings.use2DFallback || !isWebGLSupported();
}
