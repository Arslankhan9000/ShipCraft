# Core 03: Anti-Slop Standards (Product, UX, Code & Review)

"AI slop" is generic, superficial output that looks plausible at a glance but fails real users in production. Eliminate it across all four layers.

## 1. Product & Spec Anti-Slop
- **Reject vague personas** ("Busy Millennial Sarah who loves productivity"). Define concrete jobs-to-be-done, constraints, triggers, and current workarounds.
- **Reject feature laundry lists** without problem linkage. Every feature must trace to a validated user pain point or business rule.
- **Reject happy-path-only specs.** Always specify empty states, loading/skeleton states, error recovery, offline/degraded behavior, permission denials, and rate-limit handling.

## 2. UX & Visual Design Anti-Slop
- **Forbidden defaults unless product-justified:** gratuitous purple/neon gradients, excessive glassmorphism, generic 4-KPI-card admin dashboards, repetitive card grids, arbitrary emoji/icon clutter, decorative animations that slow interaction.
- **Mandatory craft:** clear visual hierarchy, deliberate typography scale, restrained semantic color tokens, consistent spacing rhythm, WCAG 2.2 AA contrast & keyboard navigation, and native platform conventions (Apple HIG on iOS/macOS, Material 3 Expressive on Android, semantic HTML/ARIA on web).
- **Every screen must earn its existence** with one clear primary job and an explicit next action.
- **Human-First, Anti-AI & Zero-Sloppy Design Systems:** Follow `references/design-principles/human-first-and-anti-ai.md` (3-second clarity for normal everyday users, zero jargon, zero track-breaking popups/form wipes, banned AI copy/visual/code clichés, and strict single-source token/spacing/icon/elevation governance).

## 3. Code & Architecture Anti-Slop
Apply the **Smallest Complete Change** hierarchy during implementation:
1. Does this abstraction or file need to exist? Delete or skip unrequested flexibility.
2. Does the codebase already have a helper, component, or pattern? Reuse it.
3. Does the standard library or platform solve it cleanly? Use that before adding a package.
4. Is an installed dependency already available? Use it; never add a package for 10 lines of logic.
5. Otherwise, write the simplest, strongly typed, readable implementation that handles all edge cases and callers.

- **Never:** god classes, premature microservices, copy-pasted business logic, swallowed exceptions, hardcoded secrets, or unverified dependencies.
- **Human-Grade Code & Clean Directories:** Follow `references/engineering-practices/human-grade-code-and-structure.md` (functions `<= 30–40` lines, files `<= 250–300` lines, nesting `<= 3` via early returns, Rule of Three before abstracting, comment WHY not WHAT, zero catch-all `utils.ts`/`misc/` dumping grounds, and 100% adherence to idiomatic feature/layer directory structure).

## 4. Security, QA & Audit Anti-Slop
- **No generic checklist theater.** Every security finding must cite exact `file:line`, trust boundary violated, affected principal/resource, exploit path, and smallest effective fix.
- **No trivial tests.** Test real user journeys, boundary conditions, authz failures, and error paths — not tautological mock assertions.
- **Honest limitations.** Every audit ends with what was *not* checked and residual risks.
