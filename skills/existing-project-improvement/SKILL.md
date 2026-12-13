---
name: existing-project-improvement
description: Structured workflow for onboarding onto, auditing, modernizing, or adding major features to an existing (brownfield) codebase without breaking production users. Use when improving an existing app instead of starting from scratch. Do not use for greenfield idea discovery.
license: MIT
metadata:
  version: "1.0.0"
  phase: "1-11 (brownfield)"
  category: "lifecycle"
---

# Existing Project Improvement (Brownfield Engineering)

Understand an existing product thoroughly before changing it, preserve working user value, and deliver incremental, regression-free upgrades.

## When to Use / Not Use
- **Use:** Adding major features, fixing systemic UX/architecture/security/performance debt, or modernizing an existing application.
- **Do not use:** Greenfield product discovery with no existing codebase.

## Inputs
- Existing repository, user's improvement goal, and any bug/review/analytics context.

## Execution Steps
1. **Inspect Before Touching Code:**
   - Map repository layout, tech stack, dependencies, entry points, data schema, tests, CI/CD, and existing docs.
   - Run existing tests/linters/builds first to establish a verified baseline.
2. **Diagnose Product & Technical Gaps:**
   - Evaluate the user's goal against real user journeys, UX friction, security/perf bottlenecks, and technical debt.
   - Challenge scope creep or unnecessary rewrites — prefer **incremental strangler/vertical-slice improvements** over risky big-bang rewrites unless evidence proves rewrite is strictly cheaper and safer.
3. **Create Minimal High-Value Change Spec:**
   - Document target behavior, affected files/callers, migration/backward-compatibility plan, rollback plan, and acceptance criteria.
   - Pause for user approval on major scope, schema, API-breaking, or stack changes.
4. **Implement Surgically (`../../core/03-anti-slop-standards.md`):**
   - Match existing codebase conventions; update every affected caller, test, fixture, and doc; add regression tests before/alongside changes.
5. **Verify & Audit:** Run full test/lint/build checks, security diff review (`security-audit`), and targeted `product-audit` on changed user journeys.

## Outputs
- Baseline diagnosis, incremental upgrade plan, tested implementation, synchronized documentation, and verification report.

## References
- `../../workflows/improve-existing-product.md`

## Validation & Exit Criteria
- Baseline verified; zero unintended regressions; backward compatibility & migrations safe; docs updated to match new behavior.
