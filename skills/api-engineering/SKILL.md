---
name: api-engineering
description: Contract-first API design and implementation (REST, GraphQL, RPC/tRPC, webhooks) covering versioning, authn/authz, pagination, idempotency, rate limiting, and error envelopes. Use in Phase 5 (API spec) and Phase 7 (implementation). Do not use for purely local UI components.
license: MIT
metadata:
  version: "1.0.0"
  phase: "5,7"
  category: "engineering"
---

# API Design & Engineering

Design predictable, strongly typed, secure APIs that are easy for clients to consume and safe to evolve without breaking callers.

## When to Use / Not Use
- **Use:** Defining `docs/13-api-specification.md`, building REST/GraphQL/RPC endpoints, designing webhooks, or auditing API ergonomics and security.
- **Do not use:** Internal UI styling or non-API CLI formatting.

## Inputs
- `docs/06-product-requirements.md`, `docs/08-user-flows.md`, `docs/12-database-design.md`, `docs/14-security-threat-model.md`.

## Execution Steps
1. **Choose the Right Paradigm:**
   - **REST (OpenAPI):** Best default for public APIs, mobile clients, and HTTP caching.
   - **RPC / tRPC / Connect:** Strong fit for tightly coupled full-stack TypeScript or internal typed services.
   - **GraphQL:** Justified when diverse clients need flexible graph queries — enforce query depth/complexity limits and DataLoader batching.
2. **Define Clean Contracts (`docs/13-api-specification.md`):**
   - Resource naming, HTTP methods/status codes, request/response schemas, pagination (`cursor` + `limit` cap), filtering/sorting, and explicit versioning strategy.
   - Consistent structured error envelope (e.g., RFC 9457 Problem Details: `type`, `title`, `status`, `detail`, `code`, `request_id`) — never leak stack traces or internal SQL errors.
3. **Bake Security Into Every Endpoint:**
   - Explicit authentication requirement (`public`, `authenticated`, `admin`, `service`) and object-level authorization check (prevent BOLA/IDOR) on **every** route.
   - Rate limiting per user/IP/API-key, payload size limits, strict CORS, and idempotency keys on `POST`/payment/mutation endpoints.
4. **Webhook & Integration Hygiene:**
   - Sign outbound webhooks (HMAC-SHA256 + timestamp replay window); verify signatures on inbound webhooks; process asynchronously with idempotent deduplication.
5. **Contract Verification:** Keep OpenAPI / schema definitions in sync with handlers and validate both happy and error responses in API integration tests.

## Outputs
- `docs/13-api-specification.md` (and OpenAPI/schema file where applicable), endpoint handlers, and API contract tests.

## References
- `../../references/security-checklists/owasp-and-threat-modeling.md`

## Validation & Exit Criteria
- Every endpoint has typed request/response schemas, explicit authz rules, bounded pagination, consistent error codes, and automated API tests.
