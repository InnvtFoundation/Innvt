# Innvt Website Open Source Readiness Audit

> Historical audit from 14 June 2026. The current checkout is `Home`; the full
> handover was reconciled and implementation continued on 2 October 2026. See
> [the current completion and verification record](docs/handover-analysis.md).
> In particular, `package.json`'s `private: true` prevents npm publication; it does
> not prevent a public Git repository. Historical test results and unchecked
> lists below are preserved as evidence, not current status.

Date: 2026-06-14

Scope: `/Users/jp/Organization/Innvt/Repositories`, with the website repository at
`/Users/jp/Organization/Innvt/Repositories/Website`.

Open-source intent: publish the website only. Future server, operations, internal tools, and other
repositories should remain private unless explicitly separated and reviewed.

## Executive Summary

The current system is a production-oriented Next.js brand website for Innvt. It presents the
organization through a scroll-driven WebGL visual journey and four strategic phase pages:
Genesis, Cultivation, Symbiosis, and Horizon.

The website is already in a strong technical state for a launch candidate:

- Next.js 16 app router, React 19, TypeScript, Tailwind CSS 4.
- WebGL journey powered by Three.js, React Three Fiber, GSAP ScrollTrigger, Lenis, and detect-gpu.
- Static visual fallback for reduced motion, low GPU, WebGL errors, and `?visual=static`.
- Centralized content model in `lib/site-content.ts`.
- Route metadata, manifest, sitemap, robots generation, icons, and OG assets.
- Dockerfile, Docker Compose, Nginx, Certbot bootstrap path, and `/api/health`.
- Playwright plus axe smoke coverage for desktop and mobile routes.

The biggest remaining work is not "make it run"; it runs. The important work is preparing it to be
public, maintainable, trustworthy, and contributor-friendly.

Highest-priority issues:

1. Open-source posture is inconsistent: `package.json` says `"private": true`, the README says
   "All rights reserved", and there is no license, contributing guide, security policy, or code of
   conduct.
2. `START_HERE.md` is stale prototype/research documentation and references files that are not in
   the current repo.
3. The worktree is heavily dirty with a large production-readiness patch. This needs curated commits
   before public release.
4. Tests pass, but they do not prove real WebGL rendering, section snap quality, FPS behavior,
   external social previews, Docker build, or real-device behavior.
5. WebGL implementation has some mismatches and complexity debt: dead quantum morph target plumbing,
   uncertain live quality downgrade behavior, hidden scenes that may continue running frame hooks,
   and one very large scene file.
6. Deployment is credible but should add stronger security headers, public TLS verification, Sentry
   test-event validation, and Docker build verification in an environment with Docker running.

## Current Repository Organization

Current root:

```text
/Users/jp/Organization/Innvt/Repositories
  .DS_Store
  Website/
```

Current website repository:

```text
Website/
  app/
  components/
  deploy/
  docs/
  lib/
  public/
  tests/
  types/
  Dockerfile
  docker-compose.yml
  README.md
  IMPLEMENTATION_ROADMAP.md
  START_HERE.md
  package.json
```

Current Git remote:

```text
origin git@github.com:innvt/Innvt.git
```

Recommendation:

- Treat `Website/` as the only public repository.
- Rename the public GitHub repository to something explicit such as `innvt/website` or
  `innvt/innvt-website`.
- Keep future private repositories as siblings under `Repositories/`, not nested inside the public
  website repo.
- Remove local workspace clutter such as `/Users/jp/Organization/Innvt/Repositories/.DS_Store`.
- Do not publish root-level infrastructure, server, deployment secrets, or operational docs unless
  they are intentionally sanitized and belong to the website's public deployment story.

## Verification Performed

Automated verification:

```bash
npm run test:production
```

Result: passed.

Coverage from this command:

- ESLint passed.
- TypeScript `tsc --noEmit` passed.
- Next.js production build passed.
- Static generation completed for 11 routes.
- Playwright ran 20 tests across desktop and mobile.
- All 20 Playwright tests passed.

Dependency audit:

```bash
npm audit --audit-level=moderate
```

Result: passed with `0 vulnerabilities`.

Docker verification:

```bash
npm run docker:build
```

Result: not verified locally because Docker daemon is not running:

