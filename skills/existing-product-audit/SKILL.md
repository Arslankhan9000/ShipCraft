---
name: existing-product-audit
description: Deep non-destructive repository intelligence (15-point code-path inspection), 13-dimension 0-100 baseline quality assessment, product gap analysis, and P0-P3 prioritization for existing applications. Use in Mode B or Mode C before modifying any existing product. Do not immediately rewrite code during an audit.
license: MIT
metadata:
  version: "2.0.0"
  phase: "mode-b-c"
  category: "audit"
---

# Existing Product Intelligence & Baseline Audit

Understand an existing application through actual execution paths and real measurements before proposing or implementing a single change.

## When to Use / Not Use
- **Use:** Mode C ("audit my app / find all problems / review architecture, UX, perf, security, tech debt") and the first stage of Mode B ("improve my existing app").
- **Do not use:** Greenfield product ideas with no codebase, or rewriting code before completing the baseline.

## Inputs
- Existing repository, optional live URL/app build, analytics/user feedback (if provided), and available measurement tools.

## Execution Steps
1. **15-Point Repository Intelligence (Read Real Code Paths — Never Judge by Folder Names Alone):**
   Inspect: (1) repo layout, (2) languages/frameworks, (3) real architecture & coupling, (4) entry points, (5) dependencies & lockfiles, (6) core modules, (7) data models/migrations, (8) API contracts, (9) authn/authz & session flows, (10) navigation & user journeys, (11) design system/tokens, (12) test suites, (13) CI/CD pipelines, (14) existing docs, (15) technical debt hotspots. Run existing tests/linters/builds when shell access exists.
2. **Establish Measured Baseline (`../../templates/modernization/baseline-quality-report.md`):**
   - Score the 13 dimensions (`../../core/05-quality-scoring-and-prioritization.md`) using real tools where available (Lighthouse, Web Vitals, bundle analyzer, DB `EXPLAIN`, static analysis, dependency audit, test runner).
   - Tag every score strictly as **`Measured`**, **`Expert`**, **`Estimated`**, or **`Unknown`**. Never invent numbers for unmeasured dimensions.
3. **Product Gap Analysis (3-Way Comparison):**
   - Compare: (a) what the product currently delivers, (b) what real users need, and (c) what competitive leaders provide.
   - Surface missing core workflows, onboarding friction, confusing nav, missing empty/error/offline states, unnecessary bloat to *remove*, and high-leverage differentiation opportunities.
4. **Prioritize P0–P3 (`../../core/05-quality-scoring-and-prioritization.md`):**
   - Rank findings by user/business/security/perf impact vs. effort and regression risk. Put `P0` security/data/broken-core issues ahead of `P3` visual polish.
5. **Present Non-Destructive Report:** Stop and review prioritized findings with the user before making major modifications.

## Outputs
- Evidence-backed Baseline Quality Report (`docs/baseline-quality-report.md`), Product Gap Analysis, Technical Debt Register, and P0–P3 Improvement Plan.

## Validation & Exit Criteria
- Execution paths traced with `file:line` citations; every dimension tagged `Measured/Expert/Estimated/Unknown`; zero unapproved code edits during Mode C audit.
