# Innvt Website — Phase 0 Forensic Audit & Modernization Plan

- **Project:** Innvt Website (`innvt-website`) — Official Flagship Corporate & Umbrella Hub of **Innvt**
- **Repository Root:** `/Users/jp/Organization/Innvt/Repositories/Home`
- **Audit Date:** 2026-12-28 (IST)
- **Phase Status:** Phase 0 — Zero-Build, Non-Destructive Forensic Audit & Architecture Blueprint
- **Canonical Checklist:** [`CHECKLIST.md`](../CHECKLIST.md)
- **Standard Organization IDE:** Antigravity IDE
- **Coordination Point of Contact:** Project Coordinator (`74bc05e8-4d0f-476a-818a-b42f076a1b29`)

> **Filesystem Note:** The repository already tracks a lowercase [`docs/`](./) directory (`inode 262666908`). On case-insensitive macOS APFS, `Docs/` and `docs/` resolve to the same directory; this document is stored at lowercase `docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md` to prevent macOS/Linux path mismatches in CI (`ubuntu-latest`).

---

## 1. Executive Summary

A full, file-by-file forensic audit of `/Users/jp/Organization/Innvt/Repositories/Home` reveals an unexpected and important conclusion:

1. **The technical substrate is surprisingly modern and solid** — an uncommitted October 2, 2026 (`v0.3.0`) production-hardening pass upgraded the repo to **Next.js 16.3.8**, **React 19.2.4**, **TypeScript 5.9.3**, **Tailwind CSS 4.2.1**, **Playwright + axe** (68 E2E/a11y/WebGL pixel/metadata cases), **Sentry 10.53.1**, **standalone Docker + Nginx 1.30.5-alpine + Certbot v5.8.0**, and **GitHub Actions CI**.
2. **The strategic content, brand identity, and product ecosystem are severely outdated** — the website still represents an early pre-ecosystem 4-phase concept deck (`Genesis`, `Cultivation`, `Symbiosis`, `Horizon`) using retired mythological/internal project codenames (`Hestia`, `Dionysus`, `Yggdrasil`, `Innvt Sports`, `Innvt Optics` [explicit placeholder], `Innvt Drop`) with **zero mention** of Innvt's actual December 2026 Intelligence/OS substrate (**Ava Core**, **Ava**, **Omega OS**, **Framework**) or canonical Umbrella product portfolio (**Tapal**, **Kanakkupilla**, **Aquavelle**, **Brahmand**, **Rashtreeya**, **Palma**, **Godha**, **Folium**, **MinisterOfState**).
3. **The visual design system is unaligned with Innvt's organization standard** — it is hardcoded to a **Dark-only pure-black (`#000000`) + champagne-gold (`#d4af37`)** aesthetic with no **Light mode**, no **Spatial Glassmorphism** tokens, no official **Phase 1 Figma design file**, and a crude handwritten `IN` monogram (`public/icon.svg`) instead of the official sculptural Innvt emblem (`/Users/jp/Organization/Innvt/Logo/Innvt.png`).
4. **Over half the codebase (`~55%` of 6,531 LOC) is decorative WebGL background shaders** eagerly loaded inside a `'use client'` homepage (`app/page.tsx`), plus a third-party runtime CDN call (`unpkg.com` via `detect-gpu`) and a **heavily dirty Git worktree** (35 modified files + ~60 untracked files uncommitted since October 2, 2026).

### Strategic Recommendation
**Execute a Clean Architectural Evolution & Complete UX/Content Redesign on the existing Next.js 16 + React 19 + Tailwind CSS 4 + Docker/Nginx + Playwright foundation** — **NOT** a framework rewrite from scratch. Preserve the proven Next.js standalone/Docker/Nginx/a11y/CI backbone and authentic **Build Beyond** brand narrative, while **cleanly rebuilding**:
- the **Information Architecture & Content Model** into the **Innvt Umbrella Flagship Hub**,
- the **Design System & UI Layer** via an official **Phase 1 Figma Design** (Spatial Glassmorphism, Dark & Light modes, official Innvt emblem),
- the **Client Performance Boundary** (Server Component homepage, lazy-loaded/opt-in visual canvas, zero external `unpkg.com` calls, Schema.org JSON-LD), and
- **Git & Repository Hygiene** (archiving the `v0.3.0` snapshot cleanly before Phase 2 coding).

---

## 2. Complete Repository Inventory & Git Forensics

### 2.1 Git State, Branches, Remotes & Stash

