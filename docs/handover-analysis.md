# Innvt website: handover reconciliation and completion record

Review date: 2 October 2026. Repository: `Home`, branch `v0.3.0`.

## What the supplied context establishes

The supplied transcript was read in full, with parallel reviews covering lines
1–1300, 1301–2600, and 2601–end. It contains 3,785 newline-delimited lines and
190,249 bytes. Its SHA-256 is
`3de4bf165f8fd913d1a3730c0f28b07b16b84500ef51bcd9e0787b47c77d3a4e`.
Long embedded tool/API transcripts were included in the review. Their historical
instructions describe previous tooling; they are not current repository rules.

The intended product is Innvt's public brand website, **Build Beyond**, with:

- A homepage that tells a quantum-to-cosmic story through decorative WebGL and
  accessible HTML content.
- Four substantial phase routes: Genesis, Cultivation, Symbiosis, and Horizon.
- Eighteen project descriptions, distributed 9 / 4 / 3 / 2 across those phases.
- Clear distinctions between immediate work, planned systems, research ambitions,
  and the long-term vision.
- A usable static experience for reduced motion, weak/unsupported graphics,
  renderer failures, and explicit visitor preference.
- A standalone Next.js production server, Docker, Nginx, TLS tooling, optional
  Sentry monitoring, generated search/social metadata, and automated verification.

The named Hestia, Dionysus, and other initiatives are portfolio content. This
website is not their application implementation. Project applications, a CMS,
accounts, payments, analytics, and an investor intake backend were not specified
as launch requirements. The current roadmap explicitly defers project detail
routes and intake until real content and conversion goals exist.

## How the historical evidence maps to the current repository

| Transcript span | Evidence and interpretation | Current result |
| --- | --- | --- |
| 1–110 | Umbrella workspace/server notes, Next.js stack, phase content, fallback, deployment gates | This checkout contains the website. Sibling infrastructure is outside its source tree. Historical `Innvt` / `Website` paths now refer to this `Home` checkout. |
| 112–148 | Prior production build and 20-test gate, local server startup | Historical evidence only; production checks are rerun on the completed code. |
| 149–950 | Browser API documentation, first-load checks, attempts to sample WebGL | Old browser tool limitations do not establish renderer correctness. New tests read actual renderer pixels in Playwright. |
| 951–1300 | Desktop journey observations; evolution/belief layout and transitional scene states | Section layout supports short screens; scene state derives from current position instead of competing transition callbacks. |
| 1301–1824 | All four desktop/mobile phase pages; 9/4/3/2 cards; mobile journey | All project cards preserved. Responsive spacing, navigation, and mobile scrolling receive fresh coverage. |
| 1825–2130 | Universal CSS reset overrode Tailwind v4 spacing, then was fixed and verified | The bad reset was already absent. Regression tests protect side padding, card padding, vertical rhythm, and overflow. |
| 2134–2252 | Public-repository hygiene, stale onboarding, missing governance, dead morph targets | Onboarding and deployment docs updated; governance added; unused transition machinery removed. Licensing remains an owner decision. |
| 2254–2834 | Repeated historical browser API reference | Context only; no additional product requirement. |
| 2835–3377 | Desktop canvas/phase QA, lingering transition UI, repeated Horizon return CTA | Fresh tests cover rendered visuals and reverse/jump scrolling; the bottom CTA now says “Return to the full journey.” |
| 3378–3668 | Mobile routes passed, large-gesture snap/heading lag | Mobile uses native touch scrolling. Section settling is limited to eligible desktop wheel gestures. |
| 3669–3723 | Static fallback had no canvas and retained content/links | Retested alongside reduced-motion changes, WebGL2 absence, and context loss. |
| 3725–end | Stale docs, unused quantum targets, uncertain tier rebuild, final audit and shutdown | These are addressed against current code. Prior shutdown and Docker-unavailable statements are historical; the local stack is run again. |

The original `OPEN_SOURCE_WEBSITE_AUDIT.md` is retained as a historical record.
Its old checked/unchecked lists are not the current verification ledger.

## Architecture and ownership

