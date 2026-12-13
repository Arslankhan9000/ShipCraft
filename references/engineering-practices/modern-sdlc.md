# Modern Software Development Lifecycle (SDLC) Reference

> **Principle:** Never follow one methodology dogmatically. Combine proven practices from leading engineering organizations (Google, Amazon, Microsoft, Meta, Netflix, Stripe, GitHub) according to product size, complexity, and risk.

## 1. Methodology Selection Guide

| Practice | Core Strength | Best Used When | Avoid When |
|---|---|---|---|
| **Specification-Driven Development (SDD)** | Aligns humans & AI agents via traceable specs before coding; prevents drift. | Always for AI-assisted product engineering (ShipCraft default). | One-line hotfixes. |
| **Continuous Discovery** | Ongoing user interviews, review mining, and hypothesis testing. | Consumer & B2B products seeking or defending PMF. | Pure internal infrastructure migrations. |
| **Shape Up (Appetite + Pitch)** | Fixed time appetite, variable scope; forces killing bloat early. | Solo founders & small product teams shipping focused 2–6 week cycles. | Strict fixed-scope regulatory contracts. |
| **Trunk-Based Development + Feature Flags** | Small daily PRs, zero merge-hell, safe dark launches & canary rollouts. | Almost all modern teams (Google, Meta, GitHub standard). | Never avoid unless regulatory branching mandates it. |
| **Test-Driven Development (TDD)** | High confidence on domain rules, parsers, billing, and bug regressions. | Complex business logic, financial ledgers, state machines, APIs. | Throwaway visual spikes (still test before merging). |
| **Domain-Driven Design (DDD — Tactical/Strategic)** | Ubiquitous language, clear bounded contexts, clean module boundaries. | Medium-to-complex domains (fintech, logistics, multi-tenant SaaS). | Simple CRUD utilities (avoid ceremony). |
| **DevSecOps & SRE Error Budgets** | Threat modeling upfront, automated PR security gates, measurable SLOs. | Any production app handling real user data or revenue. | Never skip security fundamentals. |

## 2. ShipCraft's Lightweight AI-Assisted Lifecycle

1. **Working Backwards (Amazon):** Start from user problem, target persona, and observable success criteria before architecture.
2. **Design Docs & ADRs (Google):** Short, high-signal specs (`docs/06`, `docs/11`, `docs/decisions/`) reviewed before major implementation.
3. **Vertical Slices + Trunk-Based PRs (Meta/GitHub):** Deliver end-to-end working user slices (UI + API + DB + Tests) in small, reviewable increments.
4. **SDL Threat Modeling (Microsoft):** Identify trust boundaries and OWASP controls before writing auth/data code.
5. **Post-Launch Continuous Loop:** Monitor real errors/metrics → triage user feedback → update `docs/` alongside code → run periodic `product-audit` & `security-audit`.
