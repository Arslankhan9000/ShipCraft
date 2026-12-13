# Workflow: New Product (Idea to Production-Grade Software)

> **Entry Condition:** User proposes a new product or selects an opportunity from `workflows/research-idea.md`.  
> **Core Rule:** Follow `../core/00-operating-constitution.md` and `../core/01-lifecycle-and-gates.md`. Never skip Hard Gates 1, 2, or 3.

## Phase-by-Phase Execution

1. **Phase 1 — Discovery (`skills/product-discovery`):**
   - Ask 3–5 focused conversational questions (problem, audience, current workaround, platform, business model, constraints, differentiation).
   - Challenge weak assumptions constructively. Draft `docs/00-product-vision.md` & `docs/01-problem-definition.md`.
2. **Phase 2 — Research (`skills/market-research` + `skills/competitor-intelligence`):**
   - Validate demand with real evidence (label facts vs. assumptions + confidence levels).
   - Query `node scripts/search-kb.mjs <category>` to study 2–3 category leaders.
   - Reverse-engineer competitor observable screen flows and mine negative reviews → `docs/02-market-research.md`, `docs/03-competitor-analysis.md`.
   - **HARD GATE 1:** Present findings and confirm product direction/positioning with the user.
3. **Phase 3 — Product Definition (`skills/product-management`):**
   - Create adaptive `docs/05-user-stories.md`, `docs/06-product-requirements.md`, `docs/07-feature-specifications.md`, `docs/18-risk-register.md`, `docs/19-success-metrics.md`.
   - Ensure full lifecycle completeness (onboarding, auth/recovery, core flows, settings, privacy, empty/loading/error/offline states) and explicit Out of Scope.
4. **Phase 4 — Product Design (`skills/ux-research` + `skills/ui-design`):**
   - Produce `docs/04-user-personas.md`, `docs/08-user-flows.md`, `docs/09-screen-inventory.md`, and `docs/10-ux-design-system.md` (zero AI slop, WCAG 2.2 AA, native platform conventions).
5. **Phase 5 — Architecture (`skills/system-design` + `database-engineering` + `api-engineering` + `security-audit` + `performance-engineering`):**
   - Present objective stack recommendation with trade-offs. Produce `docs/11-system-architecture.md`, `docs/12-database-design.md`, `docs/13-api-specification.md`, `docs/14-security-threat-model.md`, `docs/15-performance-requirements.md`, `docs/16-testing-strategy.md`, `docs/20-implementation-roadmap.md`, and ADRs.
6. **Phase 6 — Review & Approval (`skills/shipcraft-orchestrator`):**
   - Challenge gaps and unresolved risks.
   - **HARD GATE 2:** Get explicit user approval on spec, design direction, and tech stack before writing production code.
7. **Phase 7 — Implementation (`web` / `mobile` / `backend` / `database` / `api` skills):**
   - Build incrementally in vertical slices (tokens/shell → core loop → secondary screens → edge states). Apply YAGNI & surgical modularity.
8. **Phase 8 — Testing & QA (`skills/testing-qa`):**
   - Implement and run unit, integration, API, E2E, a11y, and edge-case tests. Record real command outputs.
9. **Phase 9 — Security & Performance (`skills/security-audit` + `skills/performance-engineering`):**
   - Run evidence-backed security audit (with second-check filter) and profile hot paths against `docs/15` budgets.
10. **Phase 10 — Release Engineering (`skills/devops-cicd`):**
    - Configure CI/CD PR checks, dependency/security scans, release tagging, and rollback runbook (`docs/17-deployment-strategy.md`). Never deploy to production without explicit authorization.
11. **Phase 11 — Final 7-Hat Audit (`skills/product-audit`):**
    - **HARD GATE 3:** Run the skeptical 7-hat audit (15 questions), fix all Critical/High in-scope issues, re-run verification tests, and report honest residual risks.