| Attribute | Observed State | Risk / Debt Note |
| --- | --- | --- |
| **Remote (`origin`)** | `git@github.com:innvt/Innvt.git` | `origin/HEAD` still points to `origin/v0.1.0`; repo name `Innvt` vs `website` pending owner decision. |
| **Current Branch** | `v0.3.0` at `321219e` (ahead of `main` `a542b78`) | `main` does not contain `v0.3.0` commits (`ba1fdf6`, `e34875f`, `3b1cb6b`, `321219e`). |
| **Local Branches** | `main`, `v0.1.0`, `v0.2.0`, `v0.3.0` | Remote also holds merged branch `origin/vercel/react-server-components-cve-vu-0sbdmo`. |
| **Tags** | None (`0` Git tags) | Versions tracked only as branch names (`v0.1.0`–`v0.3.0`). |
| **Stash** | `stash@{0}`: `WIP on main: eec3941` (`package.json` + `package-lock.json`) | Stale pre-`v0.3.0` stash; must be inspected/archived before cleanup. |
| **Working Tree** | **35 modified tracked files (`+3,791 / -3,961` LOC) + ~60 untracked files** | Entire October 2, 2026 production-readiness patch (Docker, Nginx, Playwright, docs, DOM components, assets) is **uncommitted**. |

**Commit Chronology (11 commits total):**
1. `2225c2e` (`v0.1.0`) — Initial Innvt website setup (Next.js 15, R3F, GSAP).
2. `b777dc9` → `2a95a11` (`v0.2.0`, merged `d803744`) — Scale journey with galaxy-to-tree morph, gold gradient palette, scroll restoration.
3. `eec3941` → `55cc38e` → `a542b78` (`main`) — README update + React Server Components CVE patch PR #1.
4. `ba1fdf6` → `321219e` (`v0.3.0`) — Next.js 16 + Tailwind CSS 4 + ESLint 9 upgrade, memory leak fixes, `OrbitalHarmony` refactor.
5. **Uncommitted WIP (2026-10-02)** — Full accessible DOM layer, static fallback, 4 substantive phase pages, Docker/Nginx/Certbot stack, Sentry configs, 4 Playwright specs, PNG OG/icon generation, and docs.

### 2.2 Disk Footprint & Complete Directory/File Inventory

Total codebase size: **6,531 LOC** across TypeScript/TSX/CSS source and E2E specs. Disk footprint dominated by local regenerable artifacts (`node_modules`: 740 MB, `.next`: 380 MB, `.git`: 5.0 MB, `test-results`: 748 KB, `tsconfig.tsbuildinfo`: 512 KB).

