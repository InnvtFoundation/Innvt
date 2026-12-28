# Innvt production roadmap

The website is a Next.js 16 brand journey with four phase pages, accessible DOM content, GPU-aware visuals, static fallbacks, and a deployable Docker/Nginx stack. The old Option A research plan has been superseded.

## Current implementation

- Shared phase content and substantive project cards.
- Navigation, phase exploration, motion preferences, and usable static fallback.
- Position-derived visual crossfades, history restoration, quality-aware scene buffers, and inactive scene frame gating.
- Generated route metadata, social assets, manifest, robots, sitemap, and health endpoint.
- Optional browser/server/edge Sentry integration with build-time public configuration.
- Docker standalone image, local HTTP full-stack mode, production HTTPS bootstrap, and renewal-triggered proxy reload.
- Application verification, dependency audit, browser checks, and Docker proxy smoke checks in CI.
- Current onboarding, architecture, testing, contribution, and deployment documentation.

See [handover reconciliation](docs/handover-analysis.md) for the requirement-by-requirement analysis and final verification evidence. The historical June audit remains an earlier snapshot.

## Owner and deployment gates

- Choose the source license and final public repository identity; the website's npm package remains private to prevent accidental publication.
- Configure the public contact channel and private security/conduct reporting route.
- Deploy to the actual Ubuntu VM after DNS is ready, issue real TLS certificates, and verify redirects and discovery routes over public HTTPS.
- Run Certbot's staging renewal test and verify the Nginx reload path.
- Verify a real production Sentry event when monitoring is enabled.
- Record iOS Safari and Android Chrome real-device smoke checks, including reduced motion and animation performance.
- Confirm at least one external social-preview rendering.

## Future scope

Individual project detail pages require substantive reviewed content. Contact/intake workflows require an owner-defined public channel and conversion goal. Analytics beyond error monitoring and private backend systems remain separate product decisions.

Do not add placeholder product pages, invented contact addresses, scientific results, licensing grants, or infrastructure claims to make the site appear more complete.
