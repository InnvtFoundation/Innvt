# Start here

This repository contains the official flagship corporate & umbrella website for **Innvt**: Spatial Glassmorphism (Dark & Light modes), 11 public routes uniting Innvt’s 4 core substrate pillars, 9 sovereign Umbrella brands, 4-horizon Build Beyond vision, Schema.org JSON-LD, and a hardened Docker/Nginx deployment.

Open this repository in **Antigravity IDE** (organization IDE standard). For architecture & design provenance, see:
- [Phase 0 Forensic Audit & Modernization Plan](docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md)
- [Phase 1 Umbrella IA & Design Specification](docs/PHASE1-UMBRELLA-IA-AND-DESIGN-SPEC.md)
- [Sole Canonical Checklist](CHECKLIST.md)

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
npm run test:production
npm audit --audit-level=moderate
```

## Find the implementation

| Path | Purpose |
| --- | --- |
| `app/` | Next.js 16 App Router pages (11 public routes), JSON-LD, metadata, globals CSS, health |
| `lib/content/` | Modular source of truth: `config.ts`, `substrate.ts`, `products.ts`, `vision.ts`, `jsonld.ts` |
| `lib/gpu-detection.ts` | 100% local zero-CDN WebGL2 capability probe |
| `components/dom/` | Accessible Spatial Glassmorphism UI primitives, official vector emblem, header/footer |
| `components/canvas/` | Lazy-loaded `AmbientBackdrop` (`next/dynamic`) & `Scene` |
| `components/shared/` | `ThemeProvider`, `VisualModeProvider`, `GPUDetectionProvider`, `WebGLErrorBoundary` |
| `tests/e2e/` | Playwright + axe-core verification (Dark & Light a11y, zero `unpkg.com`, 11 routes, WebGL) |
| `deploy/`, `docker-compose*.yml` | Hardened Nginx proxy (zero `unpkg.com` CSP), TLS renewal, local smoke stack |

Read [architecture](docs/architecture.md), [contributing](CONTRIBUTING.md), and [deployment](docs/deployment.md) before changing those areas.