| Directory / Root Area | Files & Contents | Status |
| --- | --- | --- |
| **Root Docs & Governance** | `README.md`, `START_HERE.md`, `IMPLEMENTATION_ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`, `OPEN_SOURCE_WEBSITE_AUDIT.md` (882 LOC, June 14 historical snapshot) | Updated Oct 2; missing `LICENSE`, missing public contact/security addresses, no Antigravity IDE workflow guidance, no `CHECKLIST.md` (created in Phase 0). |
| **Root Config & Containers** | `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `next-env.d.ts`, `eslint.config.mjs`, `postcss.config.mjs`, `playwright.config.ts`, `.prettierrc`, `.prettierignore`, `.gitignore`, `.dockerignore`, `.env.production.example`, `Dockerfile`, `docker-compose.yml`, `docker-compose.local.yml`, `docker-compose.bootstrap.yml`, `docker-compose.sentry.yml`, `instrumentation.ts`, `instrumentation-client.ts`, `sentry.server.config.ts`, `sentry.edge.config.ts` | Clean, pinned, production-oriented (Node 22 Alpine standalone, non-root user `nextjs`, BuildKit secret for Sentry token). |
| **`.github/workflows/`** | `ci.yml` | Runs `npm ci`, `npm audit`, Playwright Chromium, lint, type-check, build, E2E, Compose validation, and local Docker+Nginx smoke check. |
| **`.claude/`** | `launch.json`, `settings.local.json` (125 lines referencing extinct `/Users/jp/Innvt/Repositories/Innvt` paths) | **Legacy Claude Code tooling debt** — retire in Phase 2 once Antigravity IDE workflows are standardized. |
| **`app/` (14 files)** | `layout.tsx`, `page.tsx`, `globals.css` (477 LOC), `genesis/page.tsx`, `cultivation/page.tsx`, `symbiosis/page.tsx`, `horizon/page.tsx`, `api/health/route.ts`, `robots.ts`, `sitemap.ts`, `manifest.ts`, `not-found.tsx`, `error.tsx`, `global-error.tsx` | Working routes, metadata, recovery pages; `page.tsx` is `'use client'` and dark-only. |
| **`components/dom/` (8 files)** | `Hero.tsx`, `PhaseSection.tsx`, `PhasePage.tsx`, `ProjectCard.tsx`, `SiteHeader.tsx`, `SiteFooter.tsx`, `SkipLink.tsx`, `StaticVisualFallback.tsx` | Accessible semantic HTML, skip-link, keyboard navigation; dark-only styling, no theme switch, no brand logo graphic. |
| **`components/canvas/` (1 file)** | `Scene.tsx` (132 LOC) | R3F `<Canvas>`, bloom post-processing, context-loss guard, `WebGLErrorBoundary`, tab-visibility frameloop pause. |
| **`components/scenes/` (10 files)** | `ScaleJourneyManager.tsx` (152), `SceneRuntime.tsx` (42), `QuantumField.tsx` (258), `CinematicAtom.tsx` (256), `MolecularNetwork.tsx` (445), `OrbitalHarmony.tsx` (591), `GalacticExpanse.tsx` (674), `orbital/Starfield.tsx` (208), `orbital/planet-shaders.ts` (375), `types.ts` | ~3,001 LOC of custom Three.js/GLSL scenes. Position-derived transitions & visibility gating work, but heavy bundle/maintenance surface. |
| **`components/shared/` (5 files)** | `GPUDetectionProvider.tsx` (88), `SmoothScroll.tsx` (145), `WebGLErrorBoundary.tsx` (42), `useReducedMotion.ts`, `useWheelSectionSnap.ts` (93) | Well-engineered fallbacks and touch/keyboard isolation; Lenis + GSAP + wheel snap adds scroll complexity. |
| **`lib/` (11 files)** | `site-content.ts` (270), `gpu-detection.ts` (243), `performance-monitor.ts` (229), `orbital-components.tsx` (349), `shaders/noise.glsl.ts` (123), `scene-constants.ts` (63), `journey-state.ts` (46), `browser-storage.ts` (34), `home-scroll.ts`, `scroll-keys.ts`, `seeded-random.ts` | Single content source of truth (`site-content.ts`), deterministic PRNG, guarded storage; `detect-gpu` makes external `unpkg.com` fetch. |
| **`deploy/` (7 files)** | `check-local-stack.mjs`, `nginx/innvt.conf`, `nginx/local.conf`, `nginx/bootstrap.conf`, `nginx/security-headers.conf`, `nginx/99-cert-renewal.sh` | Solid reverse proxy with dynamic Docker DNS resolver, security headers on static locations, marker-based Certbot reload without Docker socket. |
| **`docs/` (5 entries)** | `architecture.md`, `deployment.md`, `handover-analysis.md` (210 LOC), `testing.md`, `archive/` (empty dir) | Accurate as of Oct 2, 2026; `handover-analysis.md` references an external `/Users/jp/.codex/...` screenshot path. |
| **`public/` (17 files)** | `icon.svg`, `icon-192.png`, `icon-512.png`, `apple-icon.svg`, `apple-icon.png`, `fallback/cosmic-journey.svg`, `og/{home,genesis,cultivation,symbiosis,horizon}.{svg,png}` | Functional rasterized PNGs via Sharp, but SVG art uses crude generic `IN` gold monogram rather than official Innvt emblem. |
| **`scripts/` (2 files)** | `generate-assets.mjs`, `start.mjs` | Portable Sharp asset rasterizer and clean standalone runner. |
| **`tests/e2e/` (4 files)** | `production.spec.ts` (104), `product.spec.ts` (180), `visuals.spec.ts` (147), `metadata.spec.ts` (67) | Strong Playwright + axe + SwiftShader WebGL pixel verification suite. |
| **`types/` (1 file)** | `global.d.ts` | Window Lenis typing. |
| **`test-results/`** | `.last-run.json` + desktop & mobile `innvt-homepage.png` captures (748 KB) | Leftover local test artifacts (ignored in `.gitignore`, present on disk). |

---

## 3. Original Vision, Brand Ethos & What Was Actually Achieved

### 3.1 What Innvt Was Trying to Communicate (Authentic Core to Preserve)
Across `lib/site-content.ts`, `app/page.tsx`, `Hero.tsx`, and `docs/handover-analysis.md`, the original brand thesis is clear, distinctive, and worth preserving as Innvt's philosophical spine:

- **Core Mandate:** **Innvt — Build Beyond.** *"We build the tools, systems, and relationships that help life feel at home on Earth and beyond."*
- **Foundational Belief (Desert-Tree Quote):** *"When we plant a tree, plant it in a desert, not in a forest, then there is a meaning for the word 'shade'."* — Choosing hard, underserved, civilization-scale problems where real shelter and systems matter.
- **Compounding Four-Horizon Arc:** Practical products today (**Genesis**) earn trust, revenue, and operational strength → enabling foundational learning/economy/habitat/care systems (**Cultivation**) → enabling clean energy, agriculture, and frontier transport infrastructure (**Symbiosis**) → ultimately preparing humanity for responsible interplanetary and universal community (**Horizon**).
- **Founding Institutional Pillars (5 disciplines):** Execution/technology/legal leadership; Finance & capital discipline; Technology & experience design; Operations & systems execution; Sales, market & business development.
- **Honesty & Intellectual Integrity Rule:** Explicitly distinguish active products built today from planned systems and long-range research ambitions — never fabricate launches, scientific breakthroughs, partnerships, license grants, or contact addresses.

### 3.2 What Was Actually Achieved vs. Gaps / Stubs

| Area | Achieved (Working as of Oct 2, 2026) | Stubs, Placeholders & Major Gaps |
| --- | --- | --- |
| **Routes & Navigation** | 5 pages (`/`, `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`), `/api/health`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `404`/`error`/`global-error`, skip-link, `aria-current`. | **0 product portal routes**, **0 technology/substrate pages**, **0 About/Trust/Open-Source/Contact pages**. No Dark/Light theme toggle. |
| **Visual Journey** | 5 custom Three.js WebGL scenes (`QuantumField` → `CinematicAtom` → `MolecularNetwork` → `OrbitalHarmony` → `GalacticExpanse` + tree morph) + static SVG fallback (`?visual=static`, reduced motion, tier 0, context loss). | **Dark-only black + gold** (not Spatial Glassmorphism, no Light mode). Crude `IN` favicon instead of official `/Users/jp/Organization/Innvt/Logo/Innvt.png`. No official Figma file. |
| **Content & Products** | 18 cards distributed 9/4/3/2 in `lib/site-content.ts`, honest aspirational framing on speculative horizons. | **Completely out of sync with Innvt's real 2026 ecosystem.** Contains explicit placeholder (`Innvt Optics`), retired codenames (`Hestia`, `Yggdrasil`, `Innvt Sports`, `Innvt Drop`), and **omits all 4 core substrate layers and 9 canonical Umbrella products**. |
| **Deployment & Testing** | Multi-stage Docker standalone build, Nginx TLS/HTTP/bootstrap configs, Certbot reload watcher, Playwright + axe + WebGL pixel tests (reported 66 passed / 2 profile-skipped on Oct 2), GitHub Actions CI. | All external launch gates remain **Pending**: no public DNS/TLS deploy, no Certbot staging dry run, no real iOS Safari / Android Chrome smoke checks, no live Sentry test event, no external social-preview check, no `LICENSE`, no contact/security reporting channel. |

---

## 4. Technical, Structural, Security, SEO & Brand Debt Audit

### 4.1 Brand & Ecosystem Reconciliation Audit

- **Retired Organization Names Scan:** Full-repo grep (excluding `node_modules`/`.next`/`.git`) confirmed **0 occurrences** of retired organization product names previously superseded by the December 2026 canonical roster.
- **Older Mythological/Early Codenames Present in `lib/site-content.ts` (Must Reconcile):**

| Legacy Entry in `lib/site-content.ts` | Observed Description / Tagline | Canonical Dec 2026 Mapping / Disposition |
| --- | --- | --- |
| **Hestia** | *"Connecting generations. Uniting families."* (family trees, shared histories, events) | **Evolved into Palma** (exact canonical tagline). Retire `Hestia` codename; showcase **Palma**. |
| **Yggdrasil** | *"A global identity and genuine portfolio network"* (verified achievements, certificates, enterprise trust) | **Evolved into Folium** (*"Global ID & Genuine Portfolio — built on verified proof, not claims."*). Retire `Yggdrasil` codename; showcase **Folium**. |
| **Innvt Sports** | *"Achieve beyond your imagination."* (ISTC, competition operations, shooting championship) | **Evolved into Godha** (exact canonical tagline + external dojo connector partner **Puliyanmakkal Shotokan Karate**). Retire `Innvt Sports`; showcase **Godha**. |
| **Innvt Drop** | *"Calendar and messaging tools for Innvt operations"* | Conceptually realized in the product portfolio via **Tapal** (email & communications). Clarify/retire `Innvt Drop`. |
| **Innvt Optics** | *"A structured placeholder in the Genesis portfolio..."* | **Explicit placeholder** — remove from public showcase (confirm with Human). |
| **Dionysus**, **Innvt Education**, **Innvt Journey**, **Innvt Reminiscence** | Early event, research-publishing, travel, and memory explorations | **Human Decision (Q3):** Archive/move to Long-Range Explorations under Vision, or retire from Genesis active list. |

- **Missing Core Intelligence & OS Substrate (0% represented today):**
  1. **Ava Core** — Pure-Rust Metal & ARM64 NEON LLM/multimodal inference engine with 56+ certified offline specialist models and 5-zone `MemKernel`.
  2. **Ava** — Standalone Rust AI assistant + Firecrawl Rust engine, also delivered as compiled Rust library (`libava_mobile_ffi`) powering every Innvt product for both local and cloud AI.
  3. **Omega OS** — Offline-first, Jarvis-grade General Intelligence Operating System integrating Ava + Ava Core deeply while preserving rescue-plane isolation (`omega-sysd` / Golden Baseline / rollback armor).
  4. **Framework** — Shared Spatial Glassmorphism multi-device UI & platform runtime spanning desktop, mobile, tablet, foldables, wearables, spatial/XR, and web.
- **Missing Canonical Umbrella Products (0% represented today):**
  - **Tapal** (email), **Kanakkupilla** (personal wealth), **Aquavelle** (water/commerce), **Brahmand** (Category 3 real-physics AR/VR + 2D spatial metaverse & omniverse engine in pure Rust + `wgpu`/Metal + Ava), **Rashtreeya** (strictly non-partisan civic & political literacy), **Palma** (multi-generational family trees & stories), **Godha** (sports training centres, athlete development & championship platform + external dojo connector partner **Puliyanmakkal Shotokan Karate**), **Folium** (Global ID & Verified Genuine Portfolio), and **MinisterOfState** (Category 4 upcoming Bevy pure-Rust political/governance game).
  - **Canonical 5-Category Organization Taxonomy (`2026-12-29`):** (1) Applications & Shared Platform (`Framework`, `Tapal`, `Aquavelle`, `Kanakkupilla`, `Rashtreeya`, `Palma`, `Godha`, `Folium`), (2) Intelligence Substrate & OS (`Ava Core`, `Ava`, `Omega OS`), (3) Metaverse & Omniverse Engine (`Brahmand`), (4) Games & Game Engine (`MinistersOfState`), (5) Websites & Partner Portals (`InnvtWebsite`, `PuliyanmakkalShotokanKarate`).

### 4.2 Technical, Performance, Security, Accessibility & SEO Debt

| Category | Specific Finding (with File Reference) | Severity | Recommended Remediation |
| --- | --- | --- | --- |
| **Performance / Bundle** | `app/page.tsx` is `'use client'` and statically imports `Scene.tsx` (Three.js + R3F + postprocessing + 5 scenes ≈ 3,001 LOC) and `gsap`. Even reduced-motion, static-mode, and low-end mobile visitors download the heavy 3D JS chunk on first load. | **High** | Convert `app/page.tsx` to a Server Component shell; dynamically import any interactive 3D/shader canvas with `next/dynamic(..., { ssr: false })` gated behind capability + preference + viewport checks. |
| **Privacy / Network / CSP** | `lib/gpu-detection.ts` invokes `detect-gpu` which downloads benchmark JSON from **`https://unpkg.com`** at runtime, forcing `connect-src https://unpkg.com` in `deploy/nginx/security-headers.conf`. | **High** | Remove runtime third-party CDN benchmark dependency (use local heuristic/WebGL2 probe or bundled/self-hosted benchmark table) and drop `https://unpkg.com` from CSP `connect-src`. |
| **Design System / Theming** | `app/globals.css`, `app/layout.tsx`, and all DOM components hardcode `#000000` dark-only styling (`themeColor: '#000000'`). Zero Light Mode, zero Spatial Glassmorphism surface/elevation tokens, zero theme switcher. | **High** | Build full **Spatial Glassmorphism** semantic CSS token system supporting **Dark & Light modes** (`prefers-color-scheme` + user toggle, zero FOUC script, dual `themeColor` metadata) designed first in Phase 1 Figma. |
| **Brand Assets** | `public/icon.svg` uses a generic `IN` gold-circle monogram; `SiteHeader`/`Hero` have no mark; official emblem exists at `/Users/jp/Organization/Innvt/Logo/Innvt.png`. | **High** | Create clean vector SVG master of the official Innvt emblem during Phase 1 Figma, regenerate `icon-*.png`, `apple-icon.png`, and Spatial Glassmorphism OG previews (`1200×630`). |
| **Security Headers / CSP** | `deploy/nginx/security-headers.conf` uses `'unsafe-inline'` in `script-src` and `style-src` (documented compatibility CSP); `next.config.ts` lacks CSP header for non-Nginx previews; `SECURITY.md` lacks real reporting contact. | **Medium** | Evaluate nonce-based strict CSP for Next.js 16 SSR/dynamic routes (or hash-based CSP for static output), tighten `connect-src`, and populate verified security reporting channel once Human confirms Q7. |
| **SEO & Discoverability** | Good baseline (`robots.ts`, `sitemap.ts`, canonical URLs, PNG OG tags), but **zero Schema.org JSON-LD** (`Organization`, `WebSite`, `ItemList` / `SoftwareApplication` graph for umbrella products) and outdated Genesis meta descriptions mentioning legacy codenames. | **Medium** | Add structured JSON-LD graph (`Organization` + `WebSite` + flagship products/technologies) and update all page titles, descriptions, OG images, and sitemap entries to the Umbrella Hub routes. |
| **Accessibility** | Automated axe tests pass on current 5 routes, skip-link & `aria-current` work; however, `.site-header` static toggle uses full page reload (`<a href>`), contrast needs re-verification across **both Dark & Light Glassmorphism** surfaces, and `.canvas-container` / `.static-visual-fallback` are excluded from axe (correct for decorative layers, but text contrast over translucent glass requires explicit contrast audit). | **Medium** | Enforce WCAG 2.1 AA (`>= 4.5:1` body, `>= 3:1` large/UI controls) in both Dark & Light modes across all glass surfaces; ensure smooth non-reloading visual/theme controls; complete manual keyboard + 200% zoom + screen-reader + real iOS/Android verification. |
| **Scroll UX Complexity** | `SmoothScroll.tsx` + `useWheelSectionSnap.ts` + GSAP `ScrollTrigger` + custom history restoration creates non-standard desktop scroll mechanics that require ongoing Playwright edge-case scaffolding. | **Medium** | Simplify scroll behavior for the Umbrella Flagship Hub: standard native smooth scrolling by default across all pages, keeping optional subtle motion/parallax strictly CSS/scroll-timeline or lightweight client progressive enhancement that never hijacks wheel physics. |
| **Git & Repo Hygiene** | 35 modified + ~60 untracked files uncommitted on `v0.3.0`; stale `stash@{0}`; `.claude/settings.local.json` references extinct paths; `docs/handover-analysis.md` points to `/Users/jp/.codex/...`; empty `docs/archive/`; `test-results/` on disk; no `LICENSE`; no Antigravity IDE setup docs. | **Medium** | In Phase 2 pre-work: commit clean archival baseline of Oct 2 `v0.3.0` state (preserving history), retire `.claude/` legacy files, remove stale local artifacts, add `LICENSE` (after Q6), and standardize workflow docs on **Antigravity IDE**. |

