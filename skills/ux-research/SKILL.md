---
name: ux-research
description: Evidence-based user personas, jobs-to-be-done, information architecture, user flows, and complete screen inventories. Use in Phase 4 before visual design or frontend implementation. Do not use for backend-only APIs without human interfaces.
license: MIT
metadata:
  version: "1.0.0"
  phase: "4"
  category: "design"
---

# UX Research & Information Architecture

Design coherent, intuitive user journeys grounded in real user mental models before deciding colors or components.

## When to Use / Not Use
- **Use:** Phase 4 (Product Design) for any web, mobile, desktop, or CLI user-facing product; or when diagnosing high user drop-off/confusion.
- **Do not use:** Pure headless backend services with no human UI (use `api-engineering` instead).

## Inputs
- `docs/03-competitor-analysis.md`, `docs/06-product-requirements.md`, `docs/07-feature-specifications.md`.

## Execution Steps
1. **Define Concrete Personas & Jobs-to-be-Done (`docs/04-user-personas.md`):**
   - Reject demographic stereotypes. Capture: trigger context, primary job, current workaround, frequency, skill level, device/environment constraints, and top frustrations.
2. **Design Information Architecture & Navigation Hierarchy:**
   - Group features by user mental model (not database tables).
   - Keep primary navigation shallow (3–5 top-level destinations on mobile; clear primary/secondary hierarchy on web/desktop).
3. **Map Complete User Flows (`docs/08-user-flows.md`):**
   - Draw Mermaid flowcharts for every core journey: first-run onboarding, auth/recovery, primary value loop, creation/editing, search/filter, settings/billing, and failure recovery.
   - Explicitly model decision branches, validation errors, permission denials, and interrupted/offline states.
4. **Build Complete Screen Inventory (`docs/09-screen-inventory.md`):**
   - List every screen/view with: Screen ID (`SCR-001`), Primary Purpose, Entry Points, Key Elements, User Actions, Next Destinations, and Required States (`default`, `loading`, `empty`, `error`, `offline`, `no-permission`).
5. **Run Friction & Cognitive Load Review:** Remove unnecessary steps, redundant forms, and dead-end screens. Ensure a brand-new user reaches first value in minimal steps.

## Outputs
- `docs/04-user-personas.md`, `docs/08-user-flows.md`, `docs/09-screen-inventory.md`.

## References & Templates
- `../../references/design-principles/ux-and-accessibility.md`
- `../../templates/project-docs/08-user-flows.md`

## Validation & Exit Criteria
- Every `REQ-xxx` maps to at least one flow and screen; all non-happy states (`empty`, `loading`, `error`, `offline`) are explicitly defined; no dead-end flows.
