# Platform Design Guidelines Reference (Apple HIG, Material 3, Modern Web)

> **Principle:** Respect the user's platform conventions. Cross-platform brand identity comes from typography, color, tone, and information architecture — not fighting native navigation or accessibility behavior.

## 1. Apple Human Interface Guidelines (iOS / macOS)
- **Navigation:** Bottom `TabView` (3–5 top-level sections) on iOS; `NavigationSplitView` / sidebar on iPadOS & macOS; standard swipe-back gesture and clear back-button titles.
- **Typography & Layout:** Support Dynamic Type (never clip text at larger accessibility sizes); respect safe-area insets (Dynamic Island, home indicator); minimum **44×44 pt** touch targets.
- **Interaction & Feedback:** Native sheets, confirmation dialogs for destructive actions (red destructive role), subtle system haptics, dark mode semantic system colors.
- **Privacy & Store Rules:** Just-in-time permission prompts with clear purpose strings; mandatory in-app account deletion if account creation exists.

## 2. Material Design 3 & Material 3 Expressive (Android)
- **Color Roles:** Use semantic tonal color roles (`primary`, `onPrimary`, `surface`, `surfaceContainer`, `onSurfaceVariant`, `error`) supporting light/dark themes and optional dynamic color.
- **Navigation & Ergonomics:** Bottom navigation bar (3–5 destinations) on compact screens, Navigation Rail on medium/tablet screens; edge-to-edge system bar handling; minimum **48×48 dp** touch targets.
- **Expressive Craft:** Intentional type scale hierarchy, responsive motion physics (spring-based transitions respecting reduced-motion settings), clear visual containment without noisy borders everywhere.

## 3. Modern Web Design Standards
- **Semantic Structure:** Use native `<header>`, `<nav>`, `<main>`, `<section>`, `<button>`, `<a href>`, `<label>` — never clickable `<div>`s.
- **Responsive Design:** Fluid layouts across mobile (`360–430px`), tablet (`768px`), and desktop (`1280px+`) without horizontal scroll traps; comfortable reading line length (`60–75ch`).
- **Focus & Keyboard:** Visible `:focus-visible` outlines on every interactive element, logical tab order, Escape closes modals/popovers, focus trapped inside open dialogs and restored on close.
- **Motion:** Honor `@media (prefers-reduced-motion: reduce)`; animate only compositor-friendly properties (`transform`, `opacity`) and keep micro-interactions fast (`150–250ms`).
