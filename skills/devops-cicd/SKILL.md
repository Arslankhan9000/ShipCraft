---
name: devops-cicd
description: Production-grade CI/CD pipelines, PR quality gates, dependency/security scanning, release engineering, environment promotion, and rollback strategies. Use in Phase 10 or when setting up deployment workflows. Never deploy to production without explicit user authorization.
license: MIT
metadata:
  version: "1.0.0"
  phase: "10"
  category: "release"
---

# DevOps, CI/CD & Release Engineering

Automate repeatable verification, safe builds, and controlled releases while protecting secrets and production environments.

## When to Use / Not Use
- **Use:** Phase 10 (Release Engineering), configuring GitHub Actions / GitLab CI / Buildkite, containerization, environment configs, and rollback runbooks.
- **Do not use:** Automatically deploying to production or modifying live cloud credentials without explicit user authorization.

## Inputs
- `docs/11-system-architecture.md`, `docs/16-testing-strategy.md`, target hosting platform, and repository structure.

## Execution Steps
1. **Design Deployment & Release Strategy (`docs/17-deployment-strategy.md`):**
   - Define environments (`local`, `preview/staging`, `production`), configuration/secret boundaries, database migration execution order, health checks, and rollback procedures.
   - Choose the simplest hosting topology that meets reliability and cost requirements (avoid premature Kubernetes).
2. **Configure Pull Request Quality Gates (e.g., `.github/workflows/ci.yml`):**
   - Linting & formatting check.
   - Static type checking / compilation.
   - Automated unit, integration, and E2E tests (with caching and deterministic lockfile installs).
   - Security scanning & dependency auditing (SAST, secret scanning, `npm audit` / `pip-audit` / `govulncheck` / OSV).
   - Production build verification & artifact generation.
3. **Configure Controlled Release & Rollback:**
   - Semantic version tagging (`vX.Y.Z`), changelog updates, immutable build artifacts, and environment protection rules (manual approval gate for production).
   - Document exact rollback steps (previous artifact redeploy + backward-compatible DB migration rule).
4. **Secret & Supply-Chain Hygiene:**
   - Pin third-party GitHub Actions to commit SHAs or trusted major versions; use least-privilege `permissions:` blocks; never echo secrets in logs; provide `.env.example` with dummy placeholders only.

## Outputs
- `docs/17-deployment-strategy.md`, CI/CD workflow files, `.env.example`, and release/rollback runbook.

## Validation & Exit Criteria
- Workflow syntax validated; all PR checks wired; secrets isolated; rollback documented; zero unauthorized production deployments.
