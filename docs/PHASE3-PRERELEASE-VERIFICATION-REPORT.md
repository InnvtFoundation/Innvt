# Innvt Website — Phase 3 Pre-Release Verification Report

- **Date:** `2026-12-29`
- **Branch / Commit Tested:** `phase2/umbrella-evolution` @ `9d66077`
- **Workspace:** `/Users/jp/Organization/Innvt/Repositories/Home`
- **Official Figma Reference:** [`Innvt` (`g53FDVYQKmLkNDqQlEowaY`)](https://www.figma.com/design/g53FDVYQKmLkNDqQlEowaY) (`7/7` Phase 1 complete, `206` verified interactive prototype reactions, `0` broken)
- **Standard IDE:** Antigravity IDE

---

## 1. Verified Passing Phase 3 Gates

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

## 2. Open Pre-Release & External Gates (Honestly Retained `[ ] Pending`)

### 2.1 `IW-P3-01` — Unfiltered Production Suite PASSED, `npm audit` Pending Lockfile Fix
- **`npm run test:production`:** **PASS (`82/82` Playwright + axe, `0` failures**, `eslint`, `tsc`, `next build --webpack` `17/17` routes).
- **`npm audit --audit-level=moderate`:** **15 vulnerabilities (`11 moderate, 2 high, 2 critical`)** recorded in `artifacts/phase3-prerelease/npm-audit.txt`:
  - **Critical (2):** `next` (`16.0.0 - 16.4.4`, currently `16.3.8`, incl. `GHSA-2464-fhr4-w9xw` SVG Image Optimization RCE & cache/Server-Actions advisories) and `cross-spawn` (`7.0.0 - 7.1.0`).
  - **High (2):** `source-map-js` (`1.0.0 - 1.2.1`) and `zod` (`<4.6.6`).
  - **Moderate (11):** `fast-uri`, `glob`, `minimatch` / `@typescript-eslint/*`, `semver`, `terser`.
- **Remediation Staged:** Every advisory reports **`fix available via npm audit fix`** (no `--force` required). Turnkey host script staged at [`scripts/run-phase3-audit-fix.sh`](../scripts/run-phase3-audit-fix.sh) (`npm audit fix` → `npm audit --audit-level=moderate` → `npm run test:production` → `verify-prerendered-static.mjs`).

### 2.2 `IW-P3-04` — Chromium Mobile Matrix PASSED, Real iOS Safari / WebKit & Physical Device Still Required
- Automated mobile matrix (`artifacts/phase3-prerelease/mobile-matrix.json`) passed **44/44** route×theme checks (`Pixel 5` + `iPhone 13` viewports, Dark & Light, reduced motion, mobile drawer, skip link, `320px` + `125%` zoom zero horizontal overflow, `0` console errors) on **Chromium**.
- Honestly retained `[ ] Pending` because Playwright `webkit` was not installed (`webkitEngineExecuted: false`) and zero booted iOS Simulator / Android physical devices (`iosSimulatorsBooted: []`, `androidDevicesConnected: []`) were attached during the host run.

### 2.3 Strictly Human / External Production Gates
- **`IW-P2-09`:** Owner selection of `LICENSE` (`IW-Q6`) and verified public contact / private security / conduct channels (`IW-Q7`) — currently cleanly parameterized as `[PENDING HUMAN INPUT]`.
- **`IW-P3-05`:** Production Ubuntu VM deployment, live public DNS (`innvt.com` & `www.innvt.com`), HTTPS/HSTS, canonical redirects, `/api/health`, `robots.txt`, `sitemap.xml`.
- **`IW-P3-06`:** Certbot staging renewal dry-run & observed Nginx reload-marker trigger on production VM.
- **`IW-P3-07`:** Live Sentry production error capture & external social-preview verification of `1200×630` PNG OG cards.
- **`IW-P3-08`:** Final `Published` promotion (local Figma fidelity audit complete; `Published` tag awaits live production launch).