---

## 5. Modernization & Innvt Umbrella Architecture Blueprint

### 5.1 Decision: Clean Architectural Evolution vs. Ground-Up Rebuild

| Dimension | Ground-Up Rewrite | **Recommended: Clean Modernization on Existing Next.js 16 Stack** |
| --- | --- | --- |
| **Runtime & Framework** | Re-scaffold Next.js / Astro / Vite from zero | **Keep** Next.js 16.3.8 (App Router), React 19.2.4, TypeScript 5.9, Tailwind CSS 4.2 — already current & strict-typed. |
| **Deployment & Ops** | Re-engineer container, Nginx, TLS, health checks | **Keep** proven multi-stage standalone Dockerfile, Nginx dynamic DNS resolver, security headers snippet, Certbot reload watcher, and GitHub Actions CI. |
| **Quality & E2E Harness** | Rewrite Playwright + axe + stack smoke checks | **Keep & evolve** Playwright + axe + `check-local-stack.mjs`, shifting to targeted wave tests and full pre-release regression per Organization Targeted Testing Policy. |
| **Visual System & UI** | Redesign from scratch | **Clean Rebuild** in Phase 1 Figma → Phase 2 code: Spatial Glassmorphism (Dark & Light modes), official Innvt emblem, reusable glass card/nav/portal primitives. |
| **Information Architecture & Content** | Redesign from scratch | **Clean Rebuild** of `lib/site-content.ts` (modularized under `lib/content/`) into the **Innvt Umbrella Flagship Hub** uniting Vision + Technology Substrate + Product Portfolio. |
| **3D / Visual Layer** | Drop or rebuild | **Refactor & Decouple** behind `next/dynamic(..., { ssr: false })` + zero-CDN capability check, harmonized with Spatial Glassmorphism (final visual scope decided in Q2 & Phase 1 Figma). |

