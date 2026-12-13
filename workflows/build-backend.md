# Workflow Overlay: Build Production Backend / API Service

> **Use Alongside:** `workflows/new-product.md` when building an API, backend platform, worker system, or developer infrastructure service.

## Backend-Specific Requirements & Gates

1. **Contract-First Design (`skills/api-engineering` + `skills/database-engineering`):**
   - Define `docs/12-database-design.md` (ER diagram, constraints, indexes, migrations) and `docs/13-api-specification.md` (OpenAPI/schemas, versioning, cursor pagination, RFC 9457 error envelopes, idempotency keys) before implementation.
2. **Right-Sized Architecture (`skills/system-design` + `skills/backend-engineering`):**
   - Start with a clean modular monolith unless scale/runtime boundaries justify services.
   - Enforce timeouts, bounded retries with jitter, rate limiting, background job queues with DLQ, graceful shutdown, and structured JSON logs (zero secrets/PII).
3. **API & Data Security (`skills/security-audit`):**
   - Threat model every public/authenticated/admin/webhook endpoint; enforce BOLA/IDOR ownership checks, parameterized SQL, SSRF allowlists, and webhook signature verification.
4. **Backend QA & Benchmarks (`skills/testing-qa` + `skills/performance-engineering`):**
   - Unit tests for domain rules + integration tests against a real DB + API contract & authz-denial tests + query plan (`EXPLAIN ANALYZE`) / latency checks against `docs/15` budgets.
