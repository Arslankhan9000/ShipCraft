# System Design Patterns & Right-Sizing Reference

> **Principle:** Choose the simplest architecture that satisfies real requirements without creating irreversible dead ends. Avoid premature microservices and unnecessary infrastructure.

## 1. Architecture Progression Ladder

| Stage | Recommended Pattern | When to Use | When to Evolve |
|---|---|---|---|
| **Stage 1 (MVP / V1 / Small Team)** | **Modular Monolith** + Managed Relational DB (PostgreSQL/SQLite) + Object Storage | 90% of new products. Single deployable, clean internal module boundaries, ACID transactions, low ops overhead. | Specific bottleneck (e.g., GPU inference, video transcoding, extreme fan-out) needs independent scaling or runtime. |
| **Stage 2 (Growing Load / Async Jobs)** | **Modular Monolith + Durable Queue/Workers + Cache (Redis/Valkey) + CDN** | Background emails, webhooks, media processing, high read:write ratios, global static/media delivery. | Distinct organizational teams need independent release cadences or isolated fault domains. |
| **Stage 3 (Multi-Team / High Scale)** | **Targeted Domain Services / Cell Architecture** (e.g., Shopify Pods, Amazon Cells) | Proven high traffic, strict tenant isolation, or heterogeneous runtimes (Go/Rust hot path + TS/Python control plane). | Only when organizational/scaling evidence clearly outweighs distributed-systems tax. |

## 2. High-Leverage Production Patterns

- **Idempotency Keys:** Required on payments, orders, webhooks, and retried mutations (`Idempotency-Key` header stored with request hash + cached response).
- **Transactional Outbox:** When updating DB state *and* emitting an event/job, write both in one DB transaction so crashes never leave DB and queue out of sync.
- **Read-Through / Cache-Aside (Redis/Valkey):** Always set explicit TTLs, stampede protection (singleflight/locks), and clear invalidation rules. Never cache unauthenticated vs. authenticated responses under the same key.
- **Cursor / Keyset Pagination:** Prefer `(created_at, id)` cursors over `OFFSET` for feeds and large tables to avoid $O(N)$ scans and duplicate/skipped rows under concurrent writes.
- **Circuit Breakers, Timeouts & Jittered Retries:** Every outbound HTTP/DB/RPC call MUST have an explicit timeout; retry only idempotent/transient errors with exponential backoff + jitter.
- **Rate Limiting & Load Shedding:** Token-bucket or sliding-window limits per IP, user, and tenant; return `429 Too Many Requests` with `Retry-After`.
- **Observability Triad:** Structured JSON logs (with `request_id`/`trace_id`, zero PII/secrets) + RED metrics (Rate, Errors, Duration) + health/readiness probes.
