# Innvt Website — Phase 1 Umbrella Content Schema, IA & Spatial Glassmorphism Design Specification

- **Product:** Innvt Website (`innvt-website`) — Official Flagship Corporate & Umbrella Hub of **Innvt**
- **Repository Root:** `/Users/jp/Organization/Innvt/Repositories/Home`
- **Git Branches:**
  - `archive/v0.3.0-oct2-baseline` (`38a46ce`) — Immutable archival snapshot preserving 100% of October 2, 2026 `v0.3.0` work.
  - `phase1/umbrella-design-spec` — Active Phase 1 zero-build documentation, vector emblem, and Figma design tracking branch.
- **Official Vector Emblem Master:** [`docs/assets/innvt-emblem.svg`](assets/innvt-emblem.svg) *(vectorized from `/Users/jp/Organization/Innvt/Logo/Innvt.png` — ready for Phase 2 adoption into `public/`)*
- **Canonical Checklist:** [`CHECKLIST.md`](../CHECKLIST.md)
- **Standard IDE:** Antigravity IDE
- **Approved Architecture Decisions (`2026-12-28 17:30 IST`):** `IW-Q1`–`IW-Q8` approved (Clean Architectural Evolution on Next.js 16 + React 19 + Tailwind CSS 4 + Docker/Nginx; Option A Spatial Glassmorphism Dark & Light + lazy-loaded ambient WebGL + zero `unpkg.com` fetch; `/genesis`, `/cultivation`, `/symbiosis`, `/horizon` preserved under `/vision`; parameterized `[PENDING HUMAN INPUT]` factual config schema; official Figma file in `INNVT · Product Design`, project `581278702`).

---

## 1. Corporate Visual Identity — Refined Spatial Glassmorphism (Dark & Light)

To serve cleanly as **Innvt's Corporate Umbrella Hub** without visually colliding with any of the 9 independent product brands, Innvt uses a **neutral architectural Obsidian / Alabaster frosted glass canvas** elevated by a **Champagne-Platinum** corporate accent and a delicate **Emblem Violet** prism edge drawn directly from the official sculptural Innvt emblem.

### 1.1 Semantic Color Variables (Figma Collection: `Semantic` — Modes: `Dark`, `Light`)

| Variable Name | Dark Mode | Light Mode | CSS Variable Syntax | Scope / WCAG Notes |
| --- | --- | --- | --- | --- |
| `surface/canvas` | `#07080D` | `#F4F6FA` | `var(--surface-canvas)` | `FRAME_FILL` — Deep obsidian / cool alabaster base |
| `surface/canvas-elevated` | `#0E111B` | `#FFFFFF` | `var(--surface-canvas-elevated)` | `FRAME_FILL` — Elevated section & footer ground |
| `surface/glass-primary` | `#121624` (`72%`) | `#FFFFFF` (`78%`) | `var(--surface-glass-primary)` | `FRAME_FILL` — Primary frosted glass panels (`blur 24px`) |
| `surface/glass-secondary` | `#1A2033` (`56%`) | `#EEF2F8` (`72%`) | `var(--surface-glass-secondary)` | `FRAME_FILL` — Nested glass pills, chips & stat tiles (`blur 16px`) |
| `surface/glass-nav` | `#0B0E17` (`82%`) | `#F8FAFC` (`84%`) | `var(--surface-glass-nav)` | `FRAME_FILL` — Sticky top bar frosted backdrop (`blur 20px`) |
| `border/glass-subtle` | `#FFFFFF` (`12%`) | `#0F172A` (`10%`) | `var(--border-glass-subtle)` | `STROKE_COLOR` — Hairline luminous glass perimeter |
| `border/glass-strong` | `#D4AF37` (`38%`) | `#8A6B1E` (`32%`) | `var(--border-glass-strong)` | `STROKE_COLOR` — Active/featured card & focus border |
| `text/primary` | `#F8FAFC` | `#0B0F1A` | `var(--text-primary)` | `TEXT_FILL` — `> 15:1` contrast on canvas & glass |
| `text/secondary` | `#C7CFDF` | `#334155` | `var(--text-secondary)` | `TEXT_FILL` — `> 8.5:1` contrast (WCAG AAA) |
| `text/muted` | `#8F9AB2` | `#526078` | `var(--text-muted)` | `TEXT_FILL` — `> 5.2:1` contrast (WCAG AA+) |
| `accent/corporate-gold` | `#E0BE58` | `#8A6B1E` | `var(--accent-corporate-gold)` | `TEXT_FILL`, `SHAPE_FILL`, `STROKE_COLOR` — Champagne-Platinum primary accent (`>= 4.9:1` on Light, `>= 10.5:1` on Dark) |
| `accent/corporate-platinum` | `#D8DFEE` | `#3B445C` | `var(--accent-corporate-platinum)` | `TEXT_FILL`, `SHAPE_FILL` — Brushed platinum secondary corporate accent |
| `accent/prism-violet` | `#9D82FF` | `#5B3FD1` | `var(--accent-prism-violet)` | `TEXT_FILL`, `STROKE_COLOR`, `SHAPE_FILL` — Emblem prism accent |
| `status/active` | `#34D399` | `#047857` | `var(--status-active)` | `TEXT_FILL`, `SHAPE_FILL` — Active Development badge |
| `status/preview` | `#60A5FA` | `#1D4ED8` | `var(--status-preview)` | `TEXT_FILL`, `SHAPE_FILL` — Internal Preview / Research badge |
| `status/upcoming` | `#FBBF24` | `#B45309` | `var(--status-upcoming)` | `TEXT_FILL`, `SHAPE_FILL` — Upcoming / Horizon badge |