**Verdict:** Keeping the Next.js 16 + Tailwind 4 + Docker/Nginx + Playwright backbone while cleanly redesigning the **Figma UI, Spatial Glassmorphism design system, content architecture, and client bundle boundary** delivers the highest velocity, lowest risk, and zero wasted DevOps rework.

### 5.2 Innvt Umbrella Flagship Hub — Target Information Architecture

The modernized Innvt Website serves strictly as **Innvt's Official Flagship Corporate & Umbrella Hub** — telling the overarching **Build Beyond** story, anchoring the shared **Intelligence & OS Substrate**, and routing visitors seamlessly into each **independent product brand portal** without duplicating or diluting each product's own identity or store/web presence.

```text
innvt.com (Innvt — Build Beyond · Umbrella Flagship Hub)
├── /                       Flagship Home: Hero (Official Emblem + Build Beyond),
│                           Core Thesis & Desert-Tree Ethos, Intelligence/OS Substrate Strip,
│                           Umbrella Product Portfolio Constellation, 4-Horizon Arc,
│                           Open-Source & Local-First Principles, Footer
├── /technology             Core Intelligence & OS Substrate Hub
│   ├── #ava-core             Ava Core (56+ certified offline specialist models + 5-zone MemKernel)
│   ├── #ava                  Ava (Standalone Rust AI assistant + Firecrawl Rust engine + compiled FFI library)
│   ├── #omega-os             Omega OS (Offline-first Jarvis-grade General Intelligence OS)
│   └── #framework            Framework (Shared Spatial Glassmorphism multi-device runtime)
├── /products               Umbrella Product Portfolio Directory (Multi-Brand Aware)
│   ├── Tapal                 Email & communications
│   ├── Kanakkupilla          Personal wealth & financial clarity
│   ├── Aquavelle             Water & commerce
│   ├── Brahmand              Real-physics AR/VR + 2D spatial metaverse & omniverse engine (Pure Rust + wgpu/Metal + Ava)
│   ├── Rashtreeya            Strictly non-partisan civic & political literacy
│   ├── Palma                 Multi-generational family trees, stories & gatherings
│   ├── Godha                 Sports training centres, athlete development & championships
│   │                         (+ external dojo connector partner: Puliyanmakkal Shotokan Karate)
│   ├── Folium                Global ID & Verified Genuine Portfolio
│   └── MinisterOfState       Upcoming Rust political & governance simulation game
├── /vision                 The Four-Horizon "Build Beyond" Master Vision
│   ├── /genesis              Phase 1 — Practical products & institutional foundation (preserved URL)
│   ├── /cultivation          Phase 2 — Foundational systems: Vidya, Economy, Habitat, Care (preserved URL)
│   ├── /symbiosis            Phase 3 — Deep infrastructure: Transit, Energy, Agri (preserved URL)
│   └── /horizon              Phase 4 — Beyond the frontier: Expansion, Commune (preserved URL)
├── /about                  Organization, Founding Disciplines, Principles (Local-First, Privacy, Open Interop)
├── /trust                  Privacy, Local-First Guarantees, Security Policy & Open-Source Posture
├── /contact                Verified Public Contact & Contribution Channels (gated on Q6/Q7 — never invented)
└── System / Discovery      /api/health, /robots.txt, /sitemap.xml, /manifest.webmanifest
```

