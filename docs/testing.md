# Testing and release verification

Use Node.js 22 with the checked-in npm lockfile. The browser suite exercises the production server, so build before running it in isolation:

```sh
npm ci
npm run test:e2e:install
npm run test:production
npm audit --audit-level=moderate
```

`test:production` is the application release check. It runs lint, TypeScript, production build, and browser verification; any additional targeted tests are listed in `package.json`. The dependency audit is separate and reports the current installed dependency graph.

## Browser checks

Playwright runs desktop Chromium and a mobile browser profile. Its coverage includes core routes, accessible content, keyboard navigation, internal links/history, reduced motion, forced static visuals, and generated endpoints. Additional journey and renderer checks cover position state and the WebGL path where the test environment permits it.

A mobile browser profile is a viewport/input simulation, not proof that iOS Safari or an Android GPU performs correctly. Software WebGL also cannot establish hardware frame-rate performance. Automated accessibility checks supplement keyboard and readable-layout review; they cannot establish every accessibility requirement.

## App and proxy together

Docker must be running. Compose 2.24.4+ is required by the local override:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml config --quiet
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
```

The proxy check verifies the five core page routes, application health, canonical URLs embedded at build time, sitemap/robots, manifest, security headers, and immutable static-asset caching. It checks both HTML and static assets because location-level Nginx headers can silently lose inheritance. CI runs this stack and retains diagnostics on failure.

After a manual run, stop it with the same Compose options followed by `down`. Do not remove certificate volumes from a production stack.

## Configuration checks

These checks do not need live certificates:

```sh
docker compose config --quiet
docker compose -f docker-compose.yml -f docker-compose.bootstrap.yml config --quiet
sh -n deploy/nginx/99-cert-renewal.sh
```

Production Nginx configuration must also pass `nginx -t` with certificates mounted on the VM. Follow the deployment runbook for the renewal dry run and reload-marker check.

## Manual release record

Record device/browser, release identifier, date, and outcome for each check:

| Check | Required evidence |
| --- | --- |
| iOS Safari | All routes, full journey, back navigation, readable copy, reduced-motion fallback |
| Android Chrome | Same flows, scrolling/touch behavior, observed animation performance |
| Desktop browser | Keyboard-only navigation, visible focus, 200% zoom, no overflow |
| Low-capability device | Usable fallback or reduced quality, no renderer crash |
| Public DNS/TLS | Both hostnames, canonical redirect, valid HTTPS, all discovery routes |
| Renewal | Certbot staging dry run and observed Nginx reload |
| Social preview | External service can fetch and display the generated PNG |
| Monitoring | Configured production Sentry project receives and resolves a deliberate test event |

These deployment/device checks are pending until the responsible operator provides the actual evidence. Do not convert a local browser pass or historical audit result into a claim of public deployment readiness.
