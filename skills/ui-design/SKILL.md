---
name: ui-design
description: Human-centered UI design system, visual hierarchy, platform-native conventions (Apple HIG, Material 3 Expressive, modern web), accessibility, and anti-slop critique. Use in Phase 4 after UX flows are defined, or when redesigning a generic/cluttered interface. Do not use for backend-only or non-UI tasks.
license: MIT
metadata:
  version: "1.0.0"
  phase: "4"
  category: "design"
---

# Human-Centered UI Design & Design Systems

Create deliberate, accessible, platform-respectful interfaces that look crafted by a senior product designer — never generic AI templates.

## When to Use / Not Use
- **Use:** Establishing a product's visual direction, design tokens, component system, responsive behavior, motion rules, or critiquing/polishing UI.
- **Do not use:** Backend-only services, database migrations, or non-UI scripts.

## Inputs
- `docs/00-product-vision.md`, `docs/08-user-flows.md`, `docs/09-screen-inventory.md`, target platforms.

## Execution Steps
1. **Establish Design Direction (`docs/10-ux-design-system.md`):**
   - Define brand personality, density mode (editorial, focused utility, dense workspace, consumer mobile), and target platform conventions (`../../references/design-principles/platform-guidelines.md`):
     - iOS/macOS → Apple Human Interface Guidelines (native navigation, Dynamic Type, safe areas, haptics).
     - Android → Material Design 3 & Material 3 Expressive (color roles, adaptive layouts, touch targets).
     - Web → Semantic HTML, responsive breakpoints, keyboard-first focus rings, reduced-motion support.
2. **Define Three-Layer Design Tokens:**
   - **Primitive tokens:** Color ramp, type families, spacing scale (4/8px rhythm), radii, elevation/borders.
   - **Semantic tokens:** `surface-primary`, `text-secondary`, `accent-action`, `status-danger` (light + dark mode).
   - **Component tokens:** Button, input, sheet, modal, table, navigation bar specs + interactive states (`default`, `hover`, `focus-visible`, `active`, `disabled`, `error`).
3. **Apply Anti-Slop Critique (`../../core/03-anti-slop-standards.md`):**
   - Reject unmotivated neon/purple gradients, excessive glassmorphism, generic 4-card KPI dashboards, inconsistent spacing, arbitrary icons, and decorative motion.
   - Ensure strong visual hierarchy (clear primary CTA, scannable typography, generous purposeful whitespace).
4. **Verify Accessibility (WCAG 2.2 AA Minimum):**
   - Color contrast >= 4.5:1 (normal text), >= 3:1 (large text & UI controls); touch targets >= 44×44pt (iOS) / 48×48dp (Android); full keyboard & screen-reader semantics; `prefers-reduced-motion` honored.
5. **Visual Finish Gate (During Implementation):** When browser/simulator tools are available, inspect rendered screenshots across mobile, tablet, and desktop viewports before signing off.

## Outputs
- `docs/10-ux-design-system.md` (design direction, token table, component specs, responsive & a11y rules).

## References & Templates
- `../../references/design-principles/platform-guidelines.md`
- `../../references/design-principles/ux-and-accessibility.md`

## Validation & Exit Criteria
- Complete token system defined, platform conventions respected, zero anti-slop patterns, WCAG 2.2 AA requirements explicit, every screen in `docs/09` covered.
