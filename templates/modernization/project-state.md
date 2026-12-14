# ShipCraft Project State Anchor (`.shipcraft-state.md`)

> **Purpose:** Concise persistent memory so any agent (especially in `Guided` or `Constrained` profiles, or after context compaction/reset) can resume work accurately without losing gates or verification history.

- **Operating Mode:** `<Mode A: Create | Mode B: Improve | Mode C: Audit | Mode D: Skill Audit/Improve>`
- **Execution Profile:** `<Standard | Guided | Constrained>`
- **Active Workflow:** `<e.g., workflows/improve-existing-product.md>`
- **Active Phase / Pass:** `<e.g., Pass 5 — Implement (Wave 1)>`
- **Hard Gates Cleared:** `[x] Baseline` / `[ ] User Approval` / `[ ] Final Verification`

## Active Plan (Running Anchor)
- `[x]` 1. Inspect repo and record baseline
- `-> [ACTIVE]` 2. Fix P0 authz check in `src/api/orders.ts` and add regression test
- `[ ]` 3. Run full test suite and compare against baseline

## Verified Commands & Evidence
- `<Command>` → `<Real pass/fail summary>`

## Open Risks, Assumptions & Untested Areas
- `<Concise list — keep this file under 60 lines>`
