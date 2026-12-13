# Technology Stack Selection Matrices

> **Rule:** Never pick a stack purely because it is trendy. Score options against actual product requirements, team skills, operational cost, and AI-assisted development compatibility, then present the recommendation + trade-offs to the user before finalizing.

## 1. Backend Languages & Runtimes

| Stack | Strengths | Weaknesses | Best Fit |
|---|---|---|---|
| **TypeScript / Node.js** | Shared types/validation with web frontend, huge ecosystem, fast iteration, strong AI codegen quality. | Single-threaded CPU bottlenecks, dependency churn if unmanaged. | Full-stack web/SaaS apps, BFFs, rapid product iteration. |
| **Go** | Simple, fast, low memory, trivial single-binary deploys, first-class concurrency, excellent maintainability. | Less expressive generics/type system than TS/Rust; verbose error handling. | High-throughput APIs, network/infra services, CLIs, real-time gateways. |
| **Python (FastAPI / Django)** | Unmatched AI/ML/data ecosystem, batteries-included (Django admin/ORM), rapid prototyping. | Higher memory/CPU cost at scale; async/sync ecosystem split. | AI/ML products, data pipelines, internal tools, fast CRUD MVPs. |
| **Rust (Axum / Actix)** | Predictable tail latency (no GC pauses), memory safety, top performance/efficiency. | Steep learning curve, slower compile/iteration speed for early product pivots. | Latency-critical hot paths, storage/media engines, security-critical proxies. |

## 2. Databases & Storage

| Store | Strengths | Weaknesses | Best Fit |
|---|---|---|---|
| **PostgreSQL** | Battle-tested ACID, JSONB, full-text search, PostGIS, pgvector, Row-Level Security, strong tooling. | Vertical write scaling ceiling requires sharding at extreme scale. | **Default choice** for 90% of SaaS, fintech, marketplace, and transactional apps. |
| **SQLite** | Zero-ops embedded single file, blazing local reads, WAL concurrency, ideal for local-first/mobile/edge. | Single-writer concurrency limits across multi-node clusters. | Mobile on-device DB, desktop apps, CLI tools, single-node/edge apps. |
| **Redis / Valkey** | Sub-millisecond in-memory reads, atomic counters, rate limiting, pub/sub, lightweight job queues. | Volatile / RAM-bound; not a primary system of record. | Caching, sessions, rate limits, leaderboards, ephemeral queues. |
| **MongoDB / Document DB** | Flexible evolving schemas, horizontal sharding. | Weak multi-entity relational joins; easy to accumulate inconsistent schema debt. | Truly polymorphic document catalogs/CMS when relational modeling is genuinely awkward. |

## 3. Mobile Platforms

| Approach | Strengths | Weaknesses | Best Fit |
|---|---|---|---|
| **Native Swift (SwiftUI) + Kotlin (Compose)** | Peak performance, day-zero OS APIs (widgets, Watch, HealthKit, Live Activities), best HIG/M3 feel. | Two separate codebases (higher build/maintenance cost for solo/small teams). | Flagship consumer apps, hardware/media/health-heavy apps, dedicated iOS/Android teams. |
| **React Native (Expo)** | Shared TypeScript with web backend/frontend, fast OTA updates, mature native-module ecosystem. | Bridge/native upgrade friction for complex custom graphics/sensors. | Teams already strong in TypeScript/React shipping iOS + Android + Web. |
| **Flutter (Dart 3)** | Consistent high-FPS rendering across iOS/Android/Desktop, strong widget/testing tooling, single codebase. | Separate language (Dart) from TS/Python backends; requires care to match native iOS feel. | Cross-platform mobile-first products prioritizing consistent custom UI and smooth 60/120fps animations. |