### 1.2 Metrics & Layout Variables (Figma Collection: `Metrics` — Mode: `Default`)

| Variable Name | Value | CSS Variable Syntax | Scope |
| --- | --- | --- | --- |
| `space/xs` | `8px` | `var(--space-xs)` | `GAP` |
| `space/sm` | `12px` | `var(--space-sm)` | `GAP` |
| `space/md` | `16px` | `var(--space-md)` | `GAP` |
| `space/lg` | `24px` | `var(--space-lg)` | `GAP` |
| `space/xl` | `32px` | `var(--space-xl)` | `GAP` |
| `space/2xl` | `48px` | `var(--space-2xl)` | `GAP` |
| `space/section` | `80px` | `var(--space-section)` | `GAP` |
| `radius/sm` | `10px` | `var(--radius-sm)` | `CORNER_RADIUS` |
| `radius/md` | `16px` | `var(--radius-md)` | `CORNER_RADIUS` |
| `radius/lg` | `24px` | `var(--radius-lg)` | `CORNER_RADIUS` |
| `radius/pill` | `999px` | `var(--radius-pill)` | `CORNER_RADIUS` |
| `container/max-width` | `1280px` | `var(--container-max-width)` | `WIDTH_HEIGHT` |

### 1.3 Typography Ramp (`Geist Sans` + `Geist Mono` in code; `Inter` / `JetBrains Mono` or available Figma system match verified via `listAvailableFontsAsync`)

- **Display / Hero (`H1`):** `64px` Desktop / `48px` Tablet / `36px` Mobile, Bold, Line-height `1.08`, Tracking `-0.03em`.
- **Section Heading (`H2`):** `40px` Desktop / `32px` Tablet / `26px` Mobile, Bold, Line-height `1.15`, Tracking `-0.025em`.
- **Card / Subsection Heading (`H3`):** `22px`–`24px`, Semi Bold, Line-height `1.25`, Tracking `-0.015em`.
- **Body Large:** `18px`–`20px`, Regular, Line-height `1.6`.
- **Body Default:** `15px`–`16px`, Regular, Line-height `1.6`.
- **Kicker / Monospace Label:** `12px`, Medium/Semi Bold, Uppercase, Tracking `+0.10em`.

---

## 2. Parameterized Factual Configuration Schema (`[PENDING HUMAN INPUT]`)

Phase 2 will store all external factual/legal settings in a single strictly typed module (`lib/content/config.ts`) so zero unverified URLs, emails, or license claims are ever hardcoded across components:

```ts
export interface InnvtSiteConfig {
  canonicalSiteUrl: string;                 // Confirmed: "https://innvt.com" (build-time NEXT_PUBLIC_SITE_URL)
  alternateHost: string;                    // Confirmed: "www.innvt.com" -> 301 redirect to apex
  hostingTarget: string;                    // Confirmed baseline: Ubuntu VM Docker + Nginx + Certbot (or CDN override)
  sourceLicense: string;                    // Confirmed 2026-12-30: "Apache-2.0"
  githubOrgUrl: string;                     // Confirmed 2026-12-30: "https://github.com/InnvtFoundation"
  websiteRepoUrl: string;                   // Confirmed 2026-12-30: "https://github.com/InnvtFoundation/Innvt"
  publicContactChannel: string;             // "[PENDING HUMAN INPUT]" (never fabricated)
  privateSecurityChannel: string;           // "[PENDING HUMAN INPUT]" (never fabricated)
  conductReportingChannel: string;          // "[PENDING HUMAN INPUT]" (never fabricated)
  productPortalUrls: Record<ProductSlug, string | null>; // null -> renders honest "Portal link pending" state
}
```

