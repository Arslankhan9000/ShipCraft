---
name: web-engineering
description: Production-grade web frontend and full-stack implementation enforcing the Diamond Craft Floor, rendering strategy alignment, semantic tokens, accessibility, Core Web Vitals budgets, and browser visual verification. Use in Phase 7 or Mode B web upgrades. Do not use before specs/direction are aligned.
license: MIT
metadata:
  version: "2.1.0"
  phase: "7,mode-b"
  category: "engineering"
---

# Production Web Engineering

Build fast, accessible, maintainable web applications with crisp visual craft and measurable performance budgets.

## When to Use / Not Use
- **Use:** Phase 7 implementation and Mode B modernization/redesign of web frontends (React, Next.js, Vue, Svelte, Astro, vanilla web standards).
- **Do not use:** Bypassing approved specs or shipping unverified generic UI templates.

## Inputs
- Approved requirements/specs (`docs/06`, `docs/09`, `docs/10`, `docs/11`, `docs/13`) or Mode B Top-Defects Diagnosis.

## Execution Steps
1. **Enforce Diamond Craft Floor (`../../references/design-principles/craft-floor.md`):**
   - Implement declared semantic CSS tokens (`:root` light + dark) first; zero hardcoded hex/font leaks.
   - Enforce `overflow-x: clip` (never `hidden`/`100vw`), `minmax(0, 1fr)` on media grids, `tabular-nums` on metrics, `:focus-visible` on every interactive control, and zero banned slop (no nested cards, no tracked-caps eyebrows, no `transition: all`, no emoji-as-icons).
2. **Align Rendering & Implement Vertical Slices:**
   - Match SSR/SSG/streaming/SPA to SEO, auth, and latency requirements.
   - Build shell → core value workflow → secondary screens → every required state (`loading` skeleton, `empty` with 1 CTA, `error` with recovery, `offline` handling).
3. **Senior Code Hygiene (`../../core/03-anti-slop-standards.md` & `../../references/engineering-practices/human-grade-code-and-structure.md`):**
   - Write concise, human-grade code (functions `<= 30–40` lines, files `<= 250–300` lines, nesting `<= 3`, Rule of Three, comment WHY not WHAT, clean feature/layer directories — no dumping-ground `utils.ts`).
   - Strict TypeScript, shared client/server validation schemas, zero render waterfalls or redundant fetches, zero uncleaned subscriptions.
4. **Proven Motion & Live Browser Verification (`../../references/design-principles/web-and-mobile-motion-catalog.md` & `../../references/design-principles/visual-iteration-loop.md`):**
   - For animations, adapt proven components (`React Bits`, `Motion Primitives`, `Motion.dev`, `Rive`, native CSS View Transitions) to project tokens with 1 signature moment per screen (never motion slop) and `prefers-reduced-motion` support.
   - Inspect rendered pages at `1280×800`, `1920×1080`, and `390×844` (Light + Dark), verify keyboard navigation & zero console errors, and check Core Web Vitals / bundle budgets. Disclose honestly if browser tools are unavailable.

## Outputs
- Production web code, token layer, responsive accessible UI, tests, and visual/build verification evidence.

## Validation & Exit Criteria
- Typecheck, lint, and tests pass; zero Craft Floor violations; all screen states implemented; live browser check completed (or limitation disclosed).
