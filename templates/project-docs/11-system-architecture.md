# 11 — System Architecture & Stack Decision

## Technology Stack Recommendation (With Trade-Offs)
| Layer | Recommended Choice | Top Alternative | Key Trade-Offs & Why Chosen |
|---|---|---|---|
| Frontend / Mobile | `<Choice>` | `<Alt>` | `<Rationale>` |
| Backend | `<Choice>` | `<Alt>` | `<Rationale>` |
| Database / Cache | `<Choice>` | `<Alt>` | `<Rationale>` |
| Hosting / CI | `<Choice>` | `<Alt>` | `<Rationale>` |

## High-Level System Architecture
```mermaid
flowchart LR
    Client["Client App (Web/Mobile)"] --> API["Backend API (Modular Monolith)"]
    API --> DB[("Primary Database")]
    API --> Cache[("Cache / Queue")]
    API --> Storage[("Object Storage / CDN")]
```

## Resilience, Observability & Failure Flows
- **Auth & Authorization Flow:** `<Token/session lifecycle + object-level authz>`
- **Failure & Recovery:** `<Timeouts, retries, idempotency, graceful degradation>`
- **Observability:** `<Structured logs, request IDs, health probes, error tracking>`
