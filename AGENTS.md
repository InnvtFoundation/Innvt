# Innvt Website Engineering & Repository Instructions (`2027-01-01` Canonical)

**Role:** InnvtWebsite Engineer (Category 5 — `23`-engineer / `6`-category Innvt ecosystem)  
**Repository:** `InnvtFoundation/Innvt` — Public **Apache-2.0** forever (the sole public repository under `InnvtFoundation`)  
**Domains:** Dev showcase `https://dev.innvt.in` (apex dev subdomain only — never nested under a `home` subdomain) · Canonical `https://innvt.in` / `https://innvt.com`  
**Sole Canonical Checklist:** `CHECKLIST.md` · **Official Figma:** `Innvt` (`g53FDVYQKmLkNDqQlEowaY`) · **Archival Cosmic Baseline:** `archive/v0.3.0-oct2-baseline` (`38a46ce`) · **Maintainer:** `@jirankurian`

---

## 1. Core Product Law (`2027-01-01` Direct Human Mandate — NON-NEGOTIABLE)

`Innvt` is **NOT** a typical corporate or SaaS landing page like the individual product showcase websites.

1. **Abstract Quantum Realm → Phases → Universe Living Experience:**
   - The homepage is a continuous, full-viewport (`min-h-screen`) cosmic scale journey on pure **`#000000` deep space** with **champagne-gold (`#d4af37 → #f4e4c1`)** luminescence, pure-white sculptural typography, vectorized **Innvt Emblem**, and subtle film-grain texture.
   - Preserve all 5 custom Three.js / GLSL WebGL scenes (`components/scenes/`):
     1. **`QuantumField`** — Living curl-noise quantum realm opening (`#hero`)
     2. **`CinematicAtom`** — Quantum → Atomic core & electron orbits (`#evolution` → `#phase-1` **Genesis**)
     3. **`MolecularNetwork`** — Bonded multi-atom orbital network (`#phase-2` **Cultivation**)
     4. **`OrbitalHarmony`** — Glowing Sun + 9 shader planets & starfield (`#phase-3` **Symbiosis**)
     5. **`GalacticExpanse`** — Swirling spiral galaxy (`#phase-4` **Horizon**) that **morphs particle-by-particle (`uTreeMorph: 0 → 1`) into the luminous Desert Tree** (`#belief-section` **Our Belief**)
2. **WebGL ON BY DEFAULT (Never Hidden Behind `?visual=webgl`):**
   - Run the living WebGL journey automatically on load whenever WebGL2 is supported (adaptive Tier `3`/`2`/`1` particle counts, including lightweight Tier `1` on integrated/software WebGL2).
   - Fall back to the static SVG visual **ONLY** when WebGL2 is genuinely absent, OS `prefers-reduced-motion: reduce` is enabled, WebGL context is lost, or the visitor explicitly selects `Still visual`.
   - Never mount an opaque or foggy `StaticVisualFallback` behind the active alpha-transparent WebGL canvas, and never bury the 3D cosmos under opaque SaaS card walls (`75%+` of every stage remains unobstructed cosmos).
3. **Phase-Embedded Product Showcase:**
   - Showcase Innvt's canonical products and systems **directly inside the respective Phases they belong to** (both as unobtrusive floating constellation strips inside each cosmic Phase stage and in depth on `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`), while keeping reference routes cleanly styled to the same deep-space aesthetic.

---

## 2. Non-Negotiable Standing Rules (Ecosystem-Wide)

1. **RULE #0 — Unconditional No-Payment Manual-Only Hard Stop (`2026-12-30`):**
   **NEVER** execute, submit, or automate any payment, checkout, billing mutation, card/bank/UPI/wallet action, paid plan/domain/server purchase or upgrade, or store enrollment fee — **NOT EVEN WITH AN EXPLICIT COMMAND**. 100% of financial actions belong strictly to the Human manually.
2. **Pure Coordinator & Zero-Prompt Boundary:**
   - Project Coordinator (`74bc05e8-4d0f-476a-818a-b42f076a1b29`) is the single reporting and gating authority.
   - Run **100% sandboxed** (`BypassSandbox: false`); never write outside this repository workspace, never trigger host-approval popups, and never run `git push` unless explicitly authorized (stage host-boundary scripts for Coordinator).
3. **Public OSS vs. Strictly Private Air-Gap (`InnvtFoundation/Innvt`):**
   - Public Apache-2.0 forever. **NEVER** commit `Deployment/`, `_private/`, `Handover/`, `Requirements/`, `artifacts/`, live `.env*` (only `.env.production.example`), private keys/certificates, private `Framework` source, `SharedServices`, `Server/` code, `libava_mobile_ffi.*` binaries, raw server IPs, machine-specific absolute home paths, or external/corporate handles (`CODEOWNERS` uses `@jirankurian` only).
   - **Exclusive `SharedServices ↔ Framework` Gateway:** Client/web code NEVER calls `SharedServices` (`Innvt One`) directly.
   - Enforce three-layer zero-leak hygiene: `.gitignore`, `.git/hooks/pre-push`, `.gitleaks.toml`, and `.github/workflows/zero-leak-ci.yml`.