| Area | Source of truth | Behavior |
| --- | --- | --- |
| Content | `lib/site-content.ts` | Five pages share one phase/project model. Future claims remain explicitly aspirational. |
| Public pages | `app`, `components/dom` | Persistent phase navigation, footer, accessible main targets, project cards, recovery pages. |
| Scrolling | `SmoothScroll`, `useWheelSectionSnap`, `lib/browser-storage.ts` | Native touch/reduced-motion/detail-page scrolling; desktop wheel smoothing/settling; guarded storage; one-time homepage history restoration. |
| Graphics capability | `GPUDetectionProvider`, `lib/gpu-detection.ts` | WebGL2 capability, bounded benchmark detection, conservative tiers, explicit static/QA visual modes. |
| Journey | `ScaleJourneyManager`, `lib/journey-state.ts` | Quantum → atom → molecule → solar system → galaxy/tree. Crossfades derive from measured DOM section positions, including backward scrolling and jumps. |
| Scene lifecycle | `SceneRuntime`, scene components, seeded random helper | Inactive scenes skip frame work; procedural initialization is reproducible; device tiers control geometry/particles. |
| Graphics recovery | `Scene`, `WebGLErrorBoundary` | Automatic decorative fallback on unsupported WebGL, renderer error, or lost context; public content stays available. |
| Production server | `next.config.ts`, `scripts/start.mjs` | Standalone output and repeatable asset copying; direct-server security headers. |
| Search/share assets | Metadata exports, sitemap, robots, manifest, `scripts/generate-assets.mjs` | Per-page canonicals and PNG social previews; SVG source art retained; PNG app/Apple icons. |
| Monitoring | Instrumentation and Sentry configs | Optional browser/server/edge monitoring, request and page error capture; no default PII collection. |
| Containers/proxy | Dockerfile, Compose overrides, `deploy/nginx` | Non-root application, public build-time config, optional secret-mounted source-map token, HTTP local stack, TLS production configuration. |
| Verification | Playwright specs, proxy smoke checker, GitHub Actions | Accessibility, navigation, scroll/history, actual graphics/fallback, generated metadata, Docker/proxy behavior. |

## Confirmed defects and implementation decisions

1. **GPU failure recovery:** the old catch path could select fallback while leaving
   quality settings absent, causing the loading branch to win forever. Fallback
   now takes precedence and detection always resolves to explicit settings.
2. **Graphics capability:** the old probe tested WebGL1 although the installed
   Three.js renderer requires WebGL2. Detection now probes the renderer's actual
   requirement and releases temporary contexts.
3. **GPU initialization races:** asynchronous work could complete after route or
   preference changes. Results are guarded, in-flight detection is shared, and
   benchmark waiting is bounded. Reduced-motion/static users bypass detection.
4. **Quality propagation:** the manager read global cached settings while the
   provider changed React state. Settings now flow explicitly to the manager;
   changing tiers rebuilds the scene complexity.
5. **Unused morph pipeline:** quantum target arrays were generated and uploaded
   even though the shader intentionally faded the particles. The transition is
   explicitly a crossfade; unused target machinery is removed instead of claiming
   a morph that does not occur. The galaxy-to-tree morph remains intentional.
6. **Inactive scene work:** hidden groups still executed their animation hooks.
   Shared visibility-aware frame hooks skip that work, and hidden tabs pause the
   renderer/performance sample path.
7. **Scroll synchronization:** multiple callbacks and velocity polling could leave
   stale transitions or redirect touch/keyboard movement. Visual state derives
   from position; wheel settling respects input type, focus, tall sections, and
   cancellation. Reading position survives live preference changes.
8. **Storage availability:** direct `sessionStorage` access could throw and break
   links/history in restricted browsing. Guarded storage keeps an in-memory copy.
