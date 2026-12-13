# Industry Reference: Commerce Platforms & B2B SaaS

> **Products Covered (4):** Shopify, Intercom, HubSpot, Salesforce  
> **Use When Building:** Multi-tenant B2B SaaS, storefronts, CRM/support desks, or extensible plugin platforms.

---

## 1. Shopify
- **Observable UX Patterns:** Fast merchant onboarding, clean admin navigation, rock-solid checkout conversion under Black Friday spikes, cohesive design system (**Polaris**), rich app/theme ecosystem.
- **Publicly Documented Engineering (Shopify Engineering Blog):**
  - Famous champion of the **Modular Monolith** (Ruby on Rails enforced with Packwerk component boundaries) deployed across **Pods** (isolated MySQL/Redis tenant shards) so one flash-sale merchant never degrades another.
  - Strict flash-sale load testing and graceful queue-based checkout throttling.
- **Reusable Decision Lesson:** Enforce strict module boundaries inside a monolith (before splitting into microservices) and plan tenant isolation (noisy-neighbor protection) early.

## 2. Intercom
- **Observable UX Patterns:** Low-friction in-app messenger widget, unified inbox blending human support + AI triage, clean help-center self-service, contextual proactive messages without feeling spammy.
- **Publicly Documented Engineering (Intercom Engineering Blog):**
  - Emphasizes **shipping small, fast increments**, high-reliability WebSocket delivery for live chat, and strict customer-data isolation across B2B workspaces.
- **Reusable Decision Lesson:** Build contextual help, empty-state guidance, and frictionless support channels directly into your product's core flows.

## 3. HubSpot
- **Observable UX Patterns:** Unified CRM contact timeline combining marketing, sales, and support events; generous free tier driving bottoms-up adoption; clear visual workflow automation builder.
- **Publicly Documented Engineering (HubSpot Product & Engineering Blog):**
  - Shared core CRM object graph powering multiple product hubs, multi-tenant rate limiting, and strong webhook/API ecosystem.
- **Reusable Decision Lesson:** A single shared domain model (unified entity timeline) prevents fragmented UX when expanding a product across multiple workflows.

## 4. Salesforce
- **Observable UX Patterns:** Deep enterprise customization, granular RBAC/field-level permissions, audit logs, and compliance certifications (though often criticized for UI complexity and admin overhead).
- **Publicly Documented Engineering (Salesforce Architecture Docs):**
  - Classic **metadata-driven multi-tenant architecture** with strict per-tenant governor limits (CPU, query rows, API calls) protecting shared infrastructure.
- **Reusable Decision Lesson:** Always enforce explicit per-tenant quotas and rate limits in multi-tenant B2B SaaS so no single customer can starve the platform.