#### Multi-Brand Umbrella Governance Rules
1. **Respect Brand Sovereignty:** Each product (`Tapal`, `Kanakkupilla`, `Aquavelle`, `Brahmand`, `Rashtreeya`, `Palma`, `Godha`, `Folium`, `MinisterOfState`) retains its **own accent token, brand tagline, independent product website/store links, and authentic domain story** on its Umbrella card/spotlight — presented inside Innvt's unifying Spatial Glassmorphism frame without forcing homogeneous copy or overriding product-specific websites.
2. **Clear Substrate-to-Product Architecture Story:** Visually show how **Ava Core** (`MemKernel` + 56+ specialist models) powers **Ava** (Rust AI engine), which embeds deeply into **Omega OS** (Team 2) and delivers compiled Rust local+cloud AI through **Framework** to all Team 1 products — making Innvt's vertical technical moat unmistakable to engineers, partners, and users.
3. **Honest Status Labeling:** Every substrate pillar and product carries an accurate, human-approved public lifecycle badge (e.g., `Active Development`, `Preview`, `Upcoming`, `Long-Range Research`) — never exaggerating release availability.
4. **URL & Narrative Continuity:** Retaining `/genesis`, `/cultivation`, `/symbiosis`, and `/horizon` (linked from `/vision` and homepage) ensures zero broken bookmarks or links from earlier `v0.3.0` work while cleanly modernizing Genesis content to reflect Innvt's real products.