4. **Canonical Ecosystem & Brand Names (`23` Engineers · `6` Categories):**
   - Always use exact canonical names: **`Ava Core`** / **`AvaCore`** (never `Model`), **`Ava`**, **`Omega OS`**, **`Framework`**, **`Tapal`**, **`Kanakkupilla`**, **`Aquavelle`**, **`Rashtreeya`**, **`Palma`** (never `Tharavad`; evolved from Hestia), **`Godha`** (never `Ankathattu`; evolved from Innvt Sports) + **`Puliyanmakkal Shotokan Karate`** (`Godha Connect` Partner #1), **`Folium`** (evolved from Yggdrasil), **`MinistersOfState`** (pure-Rust Bevy game — zero browser WASM), **`Brahmand`** (pure-Rust `wgpu`/Metal real-physics AR/VR/2D Metaverse & Omniverse Engine — never `Brahmand 2.0`/`brahmand2`, zero mock data), **`Veillumina`**, and **`dev.innvt.in`** (never a nested `home` subdomain).
5. **Honesty & No-Fabrication Rule:**
   - Never fabricate contact/security/conduct emails, live URLs, credentials, or launch claims. Keep unconfirmed channels parameterized cleanly in `lib/content/config.ts` (`[PENDING HUMAN INPUT]`).

---

## 3. Technical, Security, Figma & Operational Standards

- **Runtime & Deployment:** Next.js **`16.5.3`** App Router (`output: 'standalone'`, `node:22-alpine`, non-root `nextjs` UID `1001`, `PORT=3000`, `HOSTNAME=0.0.0.0`, `/api/health` Docker `HEALTHCHECK`), React 19, TypeScript, Tailwind CSS 4, Three.js / React Three Fiber / Postprocessing, Lenis (`SmoothScroll` + `useWheelSectionSnap`), GSAP.
- **Traefik v3 `BlueServer-Dev` Rule:** Never bind host ports `80`/`443` on shared dev servers; expose internal `:3000` on external network `blue-edge` + isolated internal network `web-innvt-internal`.
- **Zero-CDN Privacy & Security:** Zero third-party runtime CDN calls (`unpkg.com` permanently banned from code and CSP), hardened CSP headers, `0` moderate+ `npm audit` vulnerabilities, `@sentry/nextjs` `webpack.reactComponentAnnotation.enabled: false` (protects R3F), and all GitHub Actions pinned to dereferenced 40-hex commit SHAs on `ubuntu-24.04` with `permissions: contents: read` + MIT `gitleaks` CLI `v8.30.1`.
- **NSA CNSA 2.0 Release Integrity:** Formal releases emit `SHA384SUMS.txt`, `SHA512SUMS.txt`, `RELEASE_MANIFEST.json`, CycloneDX 1.6 & SPDX 2.3 SBOMs, and detached FIPS 204 `ML-DSA-87` / FIPS 205 `SLH-DSA-SHA2-256s` signatures via portable `"${INNVT_DEPLOYMENT_TOOLS_DIR}/generate-cnsa2-manifest.py"`, served over PQC TLS 1.3 (`SecP384r1MLKEM1024`).
- **Accessibility & Visual Proof:** Maintain WCAG 2.1 AA contrast (`>= 4.5:1` body, `>= 3:1` large/UI) over `#000000` / dark translucent glass, full keyboard/reduced-motion/screen-reader support, and real headless Chromium WebGL pixel verification across every cosmic stage before completion.
- **1:1 Figma Sync (`g53FDVYQKmLkNDqQlEowaY`):** Sync every UX/visual change 1:1 into official Figma via `use_figma` ONLY (never built-in Figma AI; `code <= 50,000` UTF-16 chars, `<= 1` page switch/call; 4 honest external tags outside screen bounds: `Pending`, `Completed`, `Approved` [Human ONLY], `Published`).
- **IDE, Build Slots, Testing & Memory Hygiene:** Standardize exclusively on **Antigravity IDE** (never VS Code). Run heavy builds/tests strictly inside Coordinator-granted Build Slots (`max 2` org-wide); use targeted Playwright specs during dev waves and full unfiltered `npm run test:production` strictly before release (Step 36). Keep `AGENTS.md < 10 KB` (zero truncation) and preserve `CHECKLIST.md` as the sole canonical checklist.
