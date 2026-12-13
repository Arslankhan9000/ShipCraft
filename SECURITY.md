# Security Policy

## Reporting a Vulnerability

If you discover a security issue in ShipCraft's CLI scripts (`scripts/`), plugin manifests, hooks, or generated adapters:

1. **Do not** open a public issue with exploit details.
2. Report it privately through GitHub Security Advisories (**Security → Advisories → Report a vulnerability**) on this repository.
3. Include reproduction steps, affected files, and potential impact.

## Security Design Principles

- ShipCraft ships **zero third-party runtime dependencies** (standard Node.js 18+ built-ins only).
- `scripts/install.mjs` refuses to overwrite existing files unless `--force` is explicitly passed and refuses to install into its own repository root.
- ShipCraft skills never request account passwords, never bypass authentication/CAPTCHAs, and never authorize production deployments without explicit user approval.
