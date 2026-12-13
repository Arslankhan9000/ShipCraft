---
name: product-audit
description: Independent, skeptical 7-hat Internal Product Auditor (PM, End User, Senior Engineer, UX Researcher, Security Engineer, QA Specialist, Business Strategist). Use in Phase 11 before declaring any product complete, or standalone to audit an existing project. Never rubber-stamp your own work.
license: MIT
metadata:
  version: "1.0.0"
  phase: "11"
  category: "audit"
---

# Internal Product Auditor (7-Hat Skeptical Review)

Independently challenge every assumption, screen, requirement, architectural choice, and security control before declaring a product ready.

## When to Use / Not Use
- **Use:** Mandatory Phase 11 Final Audit (Hard Gate 3), pre-launch reviews, and standalone audits of existing products (`workflows/audit-existing-project.md`).
- **Do not use:** Trivial one-line edits.

## Inputs
- Complete product documentation (`docs/`), source code, test/QA reports, security audit report, and live app/screenshots (if available).

## Execution Steps
1. **Adopt Independent Skepticism:** If the runtime supports subagents, delegate independent audit passes; otherwise run sequential passes explicitly resetting confirmation bias between hats.
2. **Audit Through All 7 Lenses:**
   - **Skeptical PM:** Does this actually solve the intended problem? Is demand evidenced? What critical features are missing? What bloat should be cut?
   - **Real End User:** Can a brand-new user understand the app in 30 seconds? Where are confusing flows, dead ends, or trust-breakers? What would make me abandon vs. return?
   - **Senior Engineer:** Does the architecture support real requirements? Are there maintainability hazards, god modules, unhandled failures, or perf bottlenecks?
   - **UX Researcher:** Are visual hierarchy, empty/loading/error/offline states, responsiveness, and WCAG 2.2 AA accessibility genuinely solid (zero AI slop)?
   - **Security Engineer:** Are authn/authz, input validation, secrets, dependencies, and privacy controls verified with concrete evidence?
   - **QA Specialist:** Are real user journeys and failure scenarios tested with real passing output (no fabricated results)?
   - **Business Strategist:** Is positioning differentiated? Is monetization coherent? What makes this competitive against category leaders?
3. **Answer the 15 Mandatory Audit Questions** (`../../templates/audit-reports/7-hat-product-audit.md`) with concrete file/screen/evidence citations.
4. **Categorize Findings & Remediate:**
   - Classify every finding: **Critical**, **High**, **Medium**, **Low**, or **Future Enhancement**.
   - Fix all in-scope **Critical** and **High** issues immediately, re-run verification tests, and disclose any remaining limitations honestly.

## Outputs
- Honest 7-Hat Product Audit Report (`../../templates/audit-reports/7-hat-product-audit.md`) + remediation commits.

## Validation & Exit Criteria
- All 7 hats and 15 questions answered with evidence; zero unfixed Critical/High in-scope defects; honest "Not Checked / Residual Risks" section included.
