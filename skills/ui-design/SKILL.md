---
name: ui-design
description: Diamond-grade human-centered UI/UX design, critique, refinement, and redesign engine for Web, iOS, Android, and Cross-Platform apps. Enforces the unbreakable Craft Floor, native fidelity laws, 5 surgical upgrade verbs (Critique, Distill, Clarify, Harden, Polish), and live visual/simulator verification. Use when designing, fixing, polishing, or redesigning any UI. Do not use for backend-only or non-UI tasks.
license: MIT
metadata:
  version: "2.1.0"
  phase: "4,mode-b"
  category: "design"
---

# Diamond UI/UX Design & Visual Craft Engine

Produce interfaces that hold up side-by-side against top category-leading apps — never generic AI templates or superficial gradient swaps.

## When to Use / Not Use
- **Use:** Designing new screens, fixing weak/cluttered existing UI, redesigning an app, establishing design tokens (`DESIGN.md`), or auditing visual hierarchy, copy, motion, and accessibility.
- **Do not use:** Backend-only APIs, DB migrations, or non-UI scripts.

## Mandatory References (Load Immediately)
- `../../references/design-principles/craft-floor.md` — Unbreakable mechanical floor, banned slop list, native fidelity laws, Refinement vs. Redesign law.
- `../../references/design-principles/human-first-and-anti-ai.md` — Everyday-human 3-second clarity, plain language, zero track-breaking friction, banned AI copy/visual/code tells, and strict design-system governance.
- `../../references/design-principles/visual-iteration-loop.md` — Diagnose Top-3 Deficits → Pattern Spec → 5 Surgery Verbs → Live Browser/Simulator Screenshot Loop.
- `../../references/design-principles/platform-guidelines.md`, `../../references/design-principles/ux-and-accessibility.md`, & `../../references/design-principles/web-and-mobile-motion-catalog.md`.

## Execution Steps
1. **Determine Mode & Surface Scale (`craft-floor.md` §1):**
   - **Refinement** (preserve incumbent identity, copy & working behavior; elevate surgically) vs. **Redesign** (replace broken visual world cleanly — never split the difference).
   - **Persuade/Experience** (bold POV, signature focal moment on screen 1) vs. **Operate/Read** (calm precision, ONE primary CTA, zero decorative clutter).
2. **Diagnose Before Drawing (`visual-iteration-loop.md` Step 1–2):**
   - For existing UI: boot/inspect the real screen first and name the **exact Top 3–5 concrete defects** (`file:line` + visual evidence).
   - Study winning category patterns (live MCP like Appllama if connected, or `references/industry-products/`) and write a **6-line checkable visual spec** (every line verifiable in a screenshot).
3. **Enforce the Unbreakable Craft Floor (`craft-floor.md` §2–4):**
   - Semantic tokens only (Light + Dark day one); zero nested cards; zero tracked-caps eyebrows; zero one-sided accent bars; zero emoji-as-icons (SF Symbols / Material Symbols / clean SVG); zero `transition: all`; native mobile controls + continuous corners + push-vs-replace one-way door navigation; WCAG 2.2 AA contrast & Dynamic Type AX5 / 200% zoom.
4. **Execute the 5 Surgical Verbs (`visual-iteration-loop.md` Step 3):**
   - **`Critique`** (Nielsen 10 heuristics, flag >4 visible options) → **`Distill`** (cut 30% noise & redundant chrome) → **`Clarify`** (hierarchy, spacing rhythm, action copy) → **`Harden`** (loading, empty, error, offline, keyboard glide, double-tap guard) → **`Polish`** (optical balance, spring motion, haptics).
5. **Live Visual & Flow Verification Loop (`visual-iteration-loop.md` Step 4):**
   - Capture real rendered screenshots across target viewports/devices (Web: 1280×800 + 390×844; Mobile: iPhone Pro + SE + Pixel; Light + Dark) → batch-fix all visible defects → walk 1 step before & 1 step after in the flow. If runtime is unavailable, disclose explicitly.

## Outputs
- Checkable visual spec / updated `DESIGN.md` tokens, production UI changes, and before-vs-after visual verification evidence.

## Validation & Exit Criteria
- Zero Craft Floor violations; all 5 surgery verbs addressed; every screen state (`loading`/`empty`/`error`/`offline`) wired; real visual check executed (or explicit runtime limitation disclosed).
