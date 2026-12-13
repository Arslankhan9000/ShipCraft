---
name: database-engineering
description: Relational and non-relational schema design, ER diagrams, safe migrations, indexing, query optimization, transactions, and caching strategy. Use in Phase 5 (design) and Phase 7 (implementation/optimization). Do not use for static frontend apps without persistence.
license: MIT
metadata:
  version: "1.0.0"
  phase: "5,7"
  category: "engineering"
---

# Database Engineering & Data Modeling

Design durable, high-integrity data models and fast, safe queries that evolve cleanly in production.

## When to Use / Not Use
- **Use:** Designing schemas (`docs/12-database-design.md`), writing migrations, optimizing slow queries, fixing N+1 issues, or introducing caching (Redis/Valkey).
- **Do not use:** Stateless utilities or purely visual frontend tasks.

## Inputs
- `docs/06-product-requirements.md`, `docs/11-system-architecture.md`, expected access patterns and read/write ratios.

## Execution Steps
1. **Model Around Access Patterns & Domain Integrity (`docs/12-database-design.md`):**
   - Produce a Mermaid `erDiagram` with entities, cardinalities, primary/foreign keys, unique constraints, and soft-delete / audit timestamp conventions.
   - Enforce invariants in the database (NOT NULL, UNIQUE, CHECK, FOREIGN KEY) — never rely solely on application-layer validation.
2. **Select Appropriate Storage (`../../references/technology-selection/stack-matrices.md`):**
   - Default to **PostgreSQL** for general relational/transactional workloads, **SQLite** for local/embedded/single-node apps, **Redis/Valkey** for ephemeral cache/rate-limiting/queues, and specialized stores only when access patterns clearly justify them.
3. **Index Deliberately:**
   - Add composite indexes aligned with real `WHERE`, `JOIN`, and `ORDER BY` clauses (leading-column selectivity matters).
   - Avoid blind over-indexing that degrades write throughput; verify query plans with `EXPLAIN (ANALYZE, BUFFERS)` when a DB is available.
4. **Write Safe, Reversible Migrations:**
   - Use expand-and-contract patterns for zero-downtime column renames/removals in production.
   - Never run destructive `DROP`/`TRUNCATE` migrations without explicit backup/approval.
5. **Eliminate Data-Access Bugs:**
   - Prevent N+1 queries via joins/batching/dataloaders; paginate all unbounded lists (prefer cursor/keyset pagination for large feeds).
   - Use transactions with appropriate isolation levels for multi-step financial or inventory mutations; always use parameterized queries (zero string-interpolated SQL).

## Outputs
- `docs/12-database-design.md` (ER diagram, schema spec, indexing & caching rationale), migration files, and data-access layer.

## References
- `../../references/technology-selection/stack-matrices.md`
- `../../references/system-design-patterns/core-patterns.md`

## Validation & Exit Criteria
- Every entity/relation documented; constraints enforced at DB level; migrations tested cleanly; zero N+1 or unparameterized queries.
