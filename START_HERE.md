# Start here

This repository contains the Innvt website: an accessible scroll journey, four strategic phase pages, and a Docker/Nginx deployment. The [October handover reconciliation](docs/handover-analysis.md) records the current implementation and verification. The older Option A research guide has been superseded. The historical June audit remains in `OPEN_SOURCE_WEBSITE_AUDIT.md`; its paths and verification results describe that earlier snapshot.

## Run the website

Use Node.js 22 and npm:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For the production server, run `npm run build` followed by `npm run start`.

To run the production app and HTTP proxy together without certificates or production secrets:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
```

Open [localhost:8080](http://localhost:8080). Docker Desktop or a Docker daemon must be running, with Docker Compose 2.24.4 or newer. Stop this stack with the same Compose options followed by `down`.

## Verify changes

```sh
npm run test:e2e:install
npm run test:production
npm audit --audit-level=moderate
```

The browser tests use a production build. See [testing](docs/testing.md) for the checks and remaining device/deployment gates.

## Find the implementation

| Path | Purpose |
| --- | --- |
| `app/` | Next.js routes, metadata, global styles, and health endpoint |
| `lib/site-content.ts` | Shared phase content and canonical site URL |
| `components/dom/` | Accessible page content and visual fallback |
| `components/scenes/` | Decorative Three.js journey |
| `components/shared/` | GPU quality, scrolling, motion preferences, error boundaries |
| `tests/e2e/` | Playwright and axe verification |
| `deploy/`, `docker-compose*.yml` | Nginx proxy, TLS renewal, and local smoke stack |

Read [architecture](docs/architecture.md), [contributing](CONTRIBUTING.md), and [deployment](docs/deployment.md) before changing those areas. Keep future private server projects and their secrets outside this repository.

## Publication decisions

The owner must choose a source license before this repository is advertised as open source. No reuse grant has been selected. The npm `private` flag prevents accidental package publication and can remain enabled for a public website repository. A public contact channel and private security-reporting channel also require owner configuration before launch.
