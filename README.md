# Innvt — Build Beyond

Official flagship corporate & umbrella website for **Innvt**, engineered on **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4** in **Spatial Glassmorphism (Dark & Light modes)**.

Start with [START_HERE.md](START_HERE.md) and develop inside **Antigravity IDE** (organization IDE standard). Content lives modularly under `lib/content/`; external factual channels, portal links, and source license posture are parameterized transparently in `lib/content/config.ts`.

## Routes

| Route | Content |
| --- | --- |
| `/` | Flagship Umbrella Home (Server Component + lazy-loaded ambient WebGL + Spatial Glassmorphism) |
| `/technology` | Core Intelligence & OS Substrate: **Ava Core**, **Ava**, **Omega OS**, **Framework** |
| `/products` | Nine Sovereign Umbrella Brands (**Tapal**, **Kanakkupilla**, **Aquavelle**, **Brahmand**, **Rashtreeya**, **Palma**, **Godha** + **Godha Connect** partner **Puliyanmakkal Shotokan Karate**, **Folium**, **MinisterOfState**) |
| `/vision` | Four-Horizon **Build Beyond** Master Vision & Desert-Tree Ethos |
| `/genesis` | Phase 01 — Active Substrate, 9 Canonical Brands & Long-Range R&D Shelf |
| `/cultivation` | Phase 02 — Planned Foundational Systems (`Project Vidya`, `Economy`, `Habitat`, `Care`) |
| `/symbiosis` | Phase 03 — Long-Range Infrastructure Research (`Innvt Transit`, `Energy`, `Agri`) |
| `/horizon` | Phase 04 — Ultimate Frontier (`Project Expansion`, `Project Commune`) |
| `/about` | Institution, Five Founding Disciplines & Operating Principles |
| `/trust` | Local-First Privacy, Zero Third-Party CDN Trackers, Security & Open-Source Posture |
| `/contact` | Parameterized Verified Channels (`[PENDING HUMAN INPUT]` until confirmed) |
| `/api/health`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Health, Schema.org JSON-LD discovery, and PWA metadata |

## Run locally (Antigravity IDE)

Node.js 22 is the supported development and deployment version.

```sh
npm ci
npm run assets:generate
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production run:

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

During intermediate development waves, run targeted Playwright specs (`npx playwright test tests/e2e/product.spec.ts`) per organization policy; run the full unfiltered `npm run test:production` sweep at the pre-release gate.

## Production behavior

- **Spatial Glassmorphism (Dark & Light):** Respects `prefers-color-scheme` with zero-FOUC initialization and a non-reloading header toggle.
- **Zero Third-Party CDN Trackers:** Local WebGL2 capability probe replaces runtime external CDN calls (`unpkg.com` removed from code and CSP).
- **Lazy Ambient WebGL:** Homepage renders as a Server Component; Three.js loads dynamically (`next/dynamic`, `ssr: false`) only when reduced motion and Still Mode are inactive and WebGL2 hardware is present.
- **Official Vector Emblem:** Crisp sculptural SVG emblem sourced from `docs/assets/innvt-emblem.svg` → `public/icon.svg` and inline React component.

## Contributions and publication

See [contributing](CONTRIBUTING.md), [security](SECURITY.md), [community standards](CODE_OF_CONDUCT.md), [architecture](docs/architecture.md), [deployment](docs/deployment.md), and [CHECKLIST.md](CHECKLIST.md).

Source license selection remains an explicit owner release gate (`[PENDING HUMAN INPUT]`). No open-source reuse grant is made until a license is added.
