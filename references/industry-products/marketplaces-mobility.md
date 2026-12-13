# Industry Reference: Marketplaces, Logistics & Mobility

> **Products Covered (5):** Amazon, Uber, Airbnb, DoorDash, Booking.com  
> **Use When Building:** Two-sided marketplaces, booking/reservation platforms, on-demand delivery, or e-commerce catalogs.

---

## 1. Amazon
- **Observable UX Patterns:** Frictionless checkout (saved addresses/payments), transparent delivery date promises, structured verified reviews & Q&A, resilient search with faceted filtering.
- **Publicly Documented Engineering (Amazon Builders' Library):**
  - Strict service ownership with explicit API contracts ("API mandate"), **cell-based architectures** to limit blast radius, idempotent APIs, timeouts + jittered retries, and **Working Backwards (PR/FAQ)** product definition before writing code.
- **Reusable Decision Lesson:** Write the customer-facing PR/FAQ and failure-mode plan before building; enforce idempotency on every order/checkout mutation.

## 2. Uber
- **Observable UX Patterns:** Live map tracking with smooth interpolation, transparent upfront pricing, dual-sided flows (rider + driver), clear trip state machine (`requested → matched → arriving → in-trip → completed/cancelled`).
- **Publicly Documented Engineering (Uber Engineering Blog):**
  - Created **H3** (open-source hexagonal hierarchical geospatial index) for supply/demand matching and dynamic pricing.
  - Event-driven dispatch and **Cadence / Temporal** workflow orchestration for durable, long-running stateful workflows (trip lifecycle, payouts, retries).
- **Reusable Decision Lesson:** Model complex real-world lifecycles as explicit, durable state machines — never fragile ad-hoc cron jobs.

## 3. Airbnb
- **Observable UX Patterns:** Photography-led trust design, clear map + list synchronized search, transparent fee breakdown, verified identity/reviews, structured messaging and dispute resolution between hosts and guests.
- **Publicly Documented Engineering (Airbnb Tech Blog):**
  - Evolved from a Ruby on Rails monolith to a Service-Oriented Architecture with **Viaduct / GraphQL** presentation layers, strict **double-booking prevention** (database constraints/locks on calendar availability), and **Design Language System (DLS)** uniting web, iOS, and Android.
- **Reusable Decision Lesson:** Trust & safety (identity, reviews, cancellation policies, dispute flows) and database-enforced reservation locking are core product features, not afterthoughts.

## 4. DoorDash
- **Observable UX Patterns:** Three-sided real-time coordination (consumer, merchant, dasher), live ETA updates, structured substitution/missing-item recovery flows.
- **Publicly Documented Engineering (DoorDash Engineering Blog):**
  - Migrated from Python monolith to Kotlin/Go microservices with Kafka event streams, feature stores for ETA prediction, and strict order-state reconciliation.
- **Reusable Decision Lesson:** In multi-sided workflows, design explicit exception/recovery UX (out-of-stock items, late couriers, partial refunds) from day one.

## 5. Booking.com
- **Observable UX Patterns:** High-information-density search & filtering, clear cancellation policy badges, localized currency/language handling, relentless conversion-funnel clarity.
- **Publicly Documented Engineering (Booking.com Tech Blog):**
  - Famous for disciplined **A/B experimentation infrastructure** (testing hypotheses with guardrail metrics, not just conversion clicks) and high-availability inventory caching.
- **Reusable Decision Lesson:** Instrument hypothesis-driven metrics with guardrail metrics (e.g., cancellation rate, support tickets) so short-term conversion hacks do not destroy long-term trust.
