# Innvt Website — Sole Canonical Checklist

- **Product:** Innvt Website (`innvt-website`) — Abstract **Quantum Realm → Phases → Universe** Flagship Experience of **Innvt** (`InnvtFoundation/Innvt`, Public Apache-2.0)
- **Repository Policy & Standing Law:** [`AGENTS.md`](AGENTS.md)
- **Archival Cosmic Baseline:** `archive/v0.3.0-oct2-baseline` (`38a46ce`)
- **Vectorized Emblem Master:** [`docs/assets/innvt-emblem.svg`](docs/assets/innvt-emblem.svg)
- **Official Figma File:** [`Innvt` (`g53FDVYQKmLkNDqQlEowaY`)](https://www.figma.com/design/g53FDVYQKmLkNDqQlEowaY) in `INNVT · Product Design` (`team::1134005579275491922` / project `581278702`)
- **IDE Standard:** Antigravity IDE
- **Governance Tags (Four-Tag Standard):**
  - `Pending` — Planned or draft design / not yet implemented and verified.
  - `Completed` — Actually implemented in code and passing targeted/automated tests.
  - `Approved` — Direct Human approval of that exact completed design or feature revision.
  - `Published` — Approved implementation verified against approved Figma design, passing full pre-release gate, and live.

> **Direct Human Mandate (`2027-01-01`):** Innvt is **NOT** a typical corporate/SaaS landing page. The homepage is a living abstract **`#000000` deep-space + champagne-gold (`#d4af37 → #f4e4c1`) Quantum Realm → Evolutionary Phases → Universe** WebGL experience (ON by default, Galaxy → Desert-Tree morph preserved) showcasing Innvt's canonical products inside their respective Phases.

---

## Summary Progress

- **Phase 0 (Forensic Audit & Modernization Blueprint):** `5 / 5` complete (`Approved`)
- **Phase 1 (Official Figma Design & Spec):** `7 / 7` complete (restored 1:1 Quantum-to-Universe sync active in Phase 2R below)
- **Phase 2 (Hardening, Governance & `2027-01-01` Quantum-to-Universe Restoration):** `10 / 11` original items + **`IW-R1`–`IW-R5`** restoration wave (`IW-P2-09` partially closed: Apache-2.0 `LICENSE` + `InnvtFoundation/Innvt` DONE; Q7 public contact & private conduct channels remain honestly `[ ] Pending` Human input)
- **Phase 3 (Pre-Release Verification & Production Launch):** `3 / 8` complete (`IW-P3-01`–`IW-P3-03` done on baseline; `IW-P3-04`–`IW-P3-08` honestly `[ ] Pending` physical-device / external production cutover gates)

---

## Phase 0 — Forensic Audit & Blueprint

- [x] **IW-P0-01** Complete file, folder, dependency, config, asset, and Git history inventory (`docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md` §2)
- [x] **IW-P0-02** Distill original `Build Beyond` brand vision, ethos, working implementation vs. gaps/placeholders, and legacy codename reconciliation (§3 & §4.1)
- [x] **IW-P0-03** Complete technical, performance, privacy/CSP, accessibility, SEO, brand-asset, and Git hygiene debt audit (§4.2)
- [x] **IW-P0-04** Author Modernization Blueprint (`docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md`) and sole canonical `CHECKLIST.md`
- [x] **IW-P0-05** Receive Coordinator review and Human decisions on Q1–Q8 (later refined by `2026-12-30` Apache-2.0 OSS decision & `2027-01-01` Direct Human Abstract Quantum-to-Universe Mandate)

---

## Phase 1 — Official Figma Design (`Innvt` `g53FDVYQKmLkNDqQlEowaY`)

- [x] **IW-P1-01** Create official Innvt Website Figma file (`g53FDVYQKmLkNDqQlEowaY`) via official Figma MCP (`use_figma` ONLY)
- [x] **IW-P1-02** Define foundations, variables, text styles, and vectorized official Innvt emblem (`docs/assets/innvt-emblem.svg`)
- [x] **IW-P1-03** Build reusable component library on Page 03 (`Brand/Innvt Emblem`, `Wordmark`, `Governance/Feature Tag`, `UI/Button`, `UI/Status Pill`, Header/Footer)
- [x] **IW-P1-04** Design responsive Desktop (`1440px`), Tablet (`1024px`), and Mobile (`393px`) screens across Pages 04–07
- [x] **IW-P1-05** Wire clickable interactive Figma prototype reactions (`206` verified `ON_CLICK` reactions, `0` broken destinations)
- [x] **IW-P1-06** Complete visual & WCAG 2.1 AA accessibility review
- [x] **IW-P1-07** Coordinator QA sign-off and direct Human approval of Phase 1 baseline (`2026-12-28`; superseded visually on `/` by `2027-01-01` Abstract Quantum-to-Universe restoration synced in `IW-R4`)

---

## Phase 2 — Implementation, Security Hardening & `2027-01-01` Quantum-to-Universe Restoration

- [x] **IW-P2-01** Preserve October 2 `v0.3.0` archival baseline (`archive/v0.3.0-oct2-baseline` `38a46ce`), retire legacy `.claude/` debt, and standardize on **Antigravity IDE**
- [x] **IW-P2-02** Implement deep-space `#000000` + champagne-gold (`#d4af37 → #f4e4c1`) design tokens & WCAG 2.1 AA contrast system in `app/globals.css`
- [x] **IW-P2-03** Integrate official vectorized Innvt emblem (`public/innvt-emblem.svg`, `public/icon.svg`, `public/apple-icon.svg`, `components/dom/InnvtEmblem.tsx`) and generate all 11 `1200×630` PNG social previews + PNG icons via `npm run assets:generate`
- [x] **IW-P2-04** Wire `AmbientBackdrop` (`next/dynamic`, `ssr: false`) with WebGL ON by default (Tiers 1–3) and graceful static fallback only when WebGL2 is absent, reduced motion is active, context is lost, or `Still visual` is selected
- [x] **IW-P2-05** Eliminate third-party `https://unpkg.com` runtime fetch from `lib/gpu-detection.ts` (100% local WebGL2 probe) and remove `unpkg.com` from `next.config.ts` & `deploy/nginx/security-headers.conf` CSP
- [x] **IW-P2-06** Build modular content architecture (`lib/content/{config,substrate,products,vision,jsonld}.ts`) covering 4 substrate pillars (`Ava Core`, `Ava`, `Omega OS`, `Framework`) and 10 canonical brands (`Tapal`, `Kanakkupilla`, `Aquavelle`, `Brahmand`, `Rashtreeya`, `Palma`, `Godha` + `Puliyanmakkal Shotokan Karate`, `Folium`, `MinistersOfState`, `Veillumina`) embedded inside their respective Phases
- [x] **IW-P2-07** Implement 7-chapter cosmic homepage (`/`) and all 10 deep-space phase/reference routes (`/genesis`, `/cultivation`, `/symbiosis`, `/horizon`, `/technology`, `/products`, `/vision`, `/about`, `/trust`, `/contact`)
- [x] **IW-P2-08** Implement Schema.org JSON-LD (`Organization`, `WebSite`, `ItemList`), unique per-route canonicals, 11-route `sitemap.ts`, `robots.ts`, and `manifest.ts`
- [ ] **IW-P2-09** Apply Human-selected `LICENSE` (Q6 — **DONE:** Apache-2.0 on `InnvtFoundation/Innvt`) and verified public contact & private conduct reporting channels (`IW-Q7` — still cleanly parameterized as `[PENDING HUMAN INPUT]` in `lib/content/config.ts` & `CODE_OF_CONDUCT.md`; `SECURITY.md` directs to GitHub Private Vulnerability Reporting) — `Pending`
- [x] **IW-P2-10** Harden CSP, HSTS (`SNV-204`), COOP/CORP headers in `next.config.ts` & `deploy/nginx/security-headers.conf`, and verify `deploy/check-local-stack.mjs`
- [x] **IW-P2-11** Maintain Playwright + axe-core + live WebGL E2E suite (`tests/e2e/`) with zero console errors, zero `unpkg.com`, and WCAG 2.1 AA compliance
- [x] **IW-R1 (`2027-01-01`)** Restore full-viewport 7-chapter `#000000` + champagne-gold Quantum → Atomic → Molecular → Solar → Galactic → Desert-Tree WebGL experience (`ScaleJourneyManager`, Lenis `SmoothScroll`, `useWheelSectionSnap`, `rememberHomeScroll`, `Hero` parallax, `CosmicScaleRail`, WebGL ON by default)
- [x] **IW-R2 (`2027-01-01`)** Embed interactive belonging product constellations inside every Phase (`Evolution` Substrate, `Genesis`, `Cultivation`, `Symbiosis` + `Brahmand` Solar Bridge, `Horizon` + `Brahmand` Omniverse), fix `MinistersOfState` plural naming, add `Veillumina`, and align `sharp` (`^0.35.6`) + app-layer HSTS (`SNV-204`)
- [x] **IW-R3 (`2027-01-01`)** Clean stale "license pending" prose, regenerate 11 deep-space cosmic OG PNGs, and lock canonical `AGENTS.md` (`<= 10 KB`)
- [x] **IW-R4 (`2027-01-01`)** Sync official Figma file `g53FDVYQKmLkNDqQlEowaY` 1:1 with restored Abstract Quantum → Phases → Universe experience (Page 01 Cover updated, Page 04 rebuilt with all 7 deep-space `#000000` cosmic journey stages & Phase-embedded product constellations, Pages 05–06 harmonized to `#000000` + `MinistersOfState` + 10 brands, visually verified via inline Figma screenshots) — `Completed`
- [ ] **IW-R5 (`2027-01-01`)** Redeploy restored build to `https://dev.innvt.in` (`BlueServer-Dev`, Step 06) and verify live WebGL 6-stage captures — `Pending`

---

## Phase 3 — Pre-Release Gate, Performance & Production Deployment

- [x] **IW-P3-01** Pass full unfiltered pre-release verification (`npm run test:production` + `npm audit --audit-level=moderate` `0 vulnerabilities` on Next.js `16.5.3`)
- [x] **IW-P3-02** Verify Core Web Vitals & Lighthouse audit (baseline completed `2026-12-29`; re-check at Step 36 pre-release)
- [x] **IW-P3-03** Pass local Docker standalone + Nginx production stack smoke check (`deploy/check-local-stack.mjs`)
- [ ] **IW-P3-04** Record real-device verification on physical iOS Safari and Android Chrome *(Held until Step 28 Mac-First Sign-Off)* — `Pending`
- [ ] **IW-P3-05** Production cutover (`Step 41` — `innvt.in` / `innvt.com`), valid HTTPS/HSTS, canonical redirects, `/api/health`, `robots.txt`, and `sitemap.xml` — `Pending`
- [ ] **IW-P3-06** Verify live TLS / ACME renewal and proxy reload *(External host/TLS gate)* — `Pending`
- [ ] **IW-P3-07** Verify optional live Sentry production error capture (`WB-01`) and external social-preview rendering of `1200×630` PNG OG cards — `Pending`
- [ ] **IW-P3-08** Complete final Figma fidelity & production verification audit and promote verified deliverables to `Published` — `Pending`