```text
failed to connect to the docker API at unix:///Users/jp/.docker/run/docker.sock
```

Browser/UI verification:

- Ran local production server with `npm run start`.
- Inspected homepage at desktop 1280x720.
- Inspected homepage at mobile 390x844.
- Inspected `/genesis`, `/cultivation`, `/symbiosis`, `/horizon` on desktop and mobile.
- Inspected `/?visual=static`.
- Checked console warnings/errors during Browser passes.
- Checked horizontal overflow and route structure.
- Captured visual screenshots during the Browser pass.

Observed browser results:

- Desktop homepage WebGL canvas renders.
- Mobile homepage WebGL canvas renders.
- Static fallback renders with no canvas and readable content.
- Phase pages have proper side padding on desktop and mobile.
- No horizontal overflow observed.
- No console warnings or errors observed in inspected flows.
- Manual scroll journey works visually, but section snap settling is not fully deterministic with
  single large scroll gestures.

## Architecture Understood

### Routes

- `/`: WebGL visual journey plus phase navigation.
- `/genesis`: current product phase and Genesis project constellation.
- `/cultivation`: foundational systems phase.
- `/symbiosis`: long-range infrastructure phase.
- `/horizon`: ultimate frontier phase.
- `/api/health`: JSON health endpoint.
- `/robots.txt`: generated from `app/robots.ts`.
- `/sitemap.xml`: generated from `app/sitemap.ts`.
- `/manifest.webmanifest`: generated from `app/manifest.ts`.

### Content Model

`lib/site-content.ts` is the source of truth for:

- `SITE_URL`.
- Founding team role cards.
- All four phases.
- Phase routes.
- Phase project cards.
- Current state copy.
- Phase timeframes and accents.

This is a good architecture choice. It keeps brand/content data out of individual page files and
makes future localization, CMS migration, or contributor review easier.

### Visual System

Homepage rendering is split into:

- DOM text/links for accessible content.
- Fixed `canvas-container` behind the content.
- WebGL scene orchestration in `components/canvas/Scene.tsx`.
- Scroll transition orchestration in `components/scenes/ScaleJourneyManager.tsx`.
- Individual scene components:
  - `QuantumField`
  - `CinematicAtom`
  - `MolecularNetwork`
  - `OrbitalHarmony`
  - `GalacticExpanse`

The visual journey is roughly:

```text
Quantum field -> atom -> molecule -> solar system -> galaxy -> tree/belief view
```

### Runtime Fallbacks

Fallback paths are well considered:

- Reduced motion returns `StaticVisualFallback`.
- `?visual=static` forces fallback.
- Low GPU / no WebGL can use fallback.
- WebGL errors are wrapped by `WebGLErrorBoundary`.

### Deployment

Deployment target is an Ubuntu VM running:

- Dockerized Next.js standalone server.
- Nginx reverse proxy.
- Certbot for TLS.
- `/api/health` as container/proxy health check.

This is suitable for a small production launch once DNS, certs, Docker build, and runtime envs are
verified.

## What Is Working Well

### Product / Content

- The four-phase story is coherent and maps naturally to route structure.
- The copy is mostly honest about current versus future work.
- The site avoids claiming that long-range systems already exist.
- The phase pages are now substantial enough to be more than placeholders.
- Centralized content is easy to audit.

### UI / UX

- The desktop hero has strong first impression.
- The mobile hero is readable and visually intact.
- The static fallback is polished enough to be a real experience, not just a technical fallback.
- Phase detail pages are readable after padding restoration.
- No horizontal overflow was observed on tested desktop/mobile viewports.
- Keyboard and axe tests pass in automated coverage.

### Engineering

- Next app router structure is clean.
- TypeScript, ESLint, Playwright, and axe are wired.
- Docker and Nginx deployment files exist.
- Sentry is integrated but gated by env vars.
- Static sitemap/robots were replaced by generated app routes.
- Reduced-motion and fallback behavior are built into the product, not bolted on afterthoughts.

## Critical Open Source Tasks

### 1. Decide And Add A License

Current state:

- No `LICENSE` file.
- `package.json` has `"private": true`.
- `README.md` ends with "All rights reserved."

Required work:

