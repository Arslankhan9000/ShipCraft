# Visual & Simulator Iteration Loop — Making Existing Products & UI/UX Significantly Better

> **Core Rule:** Static code edits are **never** "done" for UI/UX. "Better" means measurably closer to top category-leading apps in hierarchy, clarity, motion, and native feel — verified visually in the real running app whenever possible.

---

## Step 1: Diagnose Exact Top-3 Deficits First (Before Editing)
1. **Boot the real app** (browser dev server, iOS Simulator, or Android Emulator) and capture screenshots of the target screen(s). *(If the app cannot run in this environment, inspect committed screenshot fixtures + real component/token code and explicitly state `"Visual runtime unavailable — static code audit only"`.)*
2. Name the **exact top 3–5 concrete defects** with `file:line` + visual evidence — never vague complaints:
   - *Bad:* "The screen looks a bit cluttered and outdated."
   - *Good:* "(1) Three equal-weight text rows compete with zero focal hierarchy (`HomeView.swift:48-72`); (2) Nested card inside card wastes 40pt horizontal width (`LessonCard.swift:19`); (3) Primary CTA falls below the fold on iPhone SE (`OnboardingView.swift:112`); (4) Missing empty and offline states."

## Step 2: Benchmark Against Winning Category Patterns (Pattern, Not Pixels)
1. If a live design-reference MCP (e.g., Appllama MCP) or browser is connected, inspect real top-grossing screens for the same screen type + flow. Otherwise query `node scripts/search-kb.mjs <category>` (or `.agents/scripts/search-kb.mjs`).
2. Write a **checkable 6-line target visual spec** (every line verifiable in a screenshot):
   - Layout skeleton & focal point
   - Hierarchy order (1st read → 2nd read → primary CTA)
   - Control choices (native controls, zero fake widgets)
   - Spacing rhythm & container flattening (what gets deleted)
   - Color/typography token mapping (light + dark)
   - Key motion/feedback moments & edge states

## Step 3: Execute the 5 Surgical Upgrade Verbs (In Order)
Apply only the verbs needed for the user's scope:
1. **`Critique`:** Check Nielsen's 10 heuristics + cognitive load (flag any decision point with **> 4 visible options**; simplify or progressively disclose).
2. **`Distill`:** Strip 30% visual noise — delete nested cards, redundant borders/shadows, tracked-caps eyebrows, duplicate labels, and competing buttons until **ONE primary user goal** dominates.
3. **`Clarify`:** Fix visual hierarchy, spacing rhythm (more space above headings than below), contrast (`>= 4.5:1`), and action-specific copy (buttons name their action; errors name the problem + recovery).
4. **`Harden`:** Wire every real state (`loading` skeleton, `empty` with single CTA, `error` with retry, `offline` banner/queue, long-text truncation, Dynamic Type AX5 / 200% zoom, keyboard glide, double-tap guard, authz/validation).
5. **`Polish`:** Optical alignment, continuous corners, native spring motion (`prefers-reduced-motion` safe), haptics, and consistent icon family (SF Symbols / Material Symbols / clean SVG).

## Step 4: Live Visual & Flow Verification Loop (Batch Fixes)
1. **Capture screenshots** at shipped sizes and compare against your Step 2 target spec:
   - **Web Matrix:** Desktop `1280×800`, Wide `1920×1080` (container capped), Mobile `390×844` — Light + Dark, Keyboard focus visible.
   - **Mobile Matrix:** Primary iPhone Pro (Dynamic Island), Small iPhone SE (compression & CTA reachability), Android Pixel (Material back gesture & insets) — Light + Dark, Dynamic Type XL/AX5, Reduce Motion.
2. **Walk 1 Step Before & 1 Step After:** Verify entrance transition, exit transition, state preservation across navigation, and Back-button semantics (one-way doors use `replace`, not `push`).
3. **Batch-Fix & Re-Capture:** Fix every defect spotted in one look before taking the next screenshot.
4. **The Bar:** Do not stop at "slightly better than the broken original." Stop when an honest side-by-side against top category apps holds up in hierarchy, clarity, craft, and state completeness — or explicitly report any remaining gap/blocker.
