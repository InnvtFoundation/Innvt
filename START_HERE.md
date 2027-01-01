# Start here

This repository contains the official abstract flagship website for **Innvt** (`InnvtFoundation/Innvt`, Apache-2.0): a full-viewport deep-space (`#000000` + champagne-gold) **Quantum Realm → Phases → Universe** living WebGL experience showcasing Innvt's canonical products inside their respective Phases, paired with 11 accessible routes, Schema.org JSON-LD, and a hardened Next.js `16.5.3` standalone Docker deployment.

Open this repository in **Antigravity IDE** (organization IDE standard). Read [AGENTS.md](AGENTS.md) and [CHECKLIST.md](CHECKLIST.md) before making changes.

## Run the website

Use Node.js 22 and npm:

```sh
npm ci
npm run assets:generate
npm run dev
```

Open [localhost:3000](http://localhost:3000). For the production server, run `npm run build` followed by `npm run start`.

To run the production app and HTTP proxy together without certificates or production secrets:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
```

Open [localhost:8080](http://localhost:8080).

## Verify changes

```sh
npm run test:e2e:install
bash scripts/run-cosmic-verification.sh
npm audit --audit-level=moderate
```

## Find the implementation

| Path | Purpose |
| --- | --- |
| `app/` | Next.js `16.5.3` App Router pages (11 public routes), JSON-LD, metadata, deep-space CSS, health |
| `components/scenes/` | 5 custom Three.js/GLSL scenes (`QuantumField`, `CinematicAtom`, `MolecularNetwork`, `OrbitalHarmony`, `GalacticExpanse` + Desert Tree morph) & `ScaleJourneyManager` |
| `components/canvas/` | WebGL-default `AmbientBackdrop` (`next/dynamic`) & `Scene` (`EffectComposer` + `Bloom`) |
| `components/dom/` | `CosmicJourneyHome`, `Hero`, `PhaseSection` (Phase-embedded product constellations), `CosmicScaleRail`, `PhasePage`, official vector emblem, header/footer |
| `components/shared/` | `SmoothScroll` (Lenis), `useWheelSectionSnap`, `VisualModeProvider`, `GPUDetectionProvider`, `WebGLErrorBoundary` |
| `lib/content/` | Modular source of truth: `config.ts`, `substrate.ts`, `products.ts`, `vision.ts`, `jsonld.ts` |
| `lib/gpu-detection.ts` | 100% local zero-CDN WebGL2 capability probe (WebGL ON by default on Tiers 1–3) |
| `tests/e2e/` | Playwright + axe-core + 6-scale live WebGL pixel verification |
| `deploy/`, `docker-compose*.yml` | Hardened Nginx proxy (zero `unpkg.com` CSP), TLS renewal, local smoke stack |

Read [architecture](docs/architecture.md), [contributing](CONTRIBUTING.md), and [deployment](docs/deployment.md) before changing those areas.
