# Workflow: Improve Existing Product (Brownfield)

> **Entry Condition:** User has an existing codebase and wants to add major features, upgrade UX/UI, fix architectural/performance/security debt, or modernize the product.

## Execution Steps

1. **Inspect & Baseline (`skills/existing-project-improvement`):**
   - Map repository architecture, tech stack, dependencies, data schema, tests, and CI.
   - Run existing lint/typecheck/test/build commands to establish a verified baseline.
2. **Targeted Discovery & Diagnosis (`skills/product-discovery` + `skills/product-audit`):**
   - Clarify user goals, user pain points, and constraints.
   - Audit existing UX, architecture, security, and test coverage to uncover root causes (not just symptoms).
3. **Propose Incremental Plan (Hard Gate):**
   - Prefer vertical-slice incremental improvements over risky big-bang rewrites.
   - Specify changed requirements, affected callers/migrations, rollback safety, and acceptance criteria.
   - Get user approval before breaking API/schema changes or major stack additions.
4. **Implement Surgically:**
   - Use relevant engineering skills (`web`, `mobile`, `backend`, `database`, `api`) following existing project conventions.
   - Add regression tests for existing behavior before modifying fragile modules.
5. **Verify & Audit (`skills/testing-qa` + `skills/security-audit` + `skills/product-audit`):**
   - Run full test suite + diff security review + targeted 7-hat audit on changed user journeys.
   - Synchronize `docs/` and `README.md` with the updated system.
