---
name: web-engineering
description: Production-grade web frontend and full-stack implementation covering rendering strategies, state management, accessibility, bundle/runtime performance, and clean component architecture. Use in Phase 7 when building web applications after Phase 6 approval. Do not use before specs and design system are approved.
license: MIT
metadata:
  version: "1.0.0"
  phase: "7"
  category: "engineering"
---

# Production Web Engineering

Build fast, accessible, maintainable web applications with disciplined component boundaries and measurable performance budgets.

## When to Use / Not Use
- **Use:** Phase 7 implementation and refactoring of web frontends (React, Next.js, Vue, Svelte, Astro, vanilla/web standards).
- **Do not use:** Bypassing Phase 4 design direction or Phase 6 approval.

## Inputs
- Approved `docs/06`, `docs/09`, `docs/10-ux-design-system.md`, `docs/11-system-architecture.md`, `docs/13-api-specification.md`.

## Execution Steps
1. **Align Rendering & Routing Strategy:** Match SSR, SSG, streaming, or SPA to actual SEO, latency, and interactivity requirements from `docs/11`.
2. **Build Design Tokens & Core Primitives First:** Implement semantic CSS variables / theme tokens from `docs/10` before building screens. Never hardcode ad-hoc colors or spacing.
3. **Implement Vertical Slices Incrementally:**
   - Build app shell & navigation → core value workflow end-to-end → secondary screens → settings/account/edge states.
   - Implement every state specified in `docs/09`: `loading` (skeleton/progress), `empty` (clear next action), `error` (recoverable message + retry), and `offline`/network-loss handling.
4. **Enforce Senior Code Quality (`../../core/03-anti-slop-standards.md`):**
   - Strict TypeScript (no `any` leaks), small cohesive components, single source of truth for validation schemas (shared client/server where possible), zero copy-pasted business logic.
   - Eliminate render waterfalls, redundant network fetches, unnecessary client-side state, and uncleaned subscriptions/effects.
5. **Accessibility & Performance Verification:**
   - Semantic landmarks (`main`, `nav`, `button`, `label`), keyboard navigation, focus management on modals/routes, alt text, ARIA only where native HTML falls short.
   - Respect Core Web Vitals budgets (LCP, INP, CLS) and bundle size limits; lazy-load heavy routes/charts.

## Outputs
- Production web source code, token/theme layer, responsive accessible UI, and component/route tests.

## References
- `../../references/design-principles/platform-guidelines.md`
- `../../references/design-principles/ux-and-accessibility.md`

## Validation & Exit Criteria
- Typecheck & lint pass cleanly; all `docs/09` states implemented; responsive & keyboard-accessible; no unapproved dependencies or console errors.
