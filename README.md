# Innvt — Build Beyond

Official abstract flagship website for **Innvt** (`InnvtFoundation/Innvt`, Apache-2.0), engineered on **Next.js `16.5.3`**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Three.js / React Three Fiber**, and **Lenis** in pure **`#000000` deep space** with **champagne-gold (`#d4af37 → #f4e4c1`)** luminescence.

`Innvt` is **not a typical corporate or SaaS landing page** — it is a living **Quantum Realm → Evolutionary Phases → Universe** WebGL experience (ON by default) where each Phase showcases the canonical Innvt products and systems belonging to that Phase, culminating in a particle-by-particle **Spiral Galaxy → Desert Tree** morph.

Start with [START_HERE.md](START_HERE.md) and develop inside **Antigravity IDE** (organization IDE standard). Content lives modularly under `lib/content/`; unconfirmed external channels remain cleanly parameterized in `lib/content/config.ts`.

## Cosmic Journey & Routes

| Route | Content |
| --- | --- |
| `/` | 7-Chapter Abstract Living WebGL Journey (`QuantumField` → `Evolution` Substrate → `01 Genesis` Atom → `02 Cultivation` Molecular Network → `03 Symbiosis` 9-Planet Solar System → `04 Horizon` Spiral Galaxy → `Our Belief` Desert-Tree Morph) with Phase-embedded product showcases |
| `/genesis` | Phase 01 (Atomic Scale) — Core Substrate (`Ava Core`, `Ava`, `Omega OS`, `Framework`), 10 canonical ecosystem brands (`Tapal`, `Kanakkupilla`, `Aquavelle`, `Rashtreeya`, `Palma`, `Godha` + `Puliyanmakkal Shotokan Karate`, `Folium`, `MinistersOfState`, `Veillumina`, `Brahmand`), and Long-Range R&D shelf |
| `/cultivation` | Phase 02 (Molecular Scale) — Planned societal root systems (`Project Vidya`, `Economy`, `Habitat`, `Care`) bridged by Genesis roots |
| `/symbiosis` | Phase 03 (Solar Scale) — Planetary research (`Innvt Transit`, `Energy`, `Agri`) + `Brahmand` live 1:1 DE440 Solar System bridge |
| `/horizon` | Phase 04 (Galactic Scale) — `Brahmand` Real-Physics Metaverse & Omniverse Engine, `Project Expansion`, and `Project Commune` |
| `/technology` | Core Intelligence & OS Substrate deep dive (**Ava Core**, **Ava**, **Omega OS**, **Framework**) |
| `/products` | Directory of all 10 sovereign brands + `Godha Connect` Flagship Partner #1 (**Puliyanmakkal Shotokan Karate**) |
| `/vision`, `/about`, `/trust`, `/contact` | Master Vision, Founding Disciplines, Security/Apache-2.0 Trust Posture, and Parameterized Channels |
| `/api/health`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Health, Schema.org JSON-LD discovery, and PWA metadata |

## Run locally (Antigravity IDE)

Node.js 22 is the supported development and deployment version.

```sh
npm ci
npm run assets:generate
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production standalone run:

```sh
npm run build
npm run start
```

To run the complete local production stack behind Nginx:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
```

## Verification

```sh
npm run test:e2e:install
npm run test:production
npm audit --audit-level=moderate
```

During intermediate development waves, run targeted Playwright specs (`npx playwright test tests/e2e/visuals.spec.ts`) or `bash scripts/run-cosmic-verification.sh`; run the full unfiltered `npm run test:production` sweep at the pre-release gate.

## Production behavior

- **WebGL ON by Default:** Adaptive Tiers 1–3 launch automatically whenever WebGL2 is present; graceful static SVG fallback activates only when WebGL2 is absent, `prefers-reduced-motion: reduce` is active, context is lost, or the visitor selects `Still visual`.
- **Zero Third-Party CDN Trackers:** Local WebGL2 capability probe replaces runtime external CDN calls (`unpkg.com` eliminated from code and CSP); hardened CSP + HSTS headers emitted directly.
- **Official Vector Emblem:** Crisp sculptural SVG emblem sourced from `docs/assets/innvt-emblem.svg` → `public/icon.svg` and inline React component.

## License & governance

Licensed under the **Apache License, Version 2.0** ([LICENSE](LICENSE)). See [AGENTS.md](AGENTS.md), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), [architecture](docs/architecture.md), [deployment](docs/deployment.md), and [CHECKLIST.md](CHECKLIST.md).