### 5.3 Visual Identity & Spatial Glassmorphism Alignment (Phase 1 Figma Target)

- **Dual-Mode Spatial Glassmorphism (Mandatory):**
  - **Dark Mode (Flagship Default / System-Respecting):** Deep cosmic obsidian base (`#07080D`–`#0B0D14`), translucent frosted glass panels (`backdrop-filter: blur(...)`, luminous hairline borders, subtle violet/champagne ambient illumination harmonized with the official Innvt emblem), crisp high-contrast foreground typography.
  - **Light Mode (First-Class Citizen):** Frosted pearl/alabaster atmospheric base (`#F6F7FB`–`#FFFFFF`), translucent milk-glass surfaces with soft elevation shadows, crisp charcoal ink typography (`>= 4.5:1` WCAG AA contrast), refined metallic/violet-gold accents.
- **Official Brand Mark:** Vectorize `/Users/jp/Organization/Innvt/Logo/Innvt.png` cleanly for SVG header lockup, favicon, Apple touch icon, PWA icons (`192px`/`512px`), and `1200×630` Open Graph cards.
- **Responsive Breakpoints:** Native desktop (`1440px`), tablet (`768px`), and mobile (`390px`), plus short/narrow (`320×480`) and 200% zoom resilience.
- **Reduced Motion & Zero-WebGL First:** All Spatial Glassmorphism surfaces, ambient lighting, and page layouts look complete and refined with pure HTML/CSS before any optional decorative WebGL/shader enhancement loads.

---

## 6. Phased Execution Roadmap

