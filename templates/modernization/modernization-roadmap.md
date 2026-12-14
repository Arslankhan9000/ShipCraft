# Modernization Roadmap & Component Disposition Matrix

- **Project:** `<Name>`
- **Date:** `<YYYY-MM-DD>`
- **Strategy:** `<Incremental Refactor / Strangler-Fig Migration / Targeted Replacement>`

## Component Disposition Matrix (Keep / Improve / Refactor / Replace / Remove)
| Component / Module | Current State & Debt | Verdict | Rationale, Migration Risk & Expected Benefit | Compatibility & Rollback Plan |
|---|---|---|---|---|
| `<e.g., Auth Service>` | `<Session bug, outdated crypto>` | `Refactor` | `<Fix token rotation in-place; low blast radius>` | `<Dual-verify tokens during 24h window>` |
| `<e.g., Legacy XML Export>` | `<0 active users, 2k LOC>` | `Remove` | `<Verified unused via logs; eliminates parser CVE>` | `<Git revert / feature flag off>` |

## Phased Incremental Execution Plan
1. **Wave 1 (P0 — Safety Net & Critical Risks):** Add characterization tests; resolve P0 security/data/core-workflow defects.
2. **Wave 2 (P1 — High-Impact UX, Performance & Architecture):** Execute highest impact-vs-effort improvements with before/after measurements.
3. **Wave 3 (P2 — Debt Reduction & Maintainability):** Clean up secondary debt, upgrade dependencies, synchronize docs.
4. **Wave 4 (P3 — Polish):** Optional visual/ergonomic refinements after core metrics are verified.
