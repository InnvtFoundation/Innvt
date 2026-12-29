# Innvt Website — Sole Canonical Checklist

- **Product:** Innvt Website (`innvt-website`) — Official Flagship Corporate & Umbrella Hub of **Innvt**
- **Workspace:** `/Users/jp/Organization/Innvt/Repositories/Home`
- **Master Blueprint:** [`docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md`](docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md)
- **Phase 1 Umbrella Spec:** [`docs/PHASE1-UMBRELLA-IA-AND-DESIGN-SPEC.md`](docs/PHASE1-UMBRELLA-IA-AND-DESIGN-SPEC.md)
- **Vectorized Emblem Master:** [`docs/assets/innvt-emblem.svg`](docs/assets/innvt-emblem.svg)
- **Archival Git Baseline:** `archive/v0.3.0-oct2-baseline` (`38a46ce`) · Phase 1 Branch: `phase1/umbrella-design-spec` (`c88cb7c`) · Active Phase 2 Branch: `phase2/umbrella-evolution`
- **Official Figma File:** [`Innvt` (`g53FDVYQKmLkNDqQlEowaY`)](https://www.figma.com/design/g53FDVYQKmLkNDqQlEowaY) in `INNVT · Product Design` (`team::1134005579275491922` / project `581278702`) — **Phase 1 Design Approved by Human (`2026-12-28 18:08 IST`)**; runtime parity verified against live Phase 2 build (`IW-P2-07` & `IW-P2-11` `Completed`, `Published` awaits Phase 3 release gate!)
- **Visual Gate Evidence:** Phase 1 Figma [`artifacts/phase1-figma-screenshots/SHA256SUMS.txt`](artifacts/phase1-figma-screenshots/SHA256SUMS.txt) (`21` verified PNGs) & [`figma-state-ledger.json`](artifacts/phase1-figma-screenshots/figma-state-ledger.json) · Phase 2 Live Parity [`artifacts/phase2-visual-parity/SHA256SUMS.txt`](artifacts/phase2-visual-parity/SHA256SUMS.txt) (`11` verified PNGs)
- **IDE Standard:** Antigravity IDE
- **Governance Tags (Four-Tag Standard):**
  - `Pending` — Planned or draft design / not yet implemented and verified.
  - `Completed` — Actually implemented in code and passing targeted/automated tests.
  - `Approved` — Direct Human approval of that exact completed design or feature revision.
  - `Published` — Approved implementation verified against approved Figma design, passing full pre-release gate, and live.

> **Honesty Rule:** Prior October 2, 2026 (`v0.3.0`) work is recorded as historical baseline evidence in [`docs/handover-analysis.md`](docs/handover-analysis.md) and does **not** grant `Completed`, `Approved`, or `Published` credit for modernized Spatial Glassmorphism / Umbrella Hub requirements.

---

## Summary Progress

- **Phase 0 (Forensic Audit & Modernization Blueprint):** `5 / 5` complete (`Approved` by Human `2026-12-28 17:30 IST`; factual URLs/emails/license parameterized `[PENDING HUMAN INPUT]`)
- **Phase 1 (Official Figma Design & Umbrella Spec):** `7 / 7` complete (`IW-P1-07` **Approved by Human `2026-12-28 18:08 IST`**; `IW-P1-05` **Completed `2026-12-29`** — `206` verified valid interactive `ON_CLICK` prototype reactions + `13` flow starting points + `6` variable-bound Dark/Light Mobile Drawer Overlays across Pages 04–07, `0` broken destinations)
- **Phase 2 (Modernization & Implementation):** `10 / 11` complete (`IW-P2-07` & `IW-P2-11` **Completed 2026-12-29** — live `82/82` Playwright+axe pass in `42.8s` + visual parity verification of all `11/11` `SHA256SUMS.txt` live PNGs against approved Figma `g53FDVYQKmLkNDqQlEowaY`; `npm run assets:generate`, `eslint`, `tsc --noEmit`, `npx next build --webpack` 17/17 routes, and `scripts/verify-prerendered-static.mjs` Dark `6.56:1` / Light `5.55:1` ALL PASSED with `0` errors; `IW-P2-09` honestly `[ ] Pending` awaiting Human Q6/Q7 license & contact inputs)
- **Phase 3 (Pre-Release Verification & Production Launch):** `0 / 8` complete (`Pending`)

---

## Phase 0 — Forensic Audit & Modernization Blueprint (Zero-Build, Non-Destructive)

- [x] **IW-P0-01** Complete file, folder, dependency, config, asset, and Git history inventory of `/Users/jp/Organization/Innvt/Repositories/Home` *(Done 2026-12-28 — documented in `docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md` §2)*
- [x] **IW-P0-02** Distill original `Build Beyond` brand vision, ethos, working implementation vs. gaps/placeholders, and legacy codename reconciliation *(Done 2026-12-28 — §3 & §4.1)*
- [x] **IW-P0-03** Complete technical, performance, privacy/CSP, accessibility, SEO, brand-asset, and Git hygiene debt audit *(Done 2026-12-28 — §4.2)*
- [x] **IW-P0-04** Author Modernization & Innvt Umbrella Flagship Hub Blueprint (`docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md`) and sole canonical `CHECKLIST.md` *(Done 2026-12-28)*
- [x] **IW-P0-05** Receive Coordinator review and Human decisions on Q1–Q8 *(Approved 2026-12-28 17:30 IST — Clean Architectural Evolution, Option A Spatial Glassmorphism + lazy WebGL, legacy mappings + R&D shelf, preserved phase URLs under `/vision`, official Figma file authorized; factual URLs/contact/license parameterized as `[PENDING HUMAN INPUT]`)*

---

## Phase 1 — Official Figma Design (Spatial Glassmorphism · Dark & Light)

- [x] **IW-P1-01** Create official Innvt Website Figma file (`Innvt`, key `g53FDVYQKmLkNDqQlEowaY`) in `INNVT · Product Design` (`project 581278702`) with 8-page schema via official Figma MCP (`use_figma` ONLY; zero built-in Figma AI) *(Done 2026-12-28 — `Pending` Human Approval)*
- [x] **IW-P1-02** Define Spatial Glassmorphism foundations & variables (`Primitives`: 50 vars, `Semantic`: 25 vars × Dark/Light aliased with `var(--...)` WEB syntax & strict scopes, `Metrics`: 12 vars, 11 `Geist`/`Geist Mono` text styles, 3 Glassmorphism effect styles, vectorized official Innvt emblem `docs/assets/innvt-emblem.svg`) *(Done 2026-12-28 — Page 02 Dark `5:15` & Light `5:164`)*
- [x] **IW-P1-03** Build reusable component library on Page 03 (`3:2`: `Brand/Innvt Emblem` `3:8`, `Brand/Wordmark Lockup` `3:17`, `Governance/Feature Tag` 4-variant set `3:42`, `UI/Button` 3-variant set `3:49`, `UI/Status Pill` 4-variant set `3:62`, `Nav/Site Header Desktop` `3:63`, `Nav/Site Header Mobile` `3:89`, `Nav/Site Footer Desktop` `3:108`) *(Done 2026-12-28)*
- [x] **IW-P1-04** Design responsive Desktop (`1440px`), Tablet (`1024px`), and Mobile (`393px`) screens in Dark & Light modes across Pages 04–07 covering `/`, `/technology`, `/products` (+ `Godha Connect` partner **Puliyanmakkal Shotokan Karate**), `/vision`, `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`, `/about`, `/trust`, `/contact`, and 404/Error recovery *(Done 2026-12-28 — documented in `docs/PHASE1-UMBRELLA-IA-AND-DESIGN-SPEC.md`)*
- [x] **IW-P1-05** Wire clickable interactive Figma prototype reactions across frames *(Completed 2026-12-29 via official `use_figma` — `206` valid `ON_CLICK` reactions verified via readback with `0` broken destinations: Page 04 Home `62` [`18 NAVIGATE`, `2 OVERLAY`, `40 SCROLL_TO`, `2 CLOSE`], Page 05 Technology & Products `44` [`32 NAVIGATE`, `4 OVERLAY`, `6 SCROLL_TO`, `2 CLOSE`], Page 06 Vision & Four Horizons `52` [`52 NAVIGATE`], Page 07 About/Trust/Contact & Recovery `48` [`40 NAVIGATE`, `6 OVERLAY`, `2 CLOSE`]; `13` Prototype Flow Starting Points + `6` variable-bound Dark/Light Mobile Drawer Overlays visually verified via inline screenshots)*
- [x] **IW-P1-06** Complete visual & WCAG 2.1 AA accessibility review (Page 08 contrast matrix & reduced-motion static states; 21 high-res PNG screenshots exported & SHA-256 hashed in `artifacts/phase1-figma-screenshots/SHA256SUMS.txt`; visually verified via `read_file` with all white wrapper, emblem-scaling, and Footer HUG polish fixes confirmed; external `Pending` tags strictly outside screen bounds) *(Done 2026-12-28)*
- [x] **IW-P1-07** Coordinator QA sign-off and direct Human approval of Phase 1 Figma design (`Approved` gate granted directly by Human on `2026-12-28 18:08 IST` for `Innvt` `g53FDVYQKmLkNDqQlEowaY` after Visual Gate canonical brand-color parity verification; runtime implementation tags remain `Pending` until Phase 2 build/test parity!) *(Approved 2026-12-28)*

---

## Phase 2 — Modernization & Implementation (Build-Slot Gated · Targeted Testing)

- [x] **IW-P2-01** Git & repository hygiene baseline: October 2 `v0.3.0` snapshot preserved on `archive/v0.3.0-oct2-baseline` (`38a46ce`), Phase 1 committed on `phase1/umbrella-design-spec` (`c88cb7c`), active `phase2/umbrella-evolution` branch created, retired legacy `.claude/`, local `test-results/`, and dead Lenis/Hero modules; standardized docs on **Antigravity IDE** *(Done 2026-12-28)*
- [x] **IW-P2-02** Implement Spatial Glassmorphism Dark & Light design token system in `app/globals.css` + zero-FOUC theme initialization + accessible non-reloading Dark/Light `ThemeProvider` switcher + dual `themeColor` viewport metadata *(Done 2026-12-28 — lint/TSC/webpack build passing)*
- [x] **IW-P2-03** Integrate official vectorized Innvt emblem (`public/innvt-emblem.svg`, `public/icon.svg`, `public/apple-icon.svg`, `components/dom/InnvtEmblem.tsx`) and regenerate `icon-192.png`, `icon-512.png`, `apple-icon.png`, and 11 Spatial Glassmorphism `1200×630` PNG social previews via `npm run assets:generate` *(Done & visually verified 2026-12-28)*
- [x] **IW-P2-04** Refactor homepage (`app/page.tsx`) into a Server Component shell with `components/canvas/AmbientBackdrop.tsx` (`next/dynamic(..., { ssr: false })`) so reduced-motion, Still Mode, and Tier-0 visitors pay zero Three.js bundle cost *(Done 2026-12-28 — prerendered statically as ○ /)*
- [x] **IW-P2-05** Eliminate third-party `https://unpkg.com` runtime fetch from `lib/gpu-detection.ts` (replaced with 100% local WebGL2 capability probe) and remove `https://unpkg.com` from `deploy/nginx/security-headers.conf` and `next.config.ts` CSP `connect-src` *(Done & verified 2026-12-28)*
- [x] **IW-P2-06** Rebuild modular content architecture (`lib/content/{config,substrate,products,vision,jsonld}.ts`) covering the `Build Beyond` mission, 4 core substrate pillars (**Ava Core** + 5-zone `MemKernel`, **Ava** Violet, **Omega OS** Sapphire Blue, **Framework**), and 9 canonical Umbrella products (**Tapal** Coral, **Kanakkupilla** Gold, **Aquavelle** Aqua-Cyan, **Brahmand** Sage Green, **Rashtreeya** Tricolour, **Palma** Maroon, **Godha** Volt + **Puliyanmakkal Shotokan Karate** via `Godha Connect`, **Folium** Teal, **MinisterOfState** Bevy Pure Rust) *(Done & verified in 11/11 prerendered HTML routes 2026-12-28)*
- [x] **IW-P2-07** Implement flagship Umbrella Hub pages & routes (`/`, `/technology`, `/products`, `/vision`, `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`, `/about`, `/trust`, `/contact`) and verify live visual parity against approved Phase 1 Figma `g53FDVYQKmLkNDqQlEowaY` across Desktop/Tablet/Mobile in Dark & Light modes *(Completed 2026-12-29 — all 17/17 routes built cleanly and all 11/11 live captures in `artifacts/phase2-visual-parity/` verified `OK` via `SHA256SUMS.txt` and visually inspected via `read_file` with 1:1 Figma parity across Desktop `1440px`, Tablet `1024px`, and Mobile `393px` in Dark & Light)*
- [x] **IW-P2-08** Implement Schema.org JSON-LD structured data (`Organization`, `WebSite`, `ItemList` graph in `lib/content/jsonld.ts`), updated per-route canonicals, 11-route `sitemap.ts`, `robots.ts`, and `manifest.ts` *(Done & verified across 11/11 prerendered routes 2026-12-28)*
- [ ] **IW-P2-09** Apply Human-selected `LICENSE` (Q6) and verified public contact & private security/conduct channels in `lib/content/config.ts`, `SECURITY.md`, and `CODE_OF_CONDUCT.md` (Q7) *(Cleanly parameterized as `[PENDING HUMAN INPUT]` awaiting owner inputs)* — `Pending`
- [x] **IW-P2-10** Harden CSP & security headers without `unpkg.com` in `next.config.ts` & `deploy/nginx/security-headers.conf`, update `deploy/check-local-stack.mjs` for 11 routes + CSP assertion, and simplify scroll mechanics to predictable native scrolling *(Done 2026-12-28)*
- [x] **IW-P2-11** Run Playwright + axe E2E test suite (82 cases across 11 routes in Dark & Light modes, zero `unpkg.com`, JSON-LD, WebGL/fallback) *(Completed 2026-12-29 — `82/82` passed with `0` failures in `42.8s` via `scripts/run-phase2-e2e.sh` against commit `8cd4d7b` across Desktop & Mobile, all 11 routes Dark & Light WCAG 2.1 AA axe, WebGL opt-in & `webgl-context-lost` fallback, mobile drawer, canonical brand tokens, zero `unpkg.com`, and zero console errors)*

---

## Phase 3 — Pre-Release Gate, Performance & Production Deployment

- [ ] **IW-P3-01** Pass full unfiltered pre-release verification (`npm run test:production` + `npm audit --audit-level=moderate`) — `Pending`
- [ ] **IW-P3-02** Verify Core Web Vitals & Lighthouse audit (Performance, Accessibility, Best Practices, SEO) in both Dark & Light modes on Desktop & Mobile profiles — `Pending`
- [ ] **IW-P3-03** Pass local Docker standalone + Nginx production stack smoke check (`deploy/check-local-stack.mjs`) with updated routes and tightened CSP — `Pending`
- [ ] **IW-P3-04** Record real-device verification on iOS Safari and Android Chrome (all routes, Dark & Light Glassmorphism, reduced motion, keyboard/200% zoom, zero horizontal overflow) — `Pending`
- [ ] **IW-P3-05** Deploy to production target (per Q1), verify public DNS (`innvt.com` & `www.innvt.com`), valid HTTPS/HSTS, canonical redirects, `/api/health`, `robots.txt`, and `sitemap.xml` — `Pending`
- [ ] **IW-P3-06** Verify Certbot staging renewal dry-run and observed Nginx reload-marker trigger (if deployed on Ubuntu VM stack) — `Pending`
- [ ] **IW-P3-07** Verify live Sentry production error capture (if enabled) and external social-preview rendering of `1200×630` PNG OG cards — `Pending`
- [ ] **IW-P3-08** Complete final Figma fidelity & production verification audit and promote verified deliverables to `Published` — `Pending`
