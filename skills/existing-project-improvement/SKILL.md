---
name: existing-project-improvement
description: High-impact Mode B surgery engine for fixing and elevating existing applications (product, UI/UX, architecture, performance, security, reliability) without reckless rewrites. Diagnoses exact Top 3-5 root defects from running code/screens, applies surgical fixes, and proves before-vs-after gains. Do not use for greenfield idea discovery.
license: MIT
metadata:
  version: "2.1.0"
  phase: "mode-b"
  category: "lifecycle"
---

# Existing Project Improvement & Surgery Engine (Mode B)

Turn weak, buggy, cluttered, or incomplete existing products into crisp, reliable, category-competitive software — without drowning the user in abstract docs or breaking working features.

## When to Use / Not Use
- **Use:** User wants to fix an existing app, make its UI/UX significantly better, resolve P0/P1 bugs, close product/UX gaps, or upgrade architecture/performance/security.
- **Do not use:** Greenfield ideas with no codebase (`product-discovery`), or read-only audits where no edits were requested (`existing-product-audit`).

## Inputs
- Existing repository, user's improvement goal, and runtime tools (shell, browser, simulator/emulator).

## Execution Steps
1. **Run & Inspect Reality First (Never Guess from Folder Names):**
   - Trace actual execution paths, data models, auth, navigation, tokens, and tests.
   - Run the existing build/test suite AND boot/screenshot the app (if runtime exists) to capture a real baseline.
2. **Name Exact Top 3–5 Root Defects (P0 → P1 First):**
   - Cite exact `file:line` + screenshot/test evidence. Never spend time on `P3` icon tweaks while `P0` crashes, broken flows, authz holes, or severe UX blockers exist.
   - Classify scope: **Refinement** vs. **Redesign** (`../../references/design-principles/craft-floor.md`) and **Keep / Improve / Refactor / Replace / Remove** (`legacy-modernization`).
3. **Align Quickly & Execute Vertically:**
   - If the user already authorized fixing clear defects, proceed after presenting the concise P0–P1 fix plan; pause for explicit approval only on breaking API/schema migrations, major stack swaps, or full visual redesigns.
   - For UI/UX fixes, load `skills/ui-design/SKILL.md` and run the 5 Surgery Verbs (`Critique → Distill → Clarify → Harden → Polish`) + live visual loop (`../../references/design-principles/visual-iteration-loop.md`).
   - For backend/perf/security fixes, enforce `../../core/08-iron-laws-and-anti-rationalization.md`: **no fixes without root-cause investigation first** (3-Fix Stop Rule), reproduce bugs with a failing test before patching, keep diffs **strictly surgical** (never touch unrelated adjacent code), and simplify bloated logic.
4. **Prove Before-vs-After Improvement (Pass 6–8):**
   - Re-run builds, unit/integration/E2E tests, and live visual/simulator screenshots (or equivalent perf benchmarks).
   - Compare before vs. after honestly; disclose any unverified surface (e.g., physical device not attached).

## Outputs
- Concrete Top-Defects Diagnosis, surgical tested fixes, synchronized docs, and honest Before-vs-After verification report.

## References
- `../../references/design-principles/craft-floor.md`
- `../../references/design-principles/visual-iteration-loop.md`
- `../../workflows/improve-existing-product.md`

## Validation & Exit Criteria
- Real baseline verified; zero regressions on existing tests; P0/P1 defects resolved with `file:line` + test/screenshot proof; docs synchronized.
