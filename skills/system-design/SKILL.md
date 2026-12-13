---
name: system-design
description: Objective technology stack selection with trade-offs, right-sized system architecture, Mermaid architecture/sequence/deployment diagrams, and Architecture Decision Records (ADRs). Use in Phase 5 after requirements and UX flows are defined. Do not use to choose trendy stacks without requirement analysis.
license: MIT
metadata:
  version: "1.0.0"
  phase: "5"
  category: "architecture"
---

# System Architecture & Technology Selection

Design the simplest architecture that genuinely meets functional, non-functional, scale, security, and maintainability requirements without creating future architectural dead ends.

## When to Use / Not Use
- **Use:** Phase 5 (Architecture), major technical migrations, or resolving structural scaling/reliability bottlenecks.
- **Do not use:** Prematurely prescribing microservices, Kubernetes, or trendy frameworks before analyzing actual requirements.

## Inputs
- `docs/06-product-requirements.md`, `docs/08-user-flows.md`, non-functional targets, team/budget constraints.

## Execution Steps
1. **Consult Industry Benchmarks:** Run `node ../../scripts/search-kb.mjs <category>` (or read `../../references/industry-products/index.json`) to inspect 2–3 category leaders' publicly documented architectures. Never apply one universal architecture to every product.
2. **Evaluate Technology Stack Objectively (`../../references/technology-selection/stack-matrices.md`):**
   - Evaluate Backend (Go, TypeScript/Node, Rust, Python, etc.), Frontend/Mobile (Web frameworks, SwiftUI, Jetpack Compose, React Native, Flutter), Storage (PostgreSQL, SQLite, MongoDB, Redis/Valkey), and Infrastructure.
   - Score against: performance, scalability, developer productivity, maintainability, ecosystem maturity, security, deployment complexity, operational cost, and AI-assisted development compatibility.
   - Present the **recommended stack + top alternative + trade-offs**. **Ask the user before finalizing major stack decisions.**
3. **Produce Complete Architecture Documentation (`docs/11-system-architecture.md` & `docs/diagrams/`):**
   - High-level system context & component diagram (Mermaid).
   - Authentication & authorization flow diagram.
   - Core data-flow and sequence diagrams.
   - Deployment topology & failure/recovery flows.
4. **Apply Right-Sizing & Modularity:**
   - Default to a **modular monolith** with clean domain boundaries before microservices unless team/scaling boundaries justify distribution.
   - Explicitly design: caching strategy, background jobs/queues, rate limiting, idempotency, observability (logs, metrics, traces), and graceful degradation.
5. **Record ADRs (`docs/decisions/ADR-001-*.md`):** Document irreversible or high-impact decisions (context, options considered, decision, consequences).

## Outputs
- `docs/11-system-architecture.md`, `docs/decisions/ADR-*.md`, `docs/diagrams/*.md`.

## References & Templates
- `../../references/industry-products/index.json`
- `../../references/system-design-patterns/core-patterns.md`
- `../../references/technology-selection/stack-matrices.md`
- `../../templates/project-docs/11-system-architecture.md`

## Validation & Exit Criteria
- Stack justified with trade-offs and approved by user; diagrams cover happy + failure flows; no premature infrastructure bloat; ADRs recorded.
