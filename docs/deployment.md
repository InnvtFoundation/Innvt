# Innvt Ubuntu VM deployment

The production stack is a Next.js standalone container behind Nginx, with Certbot renewing TLS certificates. Only the proxy publishes ports. The app runs as a non-root user and supplies `/api/health` for readiness checks.

## Prerequisites

- Ubuntu VM with a running Docker engine and Compose 2.24.4 or newer.
- DNS A records for `innvt.com` and `www.innvt.com` pointing to the VM. If AAAA records exist, IPv6 must also reach it.
- TCP ports 80 and 443 reachable from the Internet, plus administrative access to the VM.
- A clean release checkout, enough disk space for the current and previous images, and backups of the TLS volumes.
- `.env.production` copied from `.env.production.example`, with the canonical URL and optional Sentry project settings filled in.

`.env.production` is ignored by Git. The Compose `--env-file` flag supplies build interpolation as well as runtime configuration. Never put `SENTRY_AUTH_TOKEN` in this file; supply it to the build host's environment or secret manager.

## Local full-stack smoke run

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml up -d --build --wait
node deploy/check-local-stack.mjs
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml ps
```

Open [localhost:8080](http://localhost:8080). The override removes the runtime env file, sets the public canonical URL at build time, disables Sentry, skips Certbot, and replaces production ports with `127.0.0.1:8080`. It still uses the production app and security headers. To stop it:

```sh
docker compose -p innvt-local -f docker-compose.yml -f docker-compose.local.yml down
```

Use a separate Compose project name for production so local smoke tests cannot replace production containers or certificate volumes.

## First production deployment

1. Set a unique `INNVT_IMAGE_TAG` in `.env.production`, such as the release commit identifier, then build:

```sh
docker compose -p innvt --env-file .env.production config --quiet
docker compose -p innvt --env-file .env.production build --pull
```

2. Start the HTTP bootstrap configuration. The regular HTTPS configuration requires certificates and cannot start before issuance:

```sh
docker compose -p innvt --env-file .env.production -f docker-compose.yml -f docker-compose.bootstrap.yml up -d --wait web nginx
```

3. Obtain certificates. Replace `YOUR_CERTIFICATE_EMAIL` with the owner's real certificate-notification email. The explicit entrypoint bypasses the service's renewal shell:

```sh
docker compose -p innvt --env-file .env.production run --rm --entrypoint certbot certbot certonly --non-interactive --agree-tos --email YOUR_CERTIFICATE_EMAIL --webroot -w /var/www/certbot -d innvt.com -d www.innvt.com
```

4. Switch Nginx to HTTPS and start the renewal service:

```sh
docker compose -p innvt --env-file .env.production -f docker-compose.yml -f docker-compose.bootstrap.yml stop nginx
docker compose -p innvt --env-file .env.production up -d --force-recreate --wait nginx certbot
```

5. Validate the public deployment:

```sh
curl -fsS https://innvt.com/api/health
curl -fsS https://innvt.com/robots.txt
curl -fsS https://innvt.com/sitemap.xml
curl -fsSI https://www.innvt.com/
docker compose -p innvt --env-file .env.production ps
docker compose -p innvt --env-file .env.production logs --tail=100 web nginx certbot
```

Confirm redirects, route content, canonical URLs, certificate validity, and social-preview PNGs. The HTTPS configuration enables HSTS for the two served hostnames after valid certificates exist; it does not request preload or cover other subdomains.

## Sentry builds and verification

`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SENTRY_DSN`, and `NEXT_PUBLIC_SENTRY_ENVIRONMENT` are build-time values. Changing container env alone cannot change the browser bundle. Source-map upload is optional:

```sh
# Supply SENTRY_AUTH_TOKEN through your secret manager or secure shell environment.
docker compose -p innvt --env-file .env.production -f docker-compose.yml -f docker-compose.sentry.yml build --pull --no-cache
```

The token is mounted only for the Docker build instruction and is not copied into the final container. `SENTRY_ORG` and `SENTRY_PROJECT` identify the destination. Rebuild after changing these settings. See [Next.js environment variables](https://nextjs.org/docs/app/guides/environment-variables) and [Docker build secrets](https://docs.docker.com/build/building/secrets/).

The optional upload command deliberately disables build cache: supplying or changing a secret does not invalidate an earlier build layer, so a cached build without authentication could otherwise skip upload. [Docker documents this cache behavior](https://docs.docker.com/build/cache/invalidation/#build-secrets).

To verify a production event, use the Sentry project owner's approved test process or a temporary browser DevTools expression against the deployed app:

```js
setTimeout(() => { throw new Error('Innvt production monitoring verification'); }, 0);
```

Confirm that the deliberately generated error arrives in the correct production project with the expected environment and usable stack trace, then resolve the test issue. Do not add an unauthenticated public error-trigger endpoint. Receipt cannot be claimed until the configured Sentry project shows the event.

## Renewal and proxy reload

Certbot checks for eligible renewal every 12 hours. A successful renewal writes a marker in the shared webroot. Nginx's entrypoint watcher validates the configuration and reloads within 60 seconds, then removes the marker. A failed reload leaves it for retry and logs the error. The containers never mount the Docker socket. This follows Certbot's [deploy-hook model](https://eff-certbot.readthedocs.io/en/stable/using.html#renewing-certificates).

After first issuance, test renewal against the certificate authority's staging service:

```sh
docker compose -p innvt --env-file .env.production run --rm --entrypoint certbot certbot renew --dry-run --webroot -w /var/www/certbot
```

The dry run validates issuance; it does not replace the live certificate. Test the reload path separately with a marker:

```sh
docker compose -p innvt --env-file .env.production exec nginx touch /var/www/certbot/.certificate-renewed
docker compose -p innvt --env-file .env.production logs --since=2m nginx
```

Allow up to 60 seconds for the watcher and confirm its reload log. Back up the `innvt_certbot-etc` volume securely; certificate/account private keys belong in encrypted backups. Do not run `down -v` on production.

## Updates and rollback

Use a clean release checkout. Record the current image tag, retain that image, then set a new tag and build without changing the running app:

```sh
INNVT_IMAGE_TAG=NEW_RELEASE docker compose -p innvt --env-file .env.production build --pull
INNVT_IMAGE_TAG=NEW_RELEASE docker compose -p innvt --env-file .env.production up -d --no-build --wait
curl -fsS https://innvt.com/api/health
```

Replace `NEW_RELEASE` with the reviewed release identifier and persist the successful tag in `.env.production`. Check all page and metadata routes. This single-VM update can briefly interrupt requests; it does not promise zero downtime.

To restore the retained previous image without rebuilding changed source:

```sh
INNVT_IMAGE_TAG=PREVIOUS_RELEASE docker compose -p innvt --env-file .env.production up -d --no-build --pull never --wait
curl -fsS https://innvt.com/api/health
```

Restore the previous tag in `.env.production`. If the release changed deployment configuration or environment values, restore their matching reviewed versions as well. Keep previous images until the release is verified; avoid indiscriminate Docker pruning.

## Header and image maintenance

Security headers are defined once and explicitly included in both page and static-asset locations, since Nginx location-level `add_header` directives replace inherited headers. The CSP allows current Next.js inline bootstrapping with zero third-party CDN or external GPU benchmark hosts (`unpkg.com` eliminated). It is a compatibility policy, not a nonce-based strict CSP. [Nginx documents the inheritance rule](https://nginx.org/en/docs/http/ngx_http_headers_module.html#add_header).

The upstream uses Docker's internal DNS resolver and a shared upstream zone, so replacing the app container does not leave the proxy pinned to its old address. DNS is refreshed every five seconds; replacement can briefly interrupt traffic during that interval. This uses Nginx's [upstream resolve support](https://nginx.org/en/docs/http/ngx_http_upstream_module.html#server), available in the pinned version.

The images are pinned to `nginx:1.30.5-alpine` and `certbot/certbot:v5.8.0`, checked against the [official Nginx image catalog](https://raw.githubusercontent.com/docker-library/official-images/master/library/nginx) and [Certbot release](https://github.com/certbot/certbot/releases/tag/v5.8.0) on 2026-10-02. Review updates regularly and rerun the local stack checks before changing pins.

## Release gates

Local checks do not establish public launch readiness. Confirm production DNS/TLS, renewal dry run, external social previews, a real Sentry event when monitoring is enabled, and iOS Safari/Android Chrome smoke tests. Choose a source license and publish a private security-reporting channel before inviting public contributions.
