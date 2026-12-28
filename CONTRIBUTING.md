# Contributing to the Innvt website

This repository contains the official Innvt corporate & umbrella website and its public-facing deployment infrastructure. Keep unrelated private server systems, credentials, and internal operations outside it. A source license and public contribution intake remain pending owner decisions (`[PENDING HUMAN INPUT]`); this guide does not grant a reuse license.

## Development environment (Antigravity IDE)

Use **Antigravity IDE** with Node.js 22, run `npm ci`, regenerate icon/OG PNGs when SVGs change (`npm run assets:generate`), and start with `npm run dev`. Install Playwright Chromium with `npm run test:e2e:install`.

Before pre-release submission, run:

```sh
npm run test:production
npm audit --audit-level=moderate
```

Deployment changes should also pass the local Docker stack and `node deploy/check-local-stack.mjs`; see [deployment](docs/deployment.md).

## Engineering rules

- Keep `app/page.tsx` and primary routes as Server Components; never eagerly import Three.js into initial client bundles.
- Keep all external factual channels, portal links, and license values parameterized in `lib/content/config.ts` — never invent contact addresses, launch claims, or license grants.
- Maintain WCAG 2.1 AA contrast and axe-core zero-violation parity across **both Dark & Light** Spatial Glassmorphism modes.
- Keep runtime network calls strictly first-party (zero third-party CDN fetches such as `unpkg.com`).
- Preserve brand sovereignty and exact canonical hex parity across all 4 substrate pillars and 9 Umbrella brands.
- Run `npm run assets:generate` after changing `public/icon.svg`, `public/apple-icon.svg`, or OG card definitions in `scripts/generate-assets.mjs`.
- Never commit `.env*` files (except `.env.production.example`), credentials, build output, or test reports.

See [architecture](docs/architecture.md), [testing](docs/testing.md), [SECURITY.md](SECURITY.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