---

## 3. Core Intelligence & OS Substrate Schema (`/technology`)

Innvt's architectural moat is a unified, local-first Rust intelligence and spatial multi-device stack shared across the entire ecosystem:

| # | Pillar | Role & Architectural Scope | Key Capabilities | Lifecycle Tag | Accent Token |
| --- | --- | --- | --- | --- | --- |
| 1 | **Ava Core** | Pure-Rust LLM & multimodal inference engine ("the brain") | **56+ certified offline specialist models** (26 categories, Layer-27 composites, Indic specialists) + **5-zone `MemKernel`** memory architecture + Metal & ARM64 NEON native inference (`ava-core-embed`, `ava-core-llm`, `ava-core-mlx`, `ava-core-engine`, `ava-core-cli`). | `Active Development` | Prism Violet (`#9D82FF` / `#5B3FD1`) |
| 2 | **Ava** | Standalone Rust AI assistant & shared compiled FFI intelligence library | Powered by **Ava Core**, includes clean-room native **Rust Firecrawl engine**, and compiles `libava_mobile_ffi` consumed via Framework for **both local offline and cloud AI** across all Team 1 products. | `Active Development` | Ava Violet (`#A855F7` / `#7C3AED`, `var(--brand-ava)`) |
| 3 | **Omega OS** | Offline-first, Jarvis-grade General Intelligence Operating System | Embeds **Ava + Ava Core + MemKernel + air-gap-gated Firecrawl** deeply at the OS intelligence backbone while preserving strict rescue-plane isolation (`omega-sysd.service` zero AI crates, 6 untouchable rescue units, A/B NVMe `0xf416`, Golden Baseline, 180s rollback armor). | `Active Development` | Sapphire Blue (`#3B82F6` / `#1D4ED8`, `var(--brand-omega)`) |
| 4 | **Framework** | Shared Spatial Glassmorphism multi-device runtime | Implements shared foundations once across Desktop, Mobile, Tablet, Foldables, Watch, Spatial/XR & Web (`InnvtSpatialShell`, `Innvt.Framework.AI.Abstractions`, `Innvt.Framework.AI.Ava`), enabling thin product customization with consistent premium Glass Light & Dark ergonomics. | `Active Development` | Platinum Slate (`#D8DFEE` / `#3B445C`) |

---

## 4. Canonical Umbrella Product Portfolio Schema (`/products`)

Every product below keeps its **sovereign brand identity, tagline, collision-free brand accent, and independent product portal/store presence**. Innvt Website introduces each brand faithfully and routes visitors outward once portal URLs are supplied (`[PENDING HUMAN INPUT]`):

