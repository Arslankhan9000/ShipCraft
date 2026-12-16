# Workflow: UI/UX Modernization & Product Redesign (Diamond Edition)

> **Operating Mode:** Mode B (Improve Existing Product)  
> **Core Rule:** Never just swap colors, add gradients, or sprinkle glassmorphism. Enforce `../references/design-principles/craft-floor.md` and `../references/design-principles/visual-iteration-loop.md`.

## Execution Steps

1. **Boot & Diagnose Top 3–5 Concrete Deficits (`visual-iteration-loop.md` Step 1):**
   - Launch the live app (browser / iOS Simulator / Android Emulator) and capture current screenshots.
   - Name the exact top 3–5 concrete defects with `file:line` + visual evidence (e.g., flat hierarchy, nested cards, non-native controls, CTA below fold on SE, missing empty/error/offline states).
   - Declare **Refinement** (preserve incumbent brand/copy/behavior) vs. **Redesign** (replace broken visual world cleanly — never split the difference) and **Surface Mode** (`Persuade/Experience` vs. `Operate/Read`).
2. **Benchmark Winning Category Patterns (`visual-iteration-loop.md` Step 2):**
   - Study top category-leading screens (via live MCP like Appllama if connected, or `node scripts/search-kb.mjs <category>`).
   - Write a **6-line checkable visual spec** (layout skeleton, hierarchy order, native control choices, spacing/flattening, token mapping, motion & edge states) — every line verifiable in a screenshot.
3. **Apply the 5 Surgical Verbs (`skills/ui-design`):**
   - **`Critique`** (Nielsen heuristics + flag decision points with >4 options) → **`Distill`** (cut 30% noise, flatten nested cards, delete eyebrows/redundant borders) → **`Clarify`** (spacing rhythm, contrast >=4.5:1, action copy) → **`Harden`** (loading, empty, error, offline, keyboard glide, Dynamic Type AX5 / 200% zoom, double-tap guard) → **`Polish`** (optical alignment, continuous corners, spring motion, haptics).
4. **Implement Incrementally (`skills/web-engineering` or `skills/mobile-engineering`):**
   - Update semantic tokens (`DESIGN.md` / theme) first → navigation shell → highest-impact screens → edge states, preserving working business logic and tests.
5. **Live Visual & Flow Verification Loop (`visual-iteration-loop.md` Step 4):**
   - Re-capture screenshots across target viewports/devices (Web: 1280×800 + 390×844; Mobile: iPhone Pro + SE + Pixel; Light + Dark) and walk 1 step before & 1 step after in the flow.
   - Batch-fix every visible defect until an honest side-by-side holds up against top category apps (never stop at "slightly better than broken"). Disclose explicitly if runtime visual tools were unavailable.
