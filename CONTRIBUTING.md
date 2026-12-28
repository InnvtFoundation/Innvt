# Contributing to the Innvt website

This repository contains the website and its deployable public-facing infrastructure. Keep unrelated private server systems, credentials, and internal operations outside it. A source license and public contribution intake remain pending owner decisions; this guide does not grant a reuse license.

## Setup and checks

Use Node.js 22, run `npm ci`, and start with `npm run dev`. Install browser dependencies with `npm run test:e2e:install`. Before submitting a change, run:

```sh
npm run test:production
npm audit --audit-level=moderate
```

Deployment changes should also pass the local Docker stack and `node deploy/check-local-stack.mjs`; see [deployment](docs/deployment.md). Include the commands run and any checks requiring external access in the change description.

## Make reviewable changes

- Use a descriptive branch and keep each change focused on a concrete behavior.
- Explain the problem, resulting behavior, and verification in pull requests. Include screenshots for material visual changes.
- Preserve readable DOM content and keyboard navigation. Check reduced motion, forced static mode, desktop, and mobile.
- Keep product copy in `lib/site-content.ts` and distinguish current work from future goals. Do not invent launches, partnerships, funding, or scientific results.
- Run `npm run assets:generate` after changing SVG social-preview/icon sources, inspect the PNG outputs, and include both source and generated assets.
- Put global resets in the Tailwind base layer; do not add unlayered rules that override spacing utilities.
- Keep geometry initialization reproducible and avoid frame work for inactive scenes.
- Never commit env files, credentials, local settings, build output, or test reports.

See [architecture](docs/architecture.md), [testing](docs/testing.md), and [community standards](CODE_OF_CONDUCT.md). Report potential vulnerabilities privately using [SECURITY.md](SECURITY.md).
