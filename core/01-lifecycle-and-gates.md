# Core 01: 11-Phase Lifecycle & Quality Gates

Every new product or major feature follows this adaptive 11-phase lifecycle. Small utilities may condense documentation proportionally, but **no phase's core exit criteria may be silently skipped**.

## Phase Matrix

| Phase | Primary Skills | Core Deliverables | Exit Criteria (Must Be True Before Advancing) |
|---|---|---|---|
| **1. Discovery** | `product-discovery` | Problem statement, target audience, constraints, success criteria | Problem, user, current workaround, and differentiation hypothesis are explicit and confirmed by user. |
| **2. Research** | `market-research`, `competitor-intelligence` | Market evidence, 5 scored opportunities (if autonomous), competitor screen flows, negative review themes | Evidence separated from assumptions; confidence levels cited. **HARD GATE 1:** User selects idea/direction. |
| **3. Product Definition** | `product-management` | Adaptive `docs/00..07` (vision, PRD, user stories, acceptance criteria, feature specs, out-of-scope) | Functional + non-functional requirements, edge cases, and failure states are traceable and unambiguous. |
| **4. Product Design** | `ux-research`, `ui-design` | `docs/08..10` (user flows, screen inventory, design direction, tokens, states, a11y spec) | Every screen has a clear purpose; empty/loading/error/offline states defined; zero generic AI slop. |
| **5. Architecture** | `system-design`, `database-engineering`, `api-engineering`, `security-audit` | `docs/11..15` (stack trade-offs, diagrams, ER schema, API contracts, threat model, perf budgets) | Simplest sound architecture chosen; trade-offs documented; threat model covers trust boundaries. |
| **6. Review & Approval** | `shipcraft-orchestrator`, `product-audit` | Gap review, assumption challenge, `docs/18..20` (risks, metrics, roadmap) | Major ambiguities resolved. **HARD GATE 2:** User explicitly approves spec, UX direction, and tech stack. |
| **7. Implementation** | `web-engineering`, `mobile-engineering`, `backend-engineering`, `database-engineering`, `api-engineering` | Production code built incrementally in vertical slices with traceability to specs | Code compiles/typechecks cleanly; surgical modularity; no hardcoded secrets or unhandled errors. |
| **8. Testing & QA** | `testing-qa` | Unit, integration, API, E2E, a11y, edge-case, and regression tests | Real test runs executed and passing (or explicit disclosure if runtime unavailable); real user journeys verified. |
| **9. Security & Performance** | `security-audit`, `performance-engineering` | Evidence-backed security audit + remediation report; profiled perf check against budgets | Zero unmitigated Critical/High vulnerabilities; performance claims backed by real profiling/measurements. |
| **10. Release Engineering** | `devops-cicd` | CI/CD workflows, lint/type/test/security PR gates, rollback plan, deployment docs | Pipelines validated; secrets protected; **never deploy to production without explicit user authorization**. |
| **11. Final Audit** | `product-audit` | Independent 7-hat Internal Product Audit report (Critical/High/Med/Low/Future) | **HARD GATE 3:** All Critical & High in-scope defects fixed and re-verified; remaining limitations disclosed honestly. |

## Anti-Theater Rule
**Never mark a phase complete merely because markdown files or code files were created.** Verify every exit criterion against the actual artifacts, code, and test outputs.

## Brownfield / Existing Project Entry
For existing codebases, start with `workflows/improve-existing-product.md` or `workflows/audit-existing-project.md` (using `skills/existing-project-improvement/SKILL.md`), which maps discovery and architecture directly onto the existing codebase before planning incremental changes.