- Choose license: MIT, Apache-2.0, GPL, AGPL, or a custom source-available license.
- Add `LICENSE`.
- Update README copyright/license language.
- Update `package.json`:
  - remove `"private": true` if package/repo is meant to be public,
  - add `"license"`,
  - add `"repository"`,
  - add `"bugs"`,
  - add `"homepage"`,
  - add `"description"`,
  - add relevant `"keywords"`,
  - consider `"engines": { "node": ">=22" }`.

Recommended default if the goal is broad public reuse: MIT or Apache-2.0.

Decision needed from owner: desired license.

### 2. Add Contributor And Governance Docs

Missing:

- `CONTRIBUTING.md`
- `SECURITY.md`
- `CODE_OF_CONDUCT.md`
- `CHANGELOG.md` or release notes policy

Required work:

- Add contribution setup instructions.
- Document branch and PR expectations.
- Document how to run tests.
- Document security reporting address/process.
- Document supported Node version.
- Document that future/private server repos are not part of this public repo.

### 3. Replace Or Archive `START_HERE.md`

Current state:

- `START_HERE.md` describes old "Option A Validation Research".
- It references missing files:
  - `RESEARCH_COMPLETE_SUMMARY.md`
  - `EXECUTIVE_SUMMARY_OPTION_A.md`
  - `OPTION_A_VALIDATION_RESEARCH.md`
  - `OPTIMIZATION_CHECKLIST.md`
  - `RED_FLAGS_AND_CONCERNS.md`
  - `TECHNICAL_APPROACHES_BY_SCALE.md`
- It uses stale framing from the prototype era, while `IMPLEMENTATION_ROADMAP.md` says that old
  roadmap has been superseded.

Required work:

- Replace `START_HERE.md` with a current repo onboarding guide, or
- move it into `docs/archive/` only if the missing referenced docs are restored, or
- delete it if it is no longer useful.

Recommended replacement structure:

```text
START_HERE.md
  1. What this repo is
  2. What this repo is not
  3. Local setup
  4. Running tests
  5. Repository map
  6. Open-source contribution rules
  7. Deployment overview
```

### 4. Curate Dirty Worktree Before Public Release

Current state:

- The branch has many modified files and many untracked production-readiness files.
- This is normal during preparation, but it is not ready to publish as-is without commit hygiene.

Required work:

- Review each modified/untracked file.
- Separate commits by concern:
  - production content/routes,
  - fallback and accessibility,
  - deployment/Docker,
  - Sentry,
  - Playwright tests,
  - docs,
  - cleanup/OSS readiness.
- Ensure generated/local files are not included.
- Confirm `.gitignore` covers:
  - `.next/`
  - `node_modules/`
  - `test-results/`
  - `playwright-report/`
  - `*.tsbuildinfo`
  - `next-env.d.ts`
  - `.claude/settings.local.json`

Already covered by `.gitignore` in current state:

- `test-results/`
- `playwright-report/`
- `.claude/settings.local.json`
- `*.tsbuildinfo`
- `next-env.d.ts`

Still present in working tree but ignored/generated:

- `tsconfig.tsbuildinfo`
- `.claude/settings.local.json`
- `test-results/`

Recommended action:

- Remove ignored generated files from local working tree before final status review.
- Keep `.claude/launch.json` only if it is generic enough for public contributors; otherwise remove
  or document it.

## UI / UX Findings

### Desktop Homepage

Observed:

- Hero is visually strong.
- WebGL canvas loads.
- No console warnings/errors.
- No horizontal overflow.
- Text is readable against the visual background.

Needs work:

- The scroll journey can settle into transitional positions where the previous section's UI remains
  partly visible while the next section begins.
- The current section snapping depends on Lenis velocity polling and proximity thresholds; it works,
  but it does not always feel deterministic under large scroll gestures.
- Add explicit visual regression/screenshot checks for settled scroll positions.

Recommended improvements:

- Add a deterministic "settle to section" integration test using known scroll positions.
- Consider a more direct section snapping model for the homepage journey.
- Tune `start`/`end` ScrollTrigger boundaries and the section snap threshold after real-device
  testing.

### Mobile Homepage

Observed:

- Hero layout works at 390x844.
- WebGL renders.
- No horizontal overflow.
- Phase text wraps cleanly.

