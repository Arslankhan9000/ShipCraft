# Diamond Craft Floor — Unbreakable UI/UX & Native Fidelity Laws

> **Load immediately** whenever designing, fixing, polishing, or redesigning any Web, iOS, Android, or Cross-Platform UI. These are **concrete, checkable laws** — violating any of them is a defect, not a style preference. A pinned project brief/design system overrides a default only where explicitly specified, never a hard accessibility or anti-slop ban.

---

## 1. Refinement vs. Redesign Law (Critical for Existing Products)
- **Refinement preserves:** Keep the incumbent brand identity, factual copy, working behavior, and everything outside scope. Elevate hierarchy, spacing, contrast, states, and craft surgically.
- **Redesign replaces:** Keep product truth, content, and functionality, but treat the old UI as an **anti-reference** — establish a clean replacement direction and update `DESIGN.md` / tokens completely. **Never split the difference by putting surface polish on a broken layout.**
- **Surface-Mode Ambition Scaling:**
  - *Persuade / Experience* (landing pages, onboarding, consumer hero flows): Bold POV, one memorable signature focal moment visible on screen 1, real product UI or imagery, ~60–80 words per screen.
  - *Operate / Read* (dashboards, SaaS tools, forms, settings, docs): Precision, calm restraint, familiar patterns, ONE clear primary CTA per screen, zero decorative chrome.

---

## 2. Hard Mechanical Floor (Web + Mobile)
1. **Tokens Only:** Every color, font family, spacing step, and radius comes from declared semantic tokens (`:root` / theme object). Zero literal hex codes or ad-hoc font names past the token block. Support **Light + Dark** cleanly from day one.
2. **Contrast & Colored Surfaces:** Body/placeholder text >= `4.5:1`; large text & UI controls >= `3:1`. On colored surfaces, tint secondary text from that surface's hue or foreground — never muddy neutral gray.
3. **Typography as Hierarchy:** One display size per screen; clear scale/weight steps (3–4 sizes, 2–3 weights max); `tabular-nums` on every counter, timer, stat, or price; web body measure `65–75ch`; tracking floor `-0.04em`; test real long copy + Dynamic Type XL/AX5 (iOS) / 200% zoom (web) without clipping.
4. **Spacing & Elevation Rhythm:** Tight within groups, generous between groups, **more space above a heading than below it**. Declare elevation **once** (clean border OR soft offset shadow — never a 1px border under a wide shadow).
5. **Layout & Overflow Safety (Web):** `overflow-x: clip` on `html`/`body` (never `hidden` or `100vw`); grid tracks with media use `minmax(0, 1fr)`; display headings carry `overflow-wrap: break-word; min-width: 0`; above-the-fold hero headline + 1 sentence + primary CTA visible at `1280×800` without scrolling.
6. **Motion & Reduced Motion:** Never `transition: all`; never animate `width`, `height`, `top`, or `left`. Use compositor-friendly properties (`transform`, `opacity`) or native spring physics reflecting gesture velocity. Honor `prefers-reduced-motion: reduce` (convert spatial motion to gentle fades).
7. **Interactive & Browser Polish:** Visible `:focus-visible` ring on every interactive control; keyboard Escape closes modals/sheets and restores focus; rapid double-taps cannot double-navigate or double-submit; theme selection/caret/focus rings to match the palette.

---

## 3. Explicit Banned AI-Slop Patterns (Refuse / Rewrite Immediately)
- **Nested cards** (a card inside a card) — flatten structure with spacing and alignment.
- **Same-size icon + heading + text card grids** used as default page structure.
- **Tracked ALL-CAPS eyebrow / kicker labels** above headings — delete them.
- **One-sided colored accent bars** on rounded boxes (`border-left: 4px solid ...` on a rounded card).
- **Emoji or raw Unicode glyphs standing in for UI icons** — use SF Symbols (iOS), Material Symbols (Android), or one consistent SVG stroke family (web).
- **Gradient text, gratuitous purple-to-blue gradients, or decorative glass/blur** (on iOS 26, Liquid Glass belongs strictly on the controls layer, never content cards, with `#available` fallback for older OS versions).
- **Generic 4-KPI-card hero dashboards**, decorative status dots, or arrows glued to link text.
- **Invented metrics, fake testimonials, fake logo walls, or placeholder lorem ipsum.**

---

## 4. Native Mobile Fidelity Laws (iOS SwiftUI / Android Compose / RN / Flutter)
1. **Native Controls Over Fake Clones:** Use real native Switch, Slider, SegmentedControl, DatePicker, Context Menu, and Sheet presentations — a rebuilt toggle that animates 50ms differently reads as fake instantly.
2. **Continuous Corners & Safe Areas:** Use continuous/squircle corners (`RoundedRectangle(style: .continuous)` / `borderCurve: 'continuous'`). Respect safe-area insets dynamically (Dynamic Island, home indicator, edge-to-edge Android bars) — never hardcode notch pixel numbers.
3. **Navigation Semantics (Push vs. Replace vs. Sheet):**
   - **Push** for drill-down hierarchy (edge-swipe back works naturally).
   - **Replace** for **one-way doors** (post-onboarding, post-login, post-checkout) so Back NEVER returns to a completed gate.
   - **Sheet / Modal** only for transient creation, filtering, or protected focus tasks.
4. **Touch & Haptics:** Minimum `44×44pt` (iOS) / `48×48dp` (Android) tappable area; visible press states; subtle native haptics on toggles/confirmations.
5. **Mobile Lifecycle & Keyboard:** Keyboard appear/dismiss glides smoothly without hiding the focused input or jump-cutting; backgrounding mid-flow preserves state; kill-and-relaunch restores persisted state cleanly; offline fails loudly or queues — never silently drops user input.