| Phase | Gate & Mode | Concrete Deliverables | Exit Criteria |
| --- | --- | --- | --- |
| **Phase 0: Forensic Audit & Blueprint** *(Current)* | Zero-Build, Non-Destructive | Complete inventory, forensic audit, Umbrella Hub architecture plan (`docs/PHASE0-FORENSIC-AUDIT-AND-MODERNIZATION-PLAN.md`), canonical `CHECKLIST.md`, Human Q1–Q8 decisions package. | Coordinator review & Human approval of Q1–Q8 + Phase 1 authorization. |
| **Phase 1: Official Figma Design** | Design Only (Official Figma MCP `use_figma` + `figma-use`, zero built-in AI) | Create official **Innvt Website** Figma file in `INNVT · Product Design` (`project 581278702`); 8-page schema; Spatial Glassmorphism design tokens & component library (Dark + Light); vectorized official Innvt logo; Desktop/Tablet/Mobile screens for Home, Technology, Products, Vision/Phases, About/Trust; interactive prototypes; WCAG AA contrast check; `Pending` tags outside screen bounds. | Coordinator QA verification + Direct **Human Approval** of Phase 1 Figma screens (`Approved` tag). |
| **Phase 2: Modernization & Implementation** | Build-Slot Gated (`max 2` org-wide), Targeted Testing | 1. Safely commit archival `v0.3.0` snapshot & clean `.claude/` debt.<br>2. Implement Spatial Glassmorphism Dark/Light token system + theme switcher + vectorized logo.<br>3. Refactor homepage to Server Component + lazy-loaded optional visual canvas; remove `unpkg.com` `detect-gpu` CDN call.<br>4. Build modular `lib/content/` data layer & Umbrella Hub routes (`/`, `/technology`, `/products`, `/vision`, `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`, `/about`, `/trust`, `/contact` per Q6/Q7).<br>5. Add Schema.org JSON-LD, updated OG/icon PNGs, and Antigravity IDE dev docs.<br>6. Run targeted Playwright/axe/lint/type-check verification per wave. | All Phase 2 features implemented, Figma-fidelity checked, targeted tests passing (`Completed` tag pending release gate). |
| **Phase 3: Pre-Release QA, SEO, Performance & Deployment** | Build-Slot Gated, Full Unfiltered Regression Sweep | 1. Full unfiltered `npm run test:production` + `npm audit --audit-level=moderate`.<br>2. Lighthouse / Core Web Vitals verification (LCP, CLS, INP, a11y, SEO).<br>3. Local Docker + Nginx full-stack smoke check (`deploy/check-local-stack.mjs`).<br>4. Real iOS Safari & Android Chrome smoke checks.<br>5. Production Ubuntu VM DNS/HTTPS/Certbot dry-run + live Sentry + external OG preview validation.<br>6. Promote approved verified features to `Published`. | All release gates recorded with real evidence; live public launch at canonical domain. |

---

## 7. Key Decisions Required from Human (via Coordinator)

To keep Phase 1 Figma design and Phase 2 implementation 100% aligned with Innvt's leadership vision, please confirm the following decisions:

1. **Q1 — Canonical Domain & Hosting Target:** Confirm `https://innvt.com` (with `www.innvt.com` → apex redirect) as primary domain, confirm whether product portal links will point to subdomains (e.g., `<product>.innvt.com`) or dedicated domains, and confirm hosting on the existing Ubuntu VM Docker/Nginx stack (or alternative edge/CDN host).
2. **Q2 — Brand Emblem & Visual Hero Direction:**
   - Confirm adopting the official sculptural emblem (`/Users/jp/Organization/Innvt/Logo/Innvt.png`, vectorized to clean SVG) as the website's primary mark inside Innvt's **Spatial Glassmorphism** design system (Dark & Light modes).
   - Confirm visual direction for the homepage hero/background:
     - **Option A (Recommended):** Lightweight Spatial Glassmorphism atmospheric hero by default + **lazy-loaded, opt-in/progressive modernized Build Beyond ambient WebGL canvas** (retaining the iconic cosmic/quantum brand signature with zero initial-load penalty for mobile/static/reduced-motion users).
     - **Option B:** Pure CSS/SVG Spatial Glassmorphism ambient surfaces with no Three.js runtime (smallest bundle, fastest LCP).
3. **Q3 — Disposition of Legacy Genesis Explorations:** Confirm mapping `Hestia` → **Palma**, `Yggdrasil` → **Folium**, `Innvt Sports` → **Godha**, and `Innvt Drop` → **Tapal**, removing explicit placeholder `Innvt Optics`, and confirm whether `Dionysus`, `Innvt Education`, `Innvt Journey`, and `Innvt Reminiscence` should be archived/moved under `/vision` (Future Explorations) or removed from public copy.
4. **Q4 — Legacy Phase Routes (`/genesis`, `/cultivation`, `/symbiosis`, `/horizon`):** Confirm **keeping** all four phase routes linked from `/vision` (Recommended — preserves URL continuity and Innvt's distinctive 4-horizon narrative) vs. consolidating into `/vision` with 301 redirects.
5. **Q5 — Public Status Badges & External Links for the Portfolio:** Confirm the public status label to display for each substrate pillar (`Ava Core`, `Ava`, `Omega OS`, `Framework`) and each of the 9 Umbrella products (`Tapal`, `Kanakkupilla`, `Aquavelle`, `Brahmand`, `Rashtreeya`, `Palma`, `Godha` [+ `Puliyanmakkal Shotokan Karate` partner], `Folium`, `MinisterOfState`), plus any live URLs/GitHub links ready to publish.
6. **Q6 — Source License & GitHub Repository Identity:** Confirm source license (e.g., MIT, Apache-2.0, AGPL-3.0, or source-available/proprietary) and whether GitHub remote remains `innvt/Innvt` or moves to `innvt/website`.
7. **Q7 — Verified Public Contact & Private Security/Conduct Channels:** Supply real public contact address/URL and private security/conduct reporting channel (no addresses will be invented).
8. **Q8 — Phase 1 Official Figma File Creation:** Authorize creating a dedicated **Innvt Website** Figma file inside `INNVT · Product Design` (`team::1134005579275491922` / project `581278702`) for Phase 1 design before any Phase 2 code edits begin.