Needs work:

- Mobile scroll snapping showed heading lag under single large scroll gestures.
- Visual transitions are heavier on mobile; current automated tests do not measure FPS.

Recommended improvements:

- Add real-device smoke tests for iOS Safari and Android Chrome.
- Add a manual device checklist with screenshots.
- Consider disabling section snap on low-tier mobile devices if it feels sticky or unpredictable.

### Phase Pages

Observed:

- `/genesis`, `/cultivation`, `/symbiosis`, `/horizon` load cleanly on desktop and mobile.
- No horizontal overflow.
- Cards and content spacing are now restored.
- Content is readable and well organized.

Needs work:

- Horizon has "Back to Home" at top and bottom. This is functional, but the bottom CTA could say
  "Return to full journey" to avoid feeling duplicated.
- There are no project detail pages, even for named near-term products like Hestia and Dionysus.
- There is no persistent site navigation or footer.
- There is no contact/intake flow, investor/contact link, or clear next action beyond phase
  exploration.

Recommended improvements:

- Add a compact footer with copyright/license, GitHub link after public release, contact route, and
  privacy/security links.
- Add project detail pages only after content is ready; otherwise keep phase pages as the canonical
  public surface.
- Add a public contact route or clearly state why there is no contact flow.

### Static Fallback

Observed:

- `/?visual=static` shows fallback.
- No canvas is present.
- Main content and links remain available.
- No console warnings/errors.

Needs work:

- Add screenshot coverage for the fallback hero.
- Consider using fallback screenshots as social-preview design references.

## Code / Architecture Findings

### 1. Quantum Morph Target Pipeline Is Not Actually Morphing

Evidence:

- `ScaleJourneyManager` generates `quantumToAtomicAttributes`.
- `QuantumField` accepts `morphTargets` and attaches attributes:
  - `aTargetPosition`
  - `aTargetType`
  - `aOrbitalRadius`
  - `aOrbitalSpeed`
  - `aOrbitalOffset`
  - `aOrbitalTilt`
- The vertex shader explicitly says:

```text
No position morph - particles stay in place and fade out
```

Impact:

- Extra arrays are generated and uploaded without producing the intended morph.
- The comments and implementation disagree.
- This costs memory/CPU and confuses future maintainers.

Recommended fix:

- Either implement the morph in the shader, or
- remove `particle-morphing.ts` usage from `QuantumField`/`ScaleJourneyManager` and document the
  transition as a crossfade.

### 2. Quality Downgrade May Not Fully Rebuild Scene Complexity

Evidence:

- `performanceMonitor` can call `setQualityTier(newTier)`.
- `GPUDetectionProvider` listens for `quality-adjusted` and updates provider state.
- `Scene` uses `qualitySettings` for canvas DPR, antialias, and bloom.
- `ScaleJourneyManager` reads `getQualitySettings()` directly instead of receiving settings as a
  prop from `Scene`.
- Existing particle geometries are created from the initial particle counts.

Risk:

- Runtime quality downgrade may update some settings but not necessarily rebuild all particle
  buffers or remount postprocessing in the expected way.

Recommended fix:

- Pass `qualitySettings` explicitly into `ScaleJourneyManager`.
- Use `key={qualitySettings.tier}` on the scene manager or on heavy scene groups if a tier change
  should remount geometry.
- Add a test or debug hook to force tier changes and verify particle counts/fallback behavior.

### 3. Hidden Scenes May Continue Running Frame Hooks

Evidence:

- `ScaleJourneyManager` toggles group visibility imperatively.
- Scene components use many `useFrame` hooks.
- `QuantumField` explicitly says it always animates regardless of active state.

Risk:

- Hidden/inactive scenes may continue consuming CPU/GPU frame work.
- This matters most on mobile and low-tier hardware.

Recommended fix:

- Gate expensive `useFrame` work behind active/visible refs.
- Consider mounting only nearby scenes instead of all scenes at once.
- Measure FPS and CPU/GPU load before and after.

### 4. `OrbitalHarmony.tsx` Is Too Large

Evidence:

- `components/scenes/OrbitalHarmony.tsx` is about 1,155 lines.

Risk:

- Hard to review, debug, and accept open-source contributions.

Recommended split:

