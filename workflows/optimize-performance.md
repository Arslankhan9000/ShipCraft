# Workflow: Performance Optimization

> **Operating Mode:** Mode B (Improve Existing Product)  
> **Core Rule:** Profile before optimizing. Never claim code is faster merely because it looks cleaner.

## Execution Steps

1. **Establish Equivalent Baseline (`skills/performance-engineering`):**
   - Measure current performance with real tools where available: Web (Lighthouse, Core Web Vitals, bundle analyzer), Mobile (cold start, frame drops, memory profiler), Backend (p50/p95/p99 latency, throughput, `EXPLAIN (ANALYZE, BUFFERS)`, CPU/RAM).
   - If runtime profiling is unavailable, explicitly mark metrics `Unknown` and perform static complexity & I/O analysis only.
2. **Identify Real Bottlenecks (Prioritize P0/P1):**
   - Inspect startup/hydration, rendering waterfalls, N+1 DB queries, missing indexes, unbounded memory/payloads, $O(n^2)$ hot loops, missing caching, and resource leaks.
3. **Challenge & Design Optimization (`core/06-multi-pass-engineering.md`):**
   - Pick the smallest high-leverage fix (e.g., composite index, query batching, list virtualization, memoization/caching, lazy route splitting) without introducing fragile complexity.
4. **Implement & Add Regression Guards:**
   - Apply targeted fixes while preserving exact functional behavior and existing tests.
5. **Benchmark & Compare Against Baseline:**
   - Re-run the exact same workload/profiler, record before-vs-after numbers honestly, and verify zero functional regressions.
