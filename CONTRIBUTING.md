# Contributing to the Innvt website

This repository (`InnvtFoundation/Innvt`) is licensed under the **Apache License, Version 2.0** ([LICENSE](LICENSE)) and contains the official abstract Quantum-to-Universe Innvt website and its public deployment scaffolding. Keep strictly private server operations, credentials, `Deployment/`, and `_private/` artifacts completely outside Git.

## Development environment (Antigravity IDE)

Use **Antigravity IDE** with Node.js 22, run `npm ci`, regenerate icon/OG PNGs when SVGs change (`npm run assets:generate`), and start with `npm run dev`. Install Playwright Chromium with `npm run test:e2e:install`.

Before pre-release submission, run:

```sh
npm run test:production
npm audit --audit-level=moderate
```

Deployment changes should also pass the local Docker stack and `node deploy/check-local-stack.mjs`; see [deployment](docs/deployment.md).

## Engineering rules

- Preserve the **abstract deep-space `#000000` + champagne-gold Quantum Realm → Phases → Universe** living WebGL experience (ON by default when WebGL2 is present; never convert `/` into a corporate SaaS card grid or cover the 3D canvas).
- Keep all unconfirmed external contact/conduct channels and portal links parameterized in `lib/content/config.ts` — never invent email addresses or launch claims.
- Maintain WCAG 2.1 AA contrast (`>= 4.5:1`) and axe-core zero-violation parity across all 11 routes over `#000000` and dark obsidian glass.
- Keep runtime network calls strictly first-party (zero third-party CDN fetches such as `unpkg.com`) and preserve HSTS + hardened CSP headers.
- Preserve canonical ecosystem names (`Ava Core`, `Ava`, `Omega OS`, `Framework`, `Tapal`, `Kanakkupilla`, `Aquavelle`, `Brahmand`, `Rashtreeya`, `Palma`, `Godha` + `Puliyanmakkal Shotokan Karate`, `Folium`, `MinistersOfState`, `Veillumina`).
- Run `npm run assets:generate` after changing `public/icon.svg`, `public/apple-icon.svg`, or OG card definitions in `scripts/generate-assets.mjs`.
- Never commit `Deployment/`, `_private/`, `Handover/`, `artifacts/`, `.env*` files (except `.env.production.example`), credentials, build output, or test reports.

See [AGENTS.md](AGENTS.md), [architecture](docs/architecture.md), [testing](docs/testing.md), [SECURITY.md](SECURITY.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
