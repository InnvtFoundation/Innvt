# Website architecture

The website runs on **Next.js 16 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS 4**, implementing Innvt’s approved **Spatial Glassmorphism** design system in **Dark and Light modes** (official Figma file `Innvt`, key `g53FDVYQKmLkNDqQlEowaY`).

## Content & Umbrella Data Model

Modular content lives under `lib/content/`:
- `config.ts` — Canonical site URL and `[PENDING HUMAN INPUT]` parameterized config for external portal URLs, contact/security/conduct channels, and source license.
- `substrate.ts` — Core Intelligence & OS Substrate (**Ava Core**, **Ava**, **Omega OS**, **Framework**) and 4-stage runtime flow.
- `products.ts` — Nine Sovereign Umbrella Brands across Innvt's canonical 5-Category Organization Taxonomy: Category 1 Applications (`Tapal`, `Kanakkupilla`, `Aquavelle`, `Rashtreeya`, `Palma`, `Godha`, `Folium` on `Framework`), Category 2 Intelligence & OS (`Ava Core`, `Ava`, `Omega OS`), Category 3 Metaverse & Omniverse Engine (`Brahmand` — pure Rust + `wgpu`/Metal + Ava), Category 4 Games & Game Engine (`MinisterOfState` — Bevy pure Rust + Ava Core), and Category 5 Websites & Partner Portals (`InnvtWebsite`, `Puliyanmakkal Shotokan Karate` via `Godha Connect`).
- `vision.ts` — Four-horizon Build Beyond arc (`/genesis`, `/cultivation`, `/symbiosis`, `/horizon`), Desert-Tree ethos, five founding disciplines, and Long-Range R&D shelf (`Dionysus`, `Innvt Education`, `Innvt Journey`, `Innvt Reminiscence`).
- `jsonld.ts` — Schema.org `Organization`, `WebSite`, and `ItemList` structured data graph.

## Rendering, Theme & Visual Boundaries

```text
RootLayout (Server Component + Zero-FOUC Theme Init + JSON-LD)
  ThemeProvider (Dark / Light Spatial Glassmorphism)
    VisualModeProvider (Ambient / Still Mode + ?visual=static|webgl + prefers-reduced-motion)
      GPUDetectionProvider (100% local WebGL2 probe — zero unpkg.com)
        StaticVisualFallback (always-ready CSS/SVG Spatial Glass backdrop)
        SiteHeader (sticky frosted nav, Theme toggle, Still Mode toggle, Mobile drawer)
        Route Server Component (/, /technology, /products, /vision, /genesis..horizon, /about, /trust, /contact)
          Home only: AmbientBackdrop -> next/dynamic(Scene, { ssr: false }) when WebGL opted-in/capable
        SiteFooter (4-column responsive glass footer with flex-wrap legal bar)
```

- **Server-First Homepage:** `app/page.tsx` is a Server Component. Reduced-motion, Still Mode, and Tier-0 visitors never download Three.js or React Three Fiber chunks.
- **Zero Third-Party CDN Dependencies:** `lib/gpu-detection.ts` probes WebGL2 locally without external benchmark JSON requests, allowing `https://unpkg.com` to be removed completely from Nginx and Next.js CSP headers.
- **Native Predictable Scroll:** Standard browser scrolling is preserved across desktop, tablet, mobile, touch, keyboard, and anchor navigation; ambient WebGL scene crossfades observe `window.scrollY` passively.

## Assets, Discovery & Deployment

- Official sculptural Innvt emblem lives in `docs/assets/innvt-emblem.svg`, `public/innvt-emblem.svg`, `public/icon.svg`, `public/apple-icon.svg`, and `components/dom/InnvtEmblem.tsx`.
- `scripts/generate-assets.mjs` generates all 11 `1200×630` PNG social previews and `180`/`192`/`512` PNG icons cleanly via Sharp.
- Multi-stage standalone Docker container (`node:22-alpine`, non-root `nextjs`), pinned Nginx `1.30.5-alpine` with dynamic Docker DNS upstream resolution and marker-based Certbot renewal reload (`certbot/certbot:v5.8.0`). See [deployment](deployment.md) and [testing](testing.md).
