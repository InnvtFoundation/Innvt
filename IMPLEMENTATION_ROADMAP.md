# Innvt production roadmap

The website (`InnvtFoundation/Innvt`, Apache-2.0) is a Next.js `16.5.3` standalone abstract **Quantum Realm → Evolutionary Phases → Universe** WebGL experience showcasing Innvt's canonical products inside their respective Phases, paired with accessible DOM content, GPU-aware live WebGL (ON by default), graceful static fallbacks, and a hardened Traefik v3 / Docker deployment.

## Current implementation

- 7-chapter full-viewport deep-space `#000000` + champagne-gold cosmic journey (`QuantumField` → `CinematicAtom` → `MolecularNetwork` → `OrbitalHarmony` → `GalacticExpanse` → **Spiral Galaxy to Desert Tree Morph**).
- Phase-embedded belonging product showcases on `/` and dedicated `/genesis`, `/cultivation`, `/symbiosis`, `/horizon` phase galleries, plus `/technology`, `/products`, `/vision`, `/about`, `/trust`, `/contact`.
- WebGL ON by default (adaptive Tiers 1–3 via zero-CDN local WebGL2 probe), Lenis desktop smooth scroll + gentle wheel settling + `rememberHomeScroll`, and automatic static fallback for missing WebGL2, reduced motion, context loss, or explicit `Still visual` toggle.
- Hardened `next.config.ts` (HSTS, COOP, CORP, strict zero-`unpkg.com` CSP), Schema.org JSON-LD, generated `1200×630` deep-space OG PNGs, manifest, robots, sitemap, `/api/health`, and Apache-2.0 + NSA CNSA 2.0 `SECURITY.md` + `zero-leak-ci.yml`.
- Dev showcase deployment pipeline for `https://dev.innvt.in` (`BlueServer-Dev` behind Traefik v3 `blue-edge` with zero host `80`/`443` binding).

See [CHECKLIST.md](CHECKLIST.md) and [handover reconciliation](docs/handover-analysis.md) for the canonical task ledger and baseline evidence.

## Remaining external & production launch gates

- Supply verified public contact & private conduct reporting channels (`IW-Q7` / `IW-P2-09`) and live external product portal URLs (`IW-Q5`).
- Complete real physical iOS Safari & Android Chrome smoke checks (`IW-P3-04`, held until Mac-First sign-off).
- Execute production DNS/HTTPS/HSTS cutover (`innvt.in` / `innvt.com`), verify live TLS renewal, optional Sentry verification, and external social-preview checks (`IW-P3-05`–`IW-P3-08`).

Do not add invented contact addresses, unverified launch claims, or private backend/server code into this public OSS repository.
