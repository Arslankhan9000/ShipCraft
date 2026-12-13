# Workflow: Standalone Existing Project Audit

> **Entry Condition:** User asks for a comprehensive audit of an existing product, codebase, architecture, UX, security, or readiness before launch.

## Execution Steps

1. **Scope & Capability Check (`core/02-capability-detection.md`):**
   - Inspect repository structure, docs, build/test setup, and deployment configs.
   - Clearly state what can be verified dynamically vs. statically.
2. **Parallel / Sequential Deep Audits:**
   - **Product & UX Audit (`skills/product-audit` + `skills/ui-design`):** Evaluate problem fit, onboarding, user journeys, missing states, visual craft, and accessibility.
   - **Architecture & Performance Audit (`skills/system-design` + `skills/performance-engineering`):** Evaluate modularity, DB queries/indexes, failure handling, complexity, and operational cost.
   - **Security Audit (`skills/security-audit` Mode B):** Trace trust boundaries, authn/authz, injection, secrets, and locked dependencies with second-check false-positive filtering.
   - **QA & Release Audit (`skills/testing-qa` + `skills/devops-cicd`):** Execute existing test suites, measure coverage of critical journeys, and audit CI/CD & rollback readiness.
3. **Synthesize Unified Report (`templates/audit-reports/7-hat-product-audit.md`):**
   - Categorize all findings as `Critical`, `High`, `Medium`, `Low`, or `Future Enhancement` with concrete `file:line` / screen evidence and smallest effective remediation steps.
   - Explicitly include **What Was Not Checked & Residual Risks**.
4. **Remediate (If Authorized):** Fix approved Critical/High items and re-run verification tests.
