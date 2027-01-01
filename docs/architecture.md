# Website architecture

The website runs on **Next.js `16.5.3` App Router**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Three.js / React Three Fiber**, and **Lenis**, delivering Innvt’s abstract **`#000000` deep-space + champagne-gold (`#d4af37 → #f4e4c1`) Quantum Realm → Phases → Universe** living WebGL experience (official Figma file `Innvt`, key `g53FDVYQKmLkNDqQlEowaY`).

## Cosmic Scale & Phase-Embedded Content Model

Modular content lives under `lib/content/`:
- `config.ts` — Canonical site URL, Apache-2.0 / `InnvtFoundation/Innvt` identity, and `[PENDING HUMAN INPUT]` parameterized config for unconfirmed contact/conduct channels and product portal URLs.
- `substrate.ts` — Core Intelligence & OS Substrate (**Ava Core**, **Ava**, **Omega OS**, **Framework**) showcased inside `#evolution` and `/technology`.
- `products.ts` — Ten Sovereign Ecosystem Brands (**Tapal**, **Kanakkupilla**, **Aquavelle**, **Brahmand**, **Rashtreeya**, **Palma**, **Godha** + Flagship Partner #1 **Puliyanmakkal Shotokan Karate** via `Godha Connect`, **Folium**, **MinistersOfState**, **Veillumina**).
- `vision.ts` — Four evolutionary Phases (`Genesis` [Atomic], `Cultivation` [Molecular], `Symbiosis` [Solar + `Brahmand` Solar System bridge], `Horizon` [Galactic + `Brahmand` Omniverse Engine]), each carrying its `constellationProducts` embedded directly in its homepage cosmic chapter and expanded on `/genesis`, `/cultivation`, `/symbiosis`, `/horizon`, plus the Desert-Tree ethos and Long-Range R&D shelf (`Dionysus`, `Innvt Education`, `Innvt Journey`, `Innvt Reminiscence`).
- `jsonld.ts` — Schema.org `Organization`, `WebSite`, and `ItemList` structured data graph.

## Rendering, WebGL & Scroll Boundaries

```text
RootLayout (Pure #000000 Deep Space + Schema.org JSON-LD)
  VisualModeProvider (Live WebGL by default · Still visual toggle · ?visual=static)
    GPUDetectionProvider (100% local zero-CDN WebGL2 probe · Adaptive Tiers 1–3)
      SmoothScroll (Lenis desktop wheel on '/' + rememberHomeScroll restoration)
        SiteHeader (Floating transparent cosmic nav · Phases + Still visual toggle)
        Route Component
          Home ('/'): CosmicJourneyHome
            AmbientBackdrop -> next/dynamic(Scene, { ssr: false }) ON BY DEFAULT
              ScaleJourneyManager -> QuantumField -> CinematicAtom -> MolecularNetwork
                                  -> OrbitalHarmony -> GalacticExpanse (Galaxy -> Tree Morph)
            CosmicScaleRail (right-edge elevation rail)
            7 Full-Viewport Open-Canvas Chapters (#hero .. #belief-section)
          Subpages (/genesis..horizon, /products, /technology, /vision, /about, /trust, /contact):
            Pure CSS .subpage-nebula (zero Three.js bundle)
        SiteFooter (Deep-space #040507 footer)
      .noise-overlay (subtle film-grain texture)
```

- **WebGL ON by Default & Instant Frame-1 Mount:** Launches automatically on Tiers 1–3 whenever WebGL2 exists, using the versioned preference key `innvt-cosmic-visual-v2` (ignoring legacy `'innvt-visual-mode'` values). `ScaleJourneyManager` mounts `QuantumField` immediately on Frame 1 before hydrating the 4 deeper scenes on the next idle tick or scroll, samples `window.scrollY` inside `useFrame`, and isolates `<EffectComposer><Bloom>` inside its own nested error boundary. Adaptive performance monitoring floors auto-downgrades at Tier `1` (never auto-killing live WebGL). Falls back to `StaticVisualFallback` ONLY when WebGL2 is absent, `prefers-reduced-motion: reduce` is enabled, WebGL context is lost, or the visitor explicitly switches to `Still visual`.
- **Zero Third-Party CDN Dependencies:** `lib/gpu-detection.ts` probes WebGL2 locally without external benchmark JSON requests (`https://unpkg.com` permanently eliminated from code, Next.js headers, and Nginx CSP).
- **Hardened Security Headers:** `next.config.ts` and `deploy/nginx/security-headers.conf` emit HSTS (`max-age=63072000; includeSubDomains`), COOP, CORP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and strict zero-`unpkg.com` CSP with `frame-ancestors 'none'`.

## Assets, Discovery & Deployment

- Official sculptural Innvt emblem lives in `docs/assets/innvt-emblem.svg`, `public/innvt-emblem.svg`, `public/icon.svg`, `public/apple-icon.svg`, and `components/dom/InnvtEmblem.tsx`.
- `scripts/generate-assets.mjs` generates all 11 deep-space `1200×630` PNG social previews and `180`/`192`/`512` PNG icons cleanly via Sharp (`0.35.6`).
- Multi-stage standalone Docker container (`node:22-alpine`, non-root `nextjs` UID `1001`, `:3000`, `/api/health`) deployed behind Traefik v3 `blue-edge` on `https://dev.innvt.in` (zero host `80`/`443` binding) or Nginx `1.30.5-alpine` in standalone smoke/VM mode. See [deployment](deployment.md) and [testing](testing.md).
