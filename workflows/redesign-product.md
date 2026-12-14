# Workflow: UI/UX Modernization & Product Redesign

> **Operating Mode:** Mode B (Improve Existing Product)  
> **Core Rule:** Never just swap colors, add gradients, or sprinkle glassmorphism. Fix real usability, navigation, hierarchy, accessibility, and missing-state problems.

## Execution Steps (8-Pass Loop)

1. **Screen Inventory & Real Inspection (`skills/existing-product-audit` + `skills/ux-research`):**
   - Inspect live screens/screenshots (via browser/simulator if available) and source components.
   - Inventory all screens, navigation paths, forms, onboarding, and missing states (`empty`, `loading`, `error`, `offline`).
2. **Usability & Anti-Slop Audit (`skills/ui-design` + `core/03-anti-slop-standards.md`):**
   - Diagnose *why* the current UI feels weak: unclear primary action, inconsistent spacing/typography, broken hierarchy, high form friction, WCAG 2.2 AA contrast/keyboard failures, or platform-convention violations (Apple HIG / Material 3 / Web).
3. **Design Direction & System Upgrade (`docs/10-ux-design-system.md`):**
   - Define cohesive semantic tokens (primitive → semantic → component), clean information architecture, and updated component specs.
   - Present before/after strategy and obtain user approval before broad UI rewrites.
4. **Incremental Implementation (`skills/web-engineering` or `skills/mobile-engineering`):**
   - Implement token layer first → navigation shell → highest-impact screens → edge states, preserving working business logic and tests.
5. **Visual & Accessibility Verification (`skills/testing-qa`):**
   - Compare before-and-after screenshots across mobile/tablet/desktop viewports when browser/device tools exist (never claim pixel-perfect results without visual verification); verify keyboard, screen reader, and reduced-motion behavior.
