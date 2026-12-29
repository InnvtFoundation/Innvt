import type { LifecycleStatus } from './config';

export interface SubstratePillar {
  id: 'ava-core' | 'ava' | 'omega-os' | 'framework';
  name: string;
  role: string;
  shortRole: string;
  shortDescription: string;
  longDescription: string;
  accentToken: string;
  accentTextToken: string;
  status: LifecycleStatus;
  capabilities: string[];
}

export interface ArchitectureFlowStep {
  step: string;
  title: string;
  summary: string;
}

export const substrateFlowSteps: ArchitectureFlowStep[] = [
  {
    step: '01',
    title: '1. Ava Core',
    summary: '56+ Offline Models · 5-Zone MemKernel · Metal & ARM64 NEON',
  },
  {
    step: '02',
    title: '2. Ava',
    summary: 'Standalone Rust AI · Firecrawl Rust Port · libava_mobile_ffi',
  },
  {
    step: '03',
    title: '3. Omega OS & Framework',
    summary: 'Jarvis-Grade OS Backbone · Spatial Glass Multi-Device Runtime',
  },
  {
    step: '04',
    title: '4. 9 Umbrella Products',
    summary: 'Sovereign Local + Cloud Apps, Spatial Metaverse Engine & Bevy Rust Game',
  },
];

export const substratePillars: SubstratePillar[] = [
  {
    id: 'ava-core',
    name: 'Ava Core',
    role: 'Pure-Rust Inference Engine',
    shortRole: 'Inference Brain',
    shortDescription:
      '56+ certified offline specialist models + 5-zone MemKernel on pure-Rust Metal & ARM64 NEON.',
    longDescription:
      '56+ certified offline specialist models across 26 categories, Layer-27 composites, and Stage-2+ Indic specialists — paired with a 5-zone MemKernel memory substrate running natively on Metal and ARM64 NEON.',
    accentToken: 'var(--accent-prism-violet)',
    accentTextToken: 'var(--accent-prism-violet-text)',
    status: 'Active Development',
    capabilities: ['56+ Offline Specialists', '5-Zone MemKernel', 'Pure-Rust Metal + NEON'],
  },
  {
    id: 'ava',
    name: 'Ava',
    role: 'Standalone Rust AI + Firecrawl',
    shortRole: 'Standalone Rust AI',
    shortDescription:
      'Local + cloud AI assistant, Firecrawl Rust engine, and compiled FFI library powering Team 1 apps.',
    longDescription:
      'Standalone Rust AI assistant and clean-room Rust Firecrawl engine. Sole producer of the compiled libava_mobile_ffi library delivering unified local offline and cloud AI across every Team 1 product.',
    accentToken: 'var(--brand-ava)',
    accentTextToken: 'var(--brand-ava-text)',
    status: 'Active Development',
    capabilities: ['Standalone Rust AI', 'Firecrawl Rust Port', 'libava_mobile_ffi'],
  },
  {
    id: 'omega-os',
    name: 'Omega OS',
    role: 'Jarvis-Grade General Intelligence OS',
    shortRole: 'General Intelligence OS',
    shortDescription:
      'Offline-first Jarvis-grade OS integrating Ava Core deeply while preserving rescue-plane armor.',
    longDescription:
      'Offline-first autonomous operating system integrating Ava, Ava Core, MemKernel, and air-gap-gated Firecrawl deeply beneath all layers while preserving strict rescue-plane isolation (zero AI crates in omega-sysd, A/B NVMe 0xf416, and 180s rollback armor).',
    accentToken: 'var(--brand-omega)',
    accentTextToken: 'var(--brand-omega-text)',
    status: 'Active Development',
    capabilities: ['Zero-Internet Core', 'Rescue-Plane Isolated', 'A/B Rollback Armor'],
  },
  {
    id: 'framework',
    name: 'Framework',
    role: 'Spatial Glassmorphism Runtime',
    shortRole: 'Spatial Glass Runtime',
    shortDescription:
      'Shared multi-device UI & AI abstractions across desktop, mobile, tablet, foldable, watch & XR.',
    longDescription:
      'Shared multi-device UI and platform runtime (InnvtSpatialShell and AI abstractions) engineered once for Desktop, Mobile, Tablet, Foldables, Wearables, Spatial/XR, and Web with Dark and Light Spatial Glassmorphism ergonomics.',
    accentToken: 'var(--accent-corporate-platinum)',
    accentTextToken: 'var(--accent-corporate-platinum)',
    status: 'Active Development',
    capabilities: ['Write Once Multi-Device', 'Dark + Light Glass', 'AI Abstractions'],
  },
];
