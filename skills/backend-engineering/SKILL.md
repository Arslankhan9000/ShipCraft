---
name: backend-engineering
description: Production backend implementation covering clean modular architecture, error handling, validation, background jobs, idempotency, rate limiting, and observability. Use in Phase 7 when building or refactoring server-side services. Do not use for purely visual UI work.
license: MIT
metadata:
  version: "1.0.0"
  phase: "7"
  category: "engineering"
---

# Production Backend Engineering

Build reliable, observable, maintainable server-side software with clear domain boundaries and zero silent failure modes.

## When to Use / Not Use
- **Use:** Phase 7 backend implementation, domain logic, worker queues, auth/session services, third-party integrations, and server refactoring.
- **Do not use:** Pure UI styling or static marketing pages.

## Inputs
- Approved `docs/11-system-architecture.md`, `docs/12-database-design.md`, `docs/13-api-specification.md`, `docs/14-security-threat-model.md`.

## Execution Steps
1. **Enforce Clean Module Boundaries:** Separate transport/HTTP handlers, domain/business rules, and storage/external adapters. Keep business logic framework-agnostic and unit-testable.
2. **Validate Every Boundary Input:** Parse and validate all external inputs (HTTP params, JSON bodies, headers, webhooks, env vars, file uploads) at the edge using typed schemas. Fail fast with structured, non-leaking errors.
3. **Design for Failure & Concurrency:**
   - Explicit timeouts, bounded retries with jitter, and circuit breakers on all outbound network calls.
   - Idempotency keys for state-changing mutations, payments, and webhook handlers.
   - Graceful shutdown (drain in-flight requests, close DB/queue pools cleanly).
4. **Background Jobs & Async Work:** Offload slow or flaky tasks (email, webhooks, PDF/media processing, heavy aggregations) to durable queues with dead-letter handling and retry policies.
5. **Observability by Default:**
   - Structured JSON logs with correlation/request IDs — **never log passwords, tokens, PII, or raw secrets**.
   - Health/readiness endpoints (`/healthz`, `/readyz`), latency/error-rate metrics, and actionable error context.
6. **Human-Grade Code & Clean Directories (`../../core/03-anti-slop-standards.md` & `../../references/engineering-practices/human-grade-code-and-structure.md`):** Reuse existing modules and stdlib; keep functions `<= 30–40` lines, files `<= 250–300` lines, nesting `<= 3` via early returns; comment WHY not WHAT; keep idiomatic feature/layer folders (zero god classes or catch-all `utils` dumping grounds).

## Outputs
- Modular backend source code, typed config loader, background workers (if needed), structured logging/health checks, and unit/integration tests.

## References
- `../../references/system-design-patterns/core-patterns.md`
- `../../references/engineering-practices/modern-sdlc.md`

## Validation & Exit Criteria
- Clean build/typecheck/lint; every boundary validated; timeouts & error handling verified; zero secrets in code or logs; tests pass.