| # | Canonical Brand | Category | Authentic Tagline / Positioning | Brand Accent (Dark / Light) | Architecture Stack | Honest Status | Legacy Mapping |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tapal** | Communication | Local-first, private email & communications built for speed, clarity, and user control. | Coral (`#FF6B57` / `#D94432`) | Framework + Ava FFI | `Active Development` | Supersedes early `Innvt Drop` comms concept |
| 2 | **Kanakkupilla** | Personal Wealth | Private, local-first personal finance, ledger clarity, and wealth stewardship. | Sovereign Gold (`#F5B318` / `#B87A00`) | Framework + Ava FFI | `Active Development` | New active flagship |
| 3 | **Aquavelle** | Water & Commerce | Clean hydration commerce, operational logistics, and sustainable water delivery. | Aqua-Cyan (`#56D6EC` / `#0E7490`) | Framework + Ava FFI | `Active Development` | New active flagship |
| 4 | **Brahmand** | Metaverse & Omniverse Engine (Cat. 3) | Real-Physics AR/VR + 2D Spatial Metaverse & Omniverse Engine — starting with a 1:1 true-scale photorealistic live Solar System (NASA/JPL `DE440`, live `IAS15 + 1PN GR`, zero mocks) scaling across the Milky Way, extragalactic cosmos, deep time & AR Earth Time-Window across desktops, mobile, Apple Vision Pro, Android XR/Google Glasses & Meta Quest/Glasses. | Luminous Sage Green (`#34D399` / `#047857` WCAG-verified; canonical `#7FD96B` / `#2E6F2B`) | Pure Rust + `wgpu`/Metal + Ava (`Ava Core` + `MemKernel`) | `Active Development` | Category 3 Engine |
| 5 | **Rashtreeya** | Civic Literacy | Strictly non-partisan civic & political literacy — India's 22 scheduled languages first, scaling globally. | Indian Tricolour Civic (`#FF9933` / `#C85A00` + `#132B75` + `#138808`) | Framework + Ava FFI + MemKernel | `Active Development` | New active flagship |
| 6 | **Palma** | Family & Heritage | *"Connecting Generations. Uniting Families."* — Local-first multi-generational family trees, stories, ancestral roots, milestones & gatherings. | Heritage Nilavilakku Maroon (`#E05263` / `#9B1D34`) | Framework + Ava FFI + MemKernel | `Active Development` | Evolves earlier `Hestia` concept |
| 7 | **Godha** | Sports & Championships | *"Achieve beyond your imagination."* — End-to-end sports training centres, athlete development & precision championship operations + **`Godha Connect`** multi-tenant external dojo platform featuring Flagship External Partner #1 **Puliyanmakkal Shotokan Karate**. | Kinetic Championship Volt (`#C4F135` / `#4A6B00`) | Framework + Ava FFI + `Godha Connect` | `Active Development` | Evolves earlier `Innvt Sports` concept |
| 8 | **Folium** | Identity & Credentials | *"Global ID & Genuine Portfolio — built on verified proof, not claims."* — Cryptographic Global ID, portable verified portfolio & enterprise credentialing. | Sovereign Verified Teal (`#2DD4BF` / `#0F766E`) | Framework + Ava FFI | `Active Development` | Evolves earlier `Yggdrasil` concept |
| 9 | **MinisterOfState** | Interactive Simulation | Upcoming **Bevy** pure-Rust political & governance strategy game natively powered by Ava + Ava Core + MemKernel and linked with Rashtreeya. | Imperial Strategy Amber (`#FBBF24` / `#B45309`) | Bevy Pure Rust + Ava Core + MemKernel | `Upcoming` | New ecosystem game |

---

## 5. Four-Horizon Vision & Legacy Reconciliation (`/vision` + Preserved Phase URLs)

Innvt retains its signature four-horizon philosophical spine (**Build Beyond**) and preserves all four existing phase URLs cleanly nested under `/vision` (zero broken bookmarks):

- **`/vision`** — Overview of the **Build Beyond** thesis, the **Desert-Tree Belief** (*"When we plant a tree, plant it in a desert, not in a forest, then there is a meaning for the word 'shade'."*), the 5 institutional founding disciplines, and navigation into the 4 horizons + Long-Range R&D archive.
- **`/genesis`** *(Phase 1 · Now to 10 years — First Spark)* — Updated to showcase Innvt's **real active foundation**: the 4 Intelligence/OS substrate pillars + 9 canonical Umbrella products earning trust, operational strength, and sustainability. Includes a cleanly labeled **Long-Range R&D & Early Explorations** shelf honoring earlier conceptual directions (`Dionysus` event ecosystem, `Innvt Education` research publication platform, `Innvt Journey` travel curiosity, `Innvt Reminiscence` memory/legacy) while explicitly removing the deprecated `Innvt Optics` placeholder.
- **`/cultivation`** *(Phase 2 · 5 to 8 years — Root System)* — Preserved planned foundational systems (`Project Vidya`, `Project Economy`, `Project Habitat`, `Project Care`) clearly labeled as planned post-Genesis systems, not launch claims.
- **`/symbiosis`** *(Phase 3 · 10 to 20 years — Living System)* — Preserved long-range research directions (`Innvt Transit` with accurate quantum information vs. matter transport distinction, `Innvt Energy`, `Innvt Agri`).
- **`/horizon`** *(Phase 4 · Future — Known Frontier)* — Preserved ultimate horizon (`Project Expansion`, `Project Commune`).

---

## 6. Site Map, Responsive Matrix & Technical Performance Contract

