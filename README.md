# Innvt — Build Beyond

Innvt is a Next.js 16 and React 19 website with an accessible scroll-driven quantum-to-cosmic journey. Three.js, React Three Fiber, GSAP, and Lenis provide the visual layer; DOM content and a static fallback keep the website usable across devices and motion preferences.

Start with [START_HERE.md](START_HERE.md). Content lives in `lib/site-content.ts`; speculative phases are labeled as future plans.

## Routes

| Route | Content |
| --- | --- |
| `/` | Build Beyond journey and phase exploration |
| `/genesis` | Hestia, Dionysus, Yggdrasil, Education, Sports, Optics, Journey, Reminiscence, Drop |
| `/cultivation` | Vidya, Economy, Habitat, Care |
| `/symbiosis` | Transit, Energy, Agri |
| `/horizon` | Expansion, Commune |
| `/api/health` | Application health and release version |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Generated discovery and application metadata |

## Run locally

Node.js 22 is the supported development and deployment version.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For a production run:

```sh
npm run build
npm run start
```

To run the complete local production stack, including Nginx:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
```

Open [localhost:8080](http://localhost:8080). This mode uses local HTTP, requires no certificates or production env file, and binds the proxy to the loopback interface. Docker must be running; Compose 2.24.4+ is required. Stop it with:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml down
```

## Verification

```sh
npm run test:e2e:install
npm run test:production
npm audit --audit-level=moderate
```

CI runs the application checks, dependency audit, Docker stack build, and proxy smoke checks. [Testing notes](docs/testing.md) describe what those checks establish and the real-device gates.

The [handover reconciliation and completion record](docs/handover-analysis.md) maps the supplied context to the current code and records the latest local verification.

## Production behavior

- WebGL is decorative; accessible DOM content remains available.
- Reduced-motion and unsupported-device paths use the static visual fallback.
- `?visual=static` forces the fallback for QA.
- Browser back to the homepage restores the saved journey position once.
- Desktop wheel scrolling settles near homepage section boundaries; touch, keyboard, reduced-motion, and phase routes retain native behavior. Direct fragment links honor their target.
- The header's visual-mode control lets visitors choose animated or still visuals.
- Sentry is optional and disabled when no public DSN is configured.

## Deployment and configuration

The production target is an Ubuntu VM with Docker, Nginx HTTPS, and Certbot. Follow [the deployment runbook](docs/deployment.md) for first issuance, updates, renewal, and image rollback. First-time deployment requires HTTP bootstrap before starting the HTTPS configuration.

Copy `.env.production.example` to `.env.production` on the deployment host, then use `docker compose --env-file .env.production ...`. Public site and Sentry settings are passed into the build because Next.js embeds them in browser bundles. Rebuild the image after changing public settings. Pass `SENTRY_AUTH_TOKEN` as a BuildKit secret through the optional `docker-compose.sentry.yml`; keep it out of runtime env files.

The design uses a black background, white foreground, champagne-gold accents, and restrained dark panels. [Architecture](docs/architecture.md) explains the scene and fallback paths.

## Contributions and publication

See [contributing](CONTRIBUTING.md), [security](SECURITY.md), [community standards](CODE_OF_CONDUCT.md), and [release notes](CHANGELOG.md).

The source license is pending an owner decision. No open-source reuse grant is made until a license is added. `package.json` remains `private: true` to prevent accidental npm publication; that flag does not control GitHub repository visibility. Private server code, credentials, and unrelated internal operations belong outside this website repository.

Copyright © 2025–2026 Innvt. All rights reserved pending the license decision.
