# Industry Reference: Developer Platforms, Cloud & Observability

> **Products Covered (5):** GitHub, Vercel, Cloudflare, Supabase, Datadog  
> **Use When Building:** Developer tools, APIs, hosting platforms, CI/CD, database tooling, or observability dashboards.

---

## 1. GitHub
- **Observable UX Patterns:** Pull-request-centered collaboration, inline diff review comments, clear status checks, keyboard shortcuts, transparent incident status page, seamless CLI + Web parity.
- **Publicly Documented Engineering (GitHub Engineering Blog):**
  - Large **Ruby on Rails** modular monolith backed by sharded MySQL + Go/Rust services for high-throughput Git storage (**Spokes** replicated Git storage) and **GitHub Actions** ephemeral runner sandboxes.
  - Heavy investment in **feature flags, dark shipping, and automated merge queues**.
- **Reusable Decision Lesson:** A well-structured monolith with targeted high-performance services (for Git/storage/compute) plus feature flags enables high deployment velocity safely.

## 2. Vercel
- **Observable UX Patterns:** Zero-config `git push` deploys, automatic per-PR preview URLs with visual comment overlays, instant atomic rollbacks, crystal-clear build logs.
- **Publicly Documented Engineering (Vercel Engineering Blog):**
  - Immutable deployment artifacts routed via global edge network, incremental static regeneration / fine-grained caching, and isolated build containers.
- **Reusable Decision Lesson:** Make deployments **immutable** so rollbacks are instant pointer swaps, and give every PR a live preview environment.

## 3. Cloudflare
- **Observable UX Patterns:** Unified DNS/CDN/WAF/Workers control plane, instant global propagation, real-time analytics, developer-friendly CLI (`wrangler`) with local emulation.
- **Publicly Documented Engineering (Cloudflare Blog):**
  - **V8 Isolates** (Cloudflare Workers) for sub-millisecond cold starts without container overhead, **Anycast** global routing, **Rust** for memory-safe network proxies (Pingora), and transparent postmortems after every incident.
- **Reusable Decision Lesson:** Transparent, blameless incident postmortems build deep engineering trust; edge compute shines for routing/auth/caching close to users.

## 4. Supabase
- **Observable UX Patterns:** Postgres-first dashboard (table editor, SQL editor, auth, storage, edge functions) built on open-source standards so developers never feel locked in.
- **Publicly Documented Engineering (Supabase Architecture Docs):**
  - Composes battle-tested open-source components around **PostgreSQL**: PostgREST (auto REST API), GoTrue (Auth), Realtime (Elixir listening to Postgres WAL), and **Row-Level Security (RLS)** for tenant authorization directly in Postgres.
- **Reusable Decision Lesson:** Composing proven open-source primitives around PostgreSQL delivers massive capability without inventing bespoke storage engines.

## 5. Datadog
- **Observable UX Patterns:** Unified correlation across metrics, logs, traces, and RUM (click from a latency spike straight to the slow trace and log line), expressive query autocomplete.
- **Publicly Documented Engineering (Datadog Engineering):**
  - High-throughput Go/Rust ingestion pipelines, custom time-series/columnar storage (**Husky**), aggressive sampling/aggregation, and strict cardinality limits.
- **Reusable Decision Lesson:** Always correlate logs, metrics, and traces with a shared `request_id` / `trace_id`, and bound metric tag cardinality early.