```text
components/scenes/orbital/
  OrbitalHarmony.tsx
  Starfield.tsx
  ShootingStars.tsx
  Planet.tsx
  PlanetMaterials.ts
  orbit-config.ts
```

### 5. Randomized Procedural Visuals Are Not Deterministic

Evidence:

- Multiple scene files use `Math.random()` during geometry generation.

Impact:

- Visual output changes between reloads.
- Screenshot regression tests become noisy.
- Debugging visual changes is harder.

Recommended fix:

- Introduce a seeded random helper for procedural scene generation.
- Seed by scene name and tier.
- Keep deliberate live variation in shaders/time, not initial structure.

### 6. CSS Layering Must Stay Tailwind-Aware

Current state:

- The previous unlayered global reset that broke Tailwind spacing has been removed.
- Tailwind utilities now compute correctly.

Required ongoing rule:

- Put future resets in `@layer base`.
- Put reusable component classes in `@layer components` if they intentionally interact with
  Tailwind utilities.
- Avoid unlayered global rules that reset margin/padding or conflict with utilities.

## Testing Gaps

Current tests are useful and passing, but they are smoke tests. Add coverage for:

1. Real WebGL rendering.
   - Current route tests use `/?visual=static` for homepage accessibility.
   - Add at least one canvas-present/nonblank screenshot or pixel test.

2. Section snap behavior.
   - Verify settled scroll positions for hero, evolution, each phase, and belief.
   - Test both wheel-style and touch/mobile-style scroll behavior.

3. Visual regression.
   - Add baseline screenshots for:
     - desktop hero,
     - desktop evolution,
     - desktop phase section,
     - mobile hero,
     - mobile phase page,
     - static fallback.

4. Generated SEO assets.
   - Assert sitemap contains all phase URLs.
   - Assert robots points to the configured sitemap.
   - Assert manifest has expected icons.

5. Docker.
   - Ensure Docker build runs in CI.
   - Add local documentation for Docker daemon requirement.

6. Sentry.
   - Add a safe production test-event runbook.
   - Ensure source maps upload only when token exists.

7. Real devices.
   - iOS Safari smoke test.
   - Android Chrome smoke test.
   - Reduced-motion setting on a real device.
   - Low-power mode / lower-end device observation.

## Deployment And Security Tasks

### Deployment

Current deployment path is reasonable but not fully verified locally because Docker is unavailable.

Required:

- Start Docker Desktop or Docker daemon and run:

```bash
npm run docker:build
docker compose build
```

- Verify production on the VM:

```bash
curl -fsS https://innvt.com/api/health
curl -fsS https://innvt.com/robots.txt
curl -fsS https://innvt.com/sitemap.xml
```

- Confirm DNS for `innvt.com` and `www.innvt.com`.
- Confirm Certbot issuance and renewal.
- Confirm public HTTPS social previews.

### Security Headers

Current Nginx headers:

- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`

Missing or worth considering:

- `Strict-Transport-Security` after HTTPS is stable.
- `Content-Security-Policy`.
- `Cross-Origin-Opener-Policy`.
- `Cross-Origin-Resource-Policy`.

CSP needs care because Next.js, Sentry, inline styles, and WebGL assets can be sensitive to overly
strict rules.

### Secret Handling

Secret scan found only documented Sentry env var names, not actual secret values.

Keep these rules:

- Never commit `.env.production`.
- Keep `SENTRY_AUTH_TOKEN` only in CI/VM secrets.
- Keep the public Sentry DSN in env, not hardcoded.
- Add `SECURITY.md` before public launch.

## Content And Brand Tasks

### Tone And Claims

The copy is mostly careful, but long-horizon claims should remain under review.

Sensitive areas:

- Quantum teleportation as transportation.
- Universal language / Commune.
- Interspecies/universal community framing.
- Interplanetary expansion.

Recommended:

- Keep "current state" honesty blocks.
- Avoid implying research breakthroughs, products, partnerships, funding, or infrastructure that do
  not exist.
- Consider legal/reputation review before public launch.

### Missing Public Pages

Consider adding only if there is real content:

- `/about`
- `/contact`
- `/privacy`
- `/terms`
- `/license`
- `/projects/hestia`
- `/projects/dionysus`

Do not add empty pages just to look complete.

## Repository Actions Checklist

### P0 - Before Public Release

- [ ] Decide license.
- [ ] Add `LICENSE`.
- [ ] Remove or revise `"private": true` in `package.json`.
- [ ] Add package metadata: description, repository, homepage, bugs, license, keywords, engines.
- [ ] Replace/archive/delete stale `START_HERE.md`.
- [ ] Add `CONTRIBUTING.md`.
- [ ] Add `SECURITY.md`.
- [ ] Add `CODE_OF_CONDUCT.md` if accepting public contributions.
- [ ] Update README to reflect public/open-source status.
- [ ] Remove "All rights reserved" if incompatible with chosen license.
- [ ] Curate dirty worktree into intentional commits.
- [ ] Remove local/generated files from working tree before final status.
- [ ] Verify Docker build with Docker daemon running.
- [ ] Confirm public HTTPS deployment.
- [ ] Confirm Sentry production test event.
- [ ] Real-device test one iOS and one Android device.

### P1 - Product/UI Polish

- [ ] Tune homepage section snapping for deterministic settled states.
- [ ] Differentiate Horizon bottom CTA copy from top "Back to Home".
- [ ] Add footer with license/contact/security links.
- [ ] Decide whether a contact route is needed at launch.
- [ ] Add visual regression screenshots.
- [ ] Add canvas nonblank/pixel test for WebGL path.
- [ ] Add mobile scroll journey test or manual checklist.

### P2 - Architecture Cleanup

- [ ] Decide whether quantum-to-atomic should morph or crossfade.
- [ ] Remove dead morph target plumbing if crossfade is the desired behavior.
- [ ] Pass quality settings explicitly into scene manager.
- [ ] Remount or rebuild scene geometry when quality tier changes.
- [ ] Gate hidden scene `useFrame` work.
- [ ] Split `OrbitalHarmony.tsx`.
- [ ] Introduce seeded random generation for visual determinism.

### P3 - Deployment/Security Hardening

- [ ] Add HSTS after TLS is stable.
- [ ] Design and test CSP.
- [ ] Add public deployment runbook with rollback.
- [ ] Confirm Certbot renewal on VM.
- [ ] Confirm GitHub Actions Docker build.
- [ ] Add status/monitoring notes for uptime and Sentry.

## Recommended Public Repository Structure

Target:

```text
innvt-website/
  .github/
    workflows/
      ci.yml
  app/
  components/
  deploy/
  docs/
    deployment.md
    architecture.md
    testing.md
  lib/
  public/
  tests/
  types/
  .dockerignore
  .env.production.example
  .gitignore
  CODE_OF_CONDUCT.md
  CONTRIBUTING.md
  Dockerfile
  IMPLEMENTATION_ROADMAP.md
  LICENSE
  OPEN_SOURCE_WEBSITE_AUDIT.md
  README.md
  SECURITY.md
  docker-compose.yml
  package-lock.json
  package.json
  playwright.config.ts
  tsconfig.json
```

Keep out of public repo:

- Private server code.
- Production secrets.
- Personal `.claude/settings.local.json`.
- Local `.DS_Store`.
- `.next/`.
- `node_modules/`.
- Playwright reports.
- Internal operational docs unrelated to website deployment.

## Suggested Execution Order

1. Decide license and public repo name.
2. Fix open-source metadata and docs.
3. Replace `START_HERE.md`.
4. Curate commits.
5. Add missing tests for WebGL and snap behavior.
6. Clean WebGL architecture debt.
7. Verify Docker and production deployment.
8. Run real-device QA.
9. Publish repository.

## Evidence Snapshot

Commands run during this audit:

```bash
git status --short --branch
git remote -v
git log --oneline -5
rg --files -g '!node_modules/**' -g '!.next/**' -g '!test-results/**' -g '!package-lock.json'
npm run test:production
npm audit --audit-level=moderate
npm run docker:build
npm run start
```

Browser routes inspected:

```text
/
/?visual=static
/genesis
/cultivation
/symbiosis
/horizon
```

Current automated status:

```text
lint: pass
type-check: pass
build: pass
playwright: 20/20 pass
npm audit: 0 vulnerabilities
docker build: not verified locally; Docker daemon unavailable
```
