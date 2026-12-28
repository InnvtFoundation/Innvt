# Security reporting

This policy covers the Innvt website and the deployment files in this repository. The currently deployed release is supported; older snapshots may require upgrading before a fix is provided.

## Report privately

Do not post working exploits, credentials, private keys, or personal data in a public issue. Use the repository owner's established private channel. If GitHub private vulnerability reporting is enabled, use the repository's Security tab and its **Report a vulnerability** action.

A dedicated public security address has not yet been selected. Before making this repository public, the owner must enable GitHub private vulnerability reporting or publish a monitored private reporting channel here. No address or response-time commitment is assumed.

Include the affected route or component, release/commit, reproduction steps, expected impact, and a minimal proof of concept without sensitive data. Coordinate disclosure with the owner while a fix is prepared.

## Operator guidance

- Keep `.env.production`, certificate private keys, and monitoring authentication tokens outside version control.
- Supply Sentry upload authentication through BuildKit secrets, rather than build arguments or runtime env files.
- Review dependency and container-image updates regularly and verify each change before rollout.
- Use the [deployment runbook](docs/deployment.md) for TLS, renewal, rollback, and monitoring checks.

The local smoke stack establishes functional behavior; public DNS, TLS issuance, real monitoring delivery, and device checks remain deployment-specific gates.
