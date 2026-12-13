---
name: performance-engineering
description: Performance budget definition, algorithmic complexity analysis, profiling-first optimization across database, network, rendering, memory, startup, and bundle size. Use in Phase 5 (budgets) and Phase 9 (profiling & optimization). Do not optimize blindly or make unmeasured performance claims.
license: MIT
metadata:
  version: "1.0.0"
  phase: "5,9"
  category: "quality"
---

# Performance Engineering

Set measurable performance budgets early, eliminate obvious algorithmic and I/O bottlenecks, and profile before making optimization claims.

## When to Use / Not Use
- **Use:** Defining `docs/15-performance-requirements.md`, analyzing hot-path complexity, diagnosing slow queries/renders/startup/API latency, or running Phase 9 performance audits.
- **Do not use:** Premature micro-optimizations that harm readability without evidence of a bottleneck.

## Inputs
- `docs/06-product-requirements.md`, `docs/11-system-architecture.md`, `docs/12-database-design.md`, and implemented codebase.

## Execution Steps
1. **Set Measurable Budgets (`docs/15-performance-requirements.md`):**
   - API p50/p95/p99 latency targets (e.g., p95 < 200ms for core reads).
   - Web Core Web Vitals (LCP < 2.5s, INP < 200ms, CLS < 0.1) and JS bundle budget.
   - Mobile cold start, frame time (< 16ms / 8ms), and memory ceiling.
   - Concurrency/throughput targets and payload size caps.
2. **Audit Algorithmic & Structural Complexity:**
   - Review hot paths for accidental $O(n^2)$ loops, unbounded in-memory sorts/buffers, repeated regex compilation, or missing pagination.
   - Choose data structures matched to access patterns (hash maps/sets for lookups, heaps for top-K, streaming for large files).
3. **Audit I/O, Rendering & Resource Efficiency:**
   - **Database:** N+1 queries, missing indexes, over-fetching columns, uncached hot reads.
   - **Network:** Request waterfalls, missing compression/HTTP caching, chatty polling vs. SSE/WebSockets.
   - **Frontend/Mobile:** Unnecessary re-renders/recompositions, unvirtualized long lists, unoptimized images, main-thread blocking work.
4. **Measure Before & After (No Blind Claims):**
   - Use real profilers/benchmarks when shell/browser tools exist (`EXPLAIN ANALYZE`, Lighthouse, bundle analyzer, `go test -bench`, `pytest-benchmark`, k6/wrk).
   - If runtime profiling is unavailable in the environment, report findings strictly as *"Static complexity & I/O analysis — benchmark not executed."*

## Outputs
- `docs/15-performance-requirements.md` and Phase 9 Performance Audit section (baseline measurements, bottlenecks fixed, before/after evidence, residual risks).

## Validation & Exit Criteria
- Concrete budgets defined; critical N+1/waterfall/complexity bottlenecks resolved; every claimed speedup backed by measurement (or explicitly labeled static analysis).