### 6.1 Complete Route Map (11 Public Routes + 4 System/Discovery Endpoints)
- **Primary Pages:** `/`, `/technology`, `/products`, `/vision`, `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`, `/about`, `/trust`, `/contact`
- **System / SEO Endpoints:** `/api/health`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`
- **Recovery Views:** `not-found.tsx` (404), `error.tsx`, `global-error.tsx`

### 6.2 Responsive Breakpoints (Modeled in Official Phase 1 Figma File)
- **Desktop:** `1440px` width (12-column grid, `1280px` max content container, `80px` side padding, 3-column portfolio grid / 2×2 substrate grid)
- **Tablet:** `1024px` width (8-column grid, `40px` side padding, 2-column portfolio & substrate grids)
- **Mobile:** `393px` width (4-column grid, `20px` side padding, single-column stacked cards, clean frosted bottom/drawer navigation pattern, resilient down to `320×480` short/narrow viewports and `200%` browser zoom)

### 6.3 Performance, Privacy & Accessibility Requirements for Phase 2
1. **Server Component Homepage (`app/page.tsx`):** Zero Three.js/GSAP in the initial server bundle; lazy-load modernized ambient WebGL background via `next/dynamic(..., { ssr: false })` only when `prefers-reduced-motion` is false, user has not chosen Still Mode, and local WebGL2 check passes.
2. **Zero External CDN Runtime Calls:** Remove `detect-gpu`'s runtime fetch to `https://unpkg.com` and drop `https://unpkg.com` from `deploy/nginx/security-headers.conf` CSP `connect-src`.
3. **Zero-FOUC Theme Switching:** Honor `prefers-color-scheme` on first paint with an instant non-reloading Dark/Light toggle in `SiteHeader` and dual `themeColor` viewport metadata (`#07080D` dark / `#F4F6FA` light).
4. **Native Predictable Scroll:** Remove wheel-hijacking snap physics on standard corporate browsing routes; preserve accessible focus order, skip link, keyboard navigation, and WCAG 2.1 AA contrast across every frosted glass surface.
5. **Structured Data (JSON-LD):** Emit valid `Organization`, `WebSite`, and `ItemList` / `SoftwareApplication` Schema.org JSON-LD referencing canonical Innvt substrate and umbrella products.
6. **IDE Standard:** All contributor, onboarding, and debugging documentation standardized on **Antigravity IDE**.

---

## 7. Official Phase 1 Figma 8-Page File Architecture

Created inside **`INNVT · Product Design`** (`team::1134005579275491922` / project `581278702`) via official Figma MCP (`use_figma` ONLY — zero built-in Figma AI):

1. **`01 · Cover & Index`** — Official Innvt Corporate Website file cover, vectorized emblem lockup, 4-tag governance legend (`Pending` / `Completed` / `Approved` / `Published`), page index, and Phase 1 scope summary.
2. **`02 · Foundations & Variables`** — `Semantic` (Dark/Light) and `Metrics` variable swatches, Spatial Glassmorphism elevation & blur recipes, typography ramp, vectorized Innvt emblem on Dark & Light, and collision-free 9-brand color matrix.
3. **`03 · Components Library`** — Reusable Figma `COMPONENT` / `COMPONENT_SET` primitives bound to variables: Official Emblem Lockup, Sticky Glass Header (Desktop/Mobile), Primary/Ghost Glass Buttons, Status & Brand Pills, Substrate Architecture Card, Multi-Brand Product Portal Card, Horizon Timeline Card, Footer, External Four-Tag Badge (`Pending`).
4. **`04 · Home & Hero (Dark + Light)`** — Full Desktop (`1440px`), Tablet (`1024px`), and Mobile (`393px`) screens for `/` in **both Dark & Light modes** (Hero + Official Emblem + Build Beyond + Ambient Glass Backdrop, Desert-Tree Thesis, 4-Pillar Substrate Strip, 9-Product Umbrella Preview Grid, 4-Horizon Arc, Footer), with `Pending` tags strictly outside screen bounds.
5. **`05 · Technology & Products (Dark + Light)`** — Desktop (`1440px`), Tablet (`1024px`), and Mobile (`393px`) screens for `/technology` (Ava Core + 5-zone MemKernel, Ava + Firecrawl Rust, Omega OS, Framework architecture flow) and `/products` (all 9 sovereign product brand cards + `Godha Connect` / Puliyanmakkal Shotokan Karate partner spotlight) in Dark & Light modes.
6. **`06 · Vision & Four Horizons (Dark + Light)`** — Desktop (`1440px`) and Mobile (`393px`) screens for `/vision` overview plus `/genesis`, `/cultivation`, `/symbiosis`, and `/horizon` (honest status banners, Long-Range R&D shelf for early concepts, seamless phase progression) in Dark & Light modes.
7. **`07 · About, Trust & Contact (Dark + Light)`** — Desktop (`1440px`) and Mobile (`393px`) screens for `/about` (5 founding disciplines, institutional ethos), `/trust` (local-first, privacy, zero-CDN CSP, security & open-source posture), and `/contact` (`[PENDING HUMAN INPUT]` parameterized verified channels), plus 404 & Error recovery states.
8. **`08 · States, A11y & Prototype Map`** — Reduced-motion / Still Visual static state, keyboard focus ring spec, WCAG 2.1 AA Dark & Light contrast audit matrix, screen-flow prototype map, and Phase 1 → Phase 2 handoff notes.