9. **Visitor copy:** several paragraphs exposed internal writing instructions or
   planning-document readiness. Public copy now states project intent and status.
   Transit distinguishes quantum information transfer from speculative transport
   of matter, consistent with [IBM Quantum's explanation](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/entanglement-in-action/quantum-teleportation).
10. **Share assets:** the original metadata used SVG social images. PNG exports
    are served with correct dimensions/content types while preserving source art,
    consistent with [Next.js's supported social-image conventions](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image).
11. **Repeated production start:** shell `cp -R` could create nested copies when
    asset directories already existed. A portable Node starter replaces only
    generated standalone asset directories and reports a missing build clearly.
12. **Container public configuration:** a runtime `env_file` cannot change
    `NEXT_PUBLIC_*` values embedded during build. Compose now passes explicit
    public build arguments; source-map authentication uses an optional BuildKit
    secret. See [Next.js environment-variable behavior](https://nextjs.org/docs/pages/guides/environment-variables).
13. **Certificate issuance:** the old Compose `certbot` entrypoint was `/bin/sh`,
    making the documented `certonly` command execute as a shell file. The runbook
    explicitly selects the `certbot` entrypoint.
14. **Renewed certificate activation:** renewal alone did not reload Nginx. A
    successful renewal writes a shared marker; a validating watcher reloads Nginx
    without exposing the Docker socket.
15. **Header inheritance:** static-location `add_header` disabled inherited proxy
    security headers. Shared headers are included at each relevant location; TLS
    routes include HSTS. Local HTTP does not set HSTS.
16. **Secret exclusion:** `.env.production` was not covered by the previous ignore
    pattern. Environment files are excluded with the example explicitly retained.
17. **Dependency drift:** the handover's zero-vulnerability result was stale. A
    fresh audit found 18 advisories, including critical Next.js issues. Compatible
    updates and lockfile refresh removed the reported vulnerabilities.
18. **Stale onboarding:** `START_HERE.md` pointed at missing prototype research
    files. It now leads to real setup, architecture, testing, and deployment docs.
19. **Animation timing under load:** GSAP's default lag smoothing stretched scroll
    and entrance durations when frames were delayed. The scroll controller and
    native mobile entrance path use elapsed wall time. Short-screen tests wait
    for the entrance transform to settle before measuring final layout.
20. **Proxy routing after replacement:** a startup-only upstream DNS resolution
    could keep Nginx pointing at a removed application container. All proxy
    configurations now use a shared upstream zone and Docker's DNS resolver,
    refreshing addresses without restarting the proxy.

Keeping `package.json` private is deliberate: it prevents accidental npm package
publication and does not prevent a public Git repository. The historical audit's
recommendation to remove it as a prerequisite for a public repository was incorrect.

## Verification ledger

The final local verification completed on 2 October 2026.

| Check | Result and scope |
| --- | --- |
| `npm run test:production` | **Passed**: ESLint, TypeScript, optimized Next.js build, and the full browser suite. |
| Browser suite | **66 passed, 2 intentionally skipped**, 68 cases total, two workers, 1.2 minutes. The skipped cases are the desktop-only wheel case on mobile and the touch-only case on desktop; both execute in their applicable profile. |
| Public content and accessibility | All five pages load; all 18 project cards are retained; automated accessibility, keyboard/skip focus, navigation/history, blocked storage, direct fragments, short-screen spacing, native touch, and live reduced-motion checks pass. |
| Renderer | Actual isolated canvas pixels verified for quantum, atomic, molecular, solar, galaxy/tree, and return scrolling. Tier rebuilds and static fallback on tier zero, unavailable WebGL2, initialization failure, and actual context loss pass. |
| Discovery/share | Per-page canonicals, PNG social image signatures/dimensions, sitemap, robots, manifest, recovery route, and health endpoint pass. |
| `npm audit --audit-level=moderate` | **Passed: 0 reported vulnerabilities** in the installed dependency graph. This records the current registry result, not a guarantee against future advisories. |
| Docker production build | **Passed** using Node 22. Final local image `innvt-website:local-smoke`, SHA-256 `8edee10fe94bd95226c9c95d420edb5661741a4be067c3887eca0dd3cc722d3e`. |
| Running full local stack | Application and Nginx both healthy. Only `127.0.0.1:8080` is published; the app's port is internal. Final Nginx configuration restarted and loaded. |
| `node deploy/check-local-stack.mjs` | **Passed** through Nginx: five pages, health, build-time local canonicals, discovery routes, static caching, and security headers. |
| Compose/configuration | Production, bootstrap, local, and optional Sentry configurations validate; all three Nginx configurations pass syntax checks. Deployment script syntax and documentation links pass. |
| Isolated TLS verification | Custom temporary CA with hostname validation: HTTP/www redirects preserve paths and queries; five pages plus health, HSTS, static header inheritance, and single security headers pass. This does not establish a public trusted certificate. |
| Certificate reload mechanism | A renewal marker triggers an observed Nginx reload and is consumed. Actual ACME issuance/renewal remains external. |
| Proxy application replacement | A backend IP change is served by the unchanged proxy without a restart or reload, verifying dynamic Docker DNS resolution. |
| Manual browser review | Rebuilt Genesis and homepage checked through the running proxy; homepage WebGL renders and no warning/error console logs were observed. The homepage tab is left open. |
| Repository hygiene | `git diff --check` passes. Temporary TLS/DNS test containers, network, certificate/private key, and checker files were removed. Existing changes remain uncommitted. |

The initial sandboxed build could not bind the internal Turbopack loader port;
the successful production builds used the permitted local execution path. This
was an execution restriction, not an application compile failure.

An earlier four-worker browser run overlapped a Docker build and exhausted
software-renderer timing budgets. Focused probes passed, followed by the full
two-worker gate without concurrent container compilation. Renderer assertions
still check real pixels and errors; only Chromium's exact screenshot-induced
`GPU stall due to ReadPixels` warning is excluded. The visual capture tests have
explicit budgets for GPU readbacks and context rebuilds.

The verified homepage screenshot is retained at
`/Users/jp/.codex/visualizations/2026/10/02/01a0fc9b-bf27-76f3-8450-0169579f0846/innvt-homepage.png`.
The standalone Playwright server is stopped; the full Docker stack remains running.

## Running the solution

The documented local production stack includes the actual application and Nginx:

```bash
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
```

Open the local stack at `http://127.0.0.1:8080`. Embedded local canonicals use
`http://localhost:8080`, which addresses the same loopback service. Production deployment
uses the separate TLS configuration and runbook in `docs/deployment.md`.

Stop this local stack with:

```bash
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml down
```

## Decisions and external release gates

- The owner has been asked for a code license and verified public contact address.
  Until supplied, existing copyright posture remains; no license grant or public
  contact address is invented.
- Real iOS/Android hardware and sustained device FPS cannot be established by
  desktop browser emulation. The device checklist remains a release gate.
- Public DNS, a trusted production certificate, real ACME renewal, and public HTTPS
  require the deployment environment. Local proxy checks do not prove those gates.
- A real Sentry test event and source-map upload require the owner's project/DSN and
  authentication. Disabled local monitoring does not prove delivery.
- PNG delivery and metadata checks do not replace an external social preview check
  after public deployment.
- Existing uncommitted work was preserved and extended. No public repository
  publication, Git push, or remote deployment is implied by this local completion.
