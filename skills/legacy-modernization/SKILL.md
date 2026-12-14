---
name: legacy-modernization
description: Incremental legacy system modernization, dependency graph analysis, Keep/Improve/Refactor/Replace/Remove decision matrices, backward-compatible API/data migrations, feature flags, and rollback planning. Use when modernizing outdated or high-debt systems. Do not recommend a big-bang rewrite without evidence.
license: MIT
metadata:
  version: "2.0.0"
  phase: "mode-b"
  category: "architecture"
---

# Legacy System Modernization

Evolve complex, aging, or high-debt codebases safely while preserving working user value, API contracts, and data integrity.

## When to Use / Not Use
- **Use:** Upgrading legacy frameworks/runtimes, untangling monolith coupling, modernizing outdated UI/backends, or migrating databases/APIs safely.
- **Do not use:** Small greenfield apps or speculative rewrites where incremental refactoring is safer and cheaper.

## Inputs
- Baseline Audit (`existing-product-audit`), dependency manifests, production constraints, and existing tests.

## Execution Steps
1. **Map Dependencies & Blast Radius:**
   - Trace module dependencies, shared databases, public API consumers, background jobs, and external integrations.
   - Identify pinned/vulnerable/EOL dependencies and undocumented implicit contracts.
2. **Classify Every Major Component (`../../templates/modernization/modernization-roadmap.md`):**
   - Assign exactly one verdict per subsystem: **Keep**, **Improve**, **Refactor**, **Replace**, or **Remove**.
   - For every **Replace** verdict, explicitly justify: why incremental improvement fails, migration risk, data/API compatibility plan, and expected measurable benefit.
3. **Establish Safety Net Before Changing Code:**
   - Write characterization / regression tests locking down current observable behavior of critical paths before refactoring.
   - Never delete failing tests or weaken security checks to get a green build.
4. **Design Incremental Migration (Strangler-Fig / Expand-and-Contract):**
   - Maintain backward compatibility for existing API contracts and DB schemas (expand-and-contract migrations, versioned endpoints, dual-read/write where needed).
   - Gate high-risk swaps behind feature flags with explicit rollback procedures.
5. **Execute & Verify in Vertical Slices (`../../core/06-multi-pass-engineering.md`):**
   - Migrate one bounded slice at a time → run regression + compatibility tests → compare against baseline metrics → update current-state docs and `.shipcraft-state.md`.

## Outputs
- Modernization Roadmap (`Keep/Improve/Refactor/Replace/Remove`), Migration & Rollback Plan, Characterization Tests, and Before-vs-After Regression Report.

## Validation & Exit Criteria
- Every replacement justified with risk/benefit; baseline characterization tests pass before and after; rollback path documented and feasible; zero silent breaking contract changes.
