# Innvt Website — Phase 3 Pre-Release Verification Report

- **Date:** `2026-12-29`
- **Branch / Commit Tested:** `phase2/umbrella-evolution` @ `9d66077`
- **Workspace:** `/Users/jp/Organization/Innvt/Repositories/Home`
- **Official Figma Reference:** [`Innvt` (`g53FDVYQKmLkNDqQlEowaY`)](https://www.figma.com/design/g53FDVYQKmLkNDqQlEowaY) (`7/7` Phase 1 complete, `206` verified interactive prototype reactions, `0` broken)
- **Standard IDE:** Antigravity IDE

---

## 1. Verified Passing Phase 3 Gates

### 1.0 Full Unfiltered Pre-Release Verification & Dependency Audit (`IW-P3-01` — PASS `[x]`)
Executed via `scripts/run-phase3-audit-fix.sh` (`artifacts/phase3-prerelease/npm-audit.txt`):
- Resolved all `15` advisories (`2 critical`, `2 high`, `11 moderate`) by upgrading `next` to `16.5.3` (plus `cross-spawn`, `source-map-js`, `zod`, `fast-uri`, `semver`, `terser`) and adding surgical scoped overrides in `package.json` (`@sentry/bundler-plugins` → `glob >=14.0.6`, `glob` → `minimatch >=11.0.8`, preserving `eslint`'s root `minimatch@3.1.5`).
- **`npm audit --audit-level=moderate`:** **`found 0 vulnerabilities`** (`rc=0`).
- **`npm run test:production`:** **PASS (`82/82` Playwright + axe, `53.6s`, `0` failures)** across Desktop & Mobile, all 11 routes, Dark & Light modes, WebGL opt-in & context-loss fallback, `eslint`, `tsc --noEmit`, and `next build --webpack` (`17/17` routes).
- **`node scripts/verify-prerendered-static.mjs`:** **PASS** (`11/11` routes, Dark min `6.56:1`, Light min `5.55:1`, canonical Brahmand `Pure Rust + wgpu/Metal + Ava Core`, zero legacy explainer/`2.0`, zero `unpkg.com`).

### 1.1 Core Web Vitals & Official Google Lighthouse Audit (`IW-P3-02` — PASS `[x]`)
Executed via `scripts/run-phase3-lighthouse.mjs` against production standalone build (`http://127.0.0.1:3017`, `artifacts/phase3-prerelease/lighthouse-summary.json`):

| Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Desktop · Dark** (`/?visual=static&theme=dark`) | **92** | **100** | **100** | **100** | `0.3 s` | `0.3 s` | `230 ms` | `0` |
| **Desktop · Light** (`/?visual=static&theme=light`) | **100** | **100** | **100** | **100** | `0.2 s` | `0.2 s` | `0 ms` | `0` |
| **Mobile · Dark** (`/?visual=static&theme=dark`) | **100** | **100** | **100** | **100** | `0.9 s` | `0.9 s` | `40 ms` | `0` |
| **Mobile · Light** (`/?visual=static&theme=light`) | **100** | **100** | **100** | **100** | `0.9 s` | `0.9 s` | `40 ms` | `0` |

### 1.2 Local Docker Standalone + Nginx Production Stack Smoke (`IW-P3-03` — PASS `[x]`)
Executed via `scripts/run-phase3-docker-smoke.sh` (`artifacts/phase3-prerelease/docker-smoke.log`):
- Built multi-stage `innvt-website:local-smoke` (`node:22-alpine`, non-root `nextjs`) and launched behind pinned `nginx:1.30.5-alpine` (`docker-compose.yml` + `docker-compose.local.yml`), both containers reported `Up (healthy)`.
- `node deploy/check-local-stack.mjs http://127.0.0.1:8080` passed **all 11 public routes**, Schema.org JSON-LD, canonical **Brahmand** (`Pure Rust + wgpu/Metal + Ava Core`, zero retired explainer/`2.0` strings), `/api/health`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `immutable` `/_next/static/` cache header, and full security headers (`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `COOP`, `CORP`, strict `Content-Security-Policy` with **zero `unpkg.com`**).
- Containers torn down cleanly on exit.

### 1.3 Live Visual Parity Refresh Against Approved Figma (`g53FDVYQKmLkNDqQlEowaY`)
- Re-captured all **11/11** live screenshots in `artifacts/phase2-visual-parity/` (`SHA256SUMS.txt` `11/11 OK`) including the updated canonical **Brahmand — Metaverse & Omniverse Engine** (`Pure Rust + wgpu/Metal + Ava Core`, NASA/JPL `DE440`, live `IAS15 + 1PN GR`, zero mocks) cards in Dark & Light modes, and visually verified via `read_file` with 1:1 Figma parity.
- Static WCAG 2.1 AA audit (`scripts/verify-prerendered-static.mjs`) passed across `11/11` HTML routes, `11/11` `1200×630` OG PNGs, Dark min contrast `6.56:1`, Light min contrast `5.55:1`, zero `unpkg.com`, zero fabricated `@innvt.com` emails, and zero legacy Brahmand explainer/`2.0` strings.

---

## 2. Strictly Physical-Device & External Human Gates (Honestly Retained `[ ] Pending`)

All agent-executable Phase 0–3 checklist items are **100% complete (`25 / 31 [x]`)**; `0` agent-executable items remain.

### 2.1 `IW-P3-04` — Automated Chromium Mobile Matrix PASSED, Real iOS Safari / Physical Device Required
- Automated mobile matrix (`artifacts/phase3-prerelease/mobile-matrix.json`) passed **44/44** route×theme checks (`Pixel 5` + `iPhone 13` viewports, Dark & Light, reduced motion, mobile drawer, skip link, `320px` + `125%` zoom zero horizontal overflow, `0` console errors) on **Chromium**.
- Honestly retained `[ ] Pending` because Playwright `webkit` was not installed (`webkitEngineExecuted: false`) and zero booted iOS Simulator / Android physical devices (`iosSimulatorsBooted: []`, `androidDevicesConnected: []`) were attached during the host run.

### 2.2 Strictly Human / External Production Gates
- **`IW-P2-09`:** Owner selection of `LICENSE` (`IW-Q6`) and verified public contact / private security / conduct channels (`IW-Q7`) — currently cleanly parameterized as `[PENDING HUMAN INPUT]`.
- **`IW-P3-05`:** Production Ubuntu VM deployment, live public DNS (`innvt.com` & `www.innvt.com`), HTTPS/HSTS, canonical redirects, `/api/health`, `robots.txt`, `sitemap.xml`.
- **`IW-P3-06`:** Certbot staging renewal dry-run & observed Nginx reload-marker trigger on production VM.
- **`IW-P3-07`:** Live Sentry production error capture & external social-preview verification of `1200×630` PNG OG cards.
- **`IW-P3-08`:** Final `Published` promotion (local Figma fidelity audit complete; `Published` tag awaits live production launch).
