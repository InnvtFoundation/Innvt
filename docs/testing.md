# Testing and release verification

Use **Antigravity IDE** with Node.js 22 and the checked-in npm lockfile.

```sh
npm ci
npm run assets:generate
npm run test:e2e:install
npm run test:production
npm audit --audit-level=moderate
```

During intermediate development waves, execute targeted tests (`npx playwright test tests/e2e/product.spec.ts` or `--grep`) alongside `npm run lint` and `npm run type-check`; reserve the full unfiltered `npm run test:production` sweep for pre-release gates.

## Browser & Accessibility Coverage

Playwright runs Desktop Chrome and Mobile Pixel 5 profiles across all **11 public routes**:
- `tests/e2e/production.spec.ts` — axe-core WCAG 2.1 AA accessibility (`0` violations) in **both Dark & Light modes**, zero console warnings/errors, zero third-party `unpkg.com` requests, non-reloading Theme & Still Mode toggles, reduced-motion static fallback.
- `tests/e2e/product.spec.ts` — Zero horizontal overflow across viewports (including narrow `320×480`), canonical CSS brand color token verification (`Ava` Violet, `Omega OS` Sapphire Blue, `Tapal` Coral, `Kanakkupilla` Gold, `Brahmand` Sage Green), all 4 pillars + 9 sovereign brands + `Puliyanmakkal Shotokan Karate` + `Bevy Pure Rust`, Genesis R&D shelf without `Innvt Optics`, parameterized `[PENDING HUMAN INPUT]` contact channels, blocked storage resilience, and mobile menu drawer.
- `tests/e2e/metadata.spec.ts` — 11-route `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, Schema.org JSON-LD validation, unique canonicals, valid `1200×630` PNG OG previews, CSP without `unpkg.com`, and `404` recovery.
- `tests/e2e/visuals.spec.ts` — Lazy WebGL pixel verification (`/?visual=webgl`), live `quality-adjusted` tier rebuilds, missing WebGL2 fallback, and lost WebGL context recovery.

## Full-Stack Proxy Smoke Check

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml down
```

## Manual Pre-Release Gates

Real iOS Safari, Android Chrome, public DNS/TLS issuance, Certbot staging renewal dry run, live Sentry event verification, and external social-preview checks remain explicit pre-release gates tracked in [CHECKLIST.md](../CHECKLIST.md).
