---
name: product-management
description: Requirements engineering, user stories, acceptance criteria, adaptive project documentation (docs/00..20), and requirement-to-test traceability. Use in Phase 3 after research is approved and before UX design or coding starts. Do not use to skip discovery or write application code.
license: MIT
metadata:
  version: "1.0.0"
  phase: "3"
  category: "product"
---

# Product Management & Requirements Engineering

Translate validated discovery and competitor intelligence into an unambiguous, complete, traceable product specification.

## When to Use / Not Use
- **Use:** Phase 3 (Product Definition) and whenever scope, requirements, or acceptance criteria change.
- **Do not use:** Generating empty boilerplate docs that add no decisions, or starting implementation before Phase 6 approval.

## Inputs
- Approved problem definition (`docs/00`, `docs/01`), market research (`docs/02`), and competitor analysis (`docs/03`).

## Execution Steps
1. **Right-Size the `docs/` Suite:** Adapt the `docs/00..20` structure (`../../templates/project-docs/`) to project scope. Never create empty placeholder files.
   - *Small tool/CLI:* `00-product-vision`, `06-product-requirements`, `11-system-architecture`, `16-testing-strategy`, `20-implementation-roadmap`.
   - *Full product:* Complete adaptive set covering vision, problem, research, personas, stories, PRD, feature specs, flows, screens, design system, architecture, DB, API, threat model, perf, testing, deployment, risks, metrics, roadmap, plus `decisions/` (ADRs) and `diagrams/`.
2. **Define Complete Requirements (`docs/06-product-requirements.md` & `docs/07-feature-specifications.md`):**
   - Functional requirements with unique IDs (`REQ-001`, `REQ-002`...).
   - Non-functional requirements (latency, availability, security, accessibility, offline, privacy).
   - User stories with testable Given/When/Then acceptance criteria.
   - Explicit business rules, dependencies, constraints, edge cases, failure scenarios, and **Out of Scope** (`v1` vs. `later`).
3. **Verify Product Completeness (No Prototype Blind Spots):**
   - Check every relevant lifecycle surface: welcome/onboarding, auth & account recovery, permissions, core navigation, main & detail views, search/filter, notifications, profile/settings, billing/subscriptions, help/support, privacy/data export/deletion, empty/loading/error/offline states. Include only what fits the product, but justify every omission.
4. **Establish Traceability:** Link every `REQ-xxx` → user flow/screen → architecture component → test case ID (`TEST-xxx`).

## Outputs
- Populated `docs/00..07`, `docs/18-risk-register.md`, `docs/19-success-metrics.md`, `docs/20-implementation-roadmap.md`.

## References & Templates
- `../../templates/project-docs/`
- `../../core/03-anti-slop-standards.md`

## Validation & Exit Criteria
- Every requirement has an ID and testable acceptance criteria; out-of-scope is explicit; failure/empty/edge states are specified; zero empty boilerplate docs.
