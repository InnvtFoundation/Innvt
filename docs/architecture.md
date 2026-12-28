# Website architecture

The app uses Next.js App Router. Route files supply metadata and compose shared page components; `lib/site-content.ts` owns the four phase definitions, project cards, and canonical site URL. The homepage provides the complete journey, while phase pages provide the substantive product and roadmap context.

## Content and visuals

The DOM is the accessible source of truth. Canvas visuals are decorative and sit behind the content; links and headings remain ordinary HTML. `StaticVisualFallback` provides the alternate visual layer for reduced motion, forced static mode, unsupported hardware, and renderer failures.

```text
RootLayout
  GPUDetectionProvider + SmoothScroll
  site navigation + route DOM content
  homepage Scene
    Canvas + performance/context-loss handling
    ScaleJourneyManager
      quantum -> atom -> molecule -> solar -> galaxy/tree
  site footer
```

The journey derives its transitions from measured section positions and current scroll position. The quantum-to-atomic transition is a crossfade. It does not upload unused quantum morph-target buffers. Normal scrolling, jumps, and history restoration must stay synchronized with the same position-derived state.

GPU presets determine particle counts and visual cost. `Scene` passes the current quality settings to the scene manager and remounts it when the tier changes so geometry reflects the new counts. Scene runtime visibility gates frame work; the page visibility handler pauses the canvas when the tab is hidden. Keep performance-related state changes explicit rather than reading a stale global preset inside scene components.

`SmoothScroll` owns scrolling integration and cleanup. The homepage uses saved scroll state for one-time history restoration. Route navigation starts at the top unless it is a return through browser history. Reduced-motion users receive native scrolling and static visuals.

Homepage desktop fine-pointer wheel input uses Lenis and nearby section settling. Settling is limited to wheel gestures and avoids keyboard/focus navigation, tall sections, and the footer. Coarse-pointer/touch input and phase routes use native scrolling. History restoration has an in-memory fallback when browser storage is unavailable, and direct fragment URLs retain their target. The header exposes a visitor-controlled still/animated visual mode.

## Assets and discovery

Metadata is generated alongside routes. `/robots.txt`, `/sitemap.xml`, and `/manifest.webmanifest` come from App Router files. The public folder supplies fallback imagery, icons, and social previews. Canonical URLs and browser monitoring settings are embedded during the build; changing them requires a rebuild.

Social previews and install icons have SVG sources with checked-in PNG derivatives. Run `npm run assets:generate` and inspect the results when their sources change; the production image serves those generated assets without requiring a runtime renderer.

Sentry initializes browser, server, and edge monitoring only when a DSN is present. Source maps upload only when authentication is supplied during the build. The public monitoring tunnel avoids publishing an error-trigger endpoint.

## Deployment boundary

The Docker builder produces Next.js standalone output. The final image contains the server, public assets, and generated static bundles, runs under a non-root user, and exposes only its internal port. Nginx publishes HTTP/HTTPS and proxies application traffic; `/api/health` drives app readiness.

Certbot and Nginx share certificate and challenge volumes. A successful renewal writes a marker; an entrypoint watcher validates and reloads Nginx. No deployment container receives access to the Docker socket. The local Compose override replaces HTTPS with loopback HTTP while retaining the app/proxy behavior.

See [deployment](deployment.md) for the build-time env contract and rollback, and [testing](testing.md) for verification boundaries. Keep the historical audit as evidence of its June snapshot; [handover reconciliation](handover-analysis.md) records the current comparison and outcome.
