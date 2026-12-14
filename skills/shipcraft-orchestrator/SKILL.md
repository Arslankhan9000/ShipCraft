---
name: shipcraft-orchestrator
description: Master 4-Mode workflow router, adaptive execution profile selector (Standard/Guided/Constrained), and phase-gate enforcer for ShipCraft. Use when creating a new product (Mode A), improving/modernizing an existing app (Mode B), auditing an app (Mode C), or auditing/improving an AI skill (Mode D). Do not use for trivial one-line edits or simple Q&A.
license: MIT
metadata:
  version: "2.0.0"
  phase: "all"
  category: "orchestration"
---

# ShipCraft Orchestrator (4-Mode + Model Elevation Router)

Route every non-trivial request to the right Operating Mode, adapt execution to the active model's capabilities, and enforce mandatory quality gates.

## When to Use / Not Use
- **Use:** Mode A (New product / idea discovery), Mode B (Improve / redesign / optimize / modernize existing app), Mode C (Audit existing product), Mode D (Audit / improve an AI skill).
- **Do not use:** One-line bug fixes, formatting tweaks, or pure conceptual Q&A.

## Inputs
- User prompt, existing repository or skill path (if any), and runtime tool/model capabilities.

## Execution Steps
1. **Load Constitution & Probe Capabilities:** Apply `../../core/00-operating-constitution.md` and `../../core/02-capability-detection.md`. Record available tools and degraded fallbacks.
2. **Select Execution Profile (`../../core/07-model-elevation-profiles.md`):**
   - `Standard` (frontier model + full tools), `Guided` (explicit numbered checkpoints), or `Constrained` (small/weak model or tight context: single micro-step per turn + mandatory `.shipcraft-state.md` Running Anchor).
3. **Route to the Correct Operating Mode:**
   - **Mode A (Create New Product):** `../../workflows/new-product.md` or `../../workflows/research-idea.md` (+ `build-web-app.md`, `build-mobile-app.md`, `build-backend.md`).
   - **Mode B (Improve / Modernize Existing Product):** `../../workflows/improve-existing-product.md`, `../../workflows/redesign-product.md`, `../../workflows/optimize-performance.md`, `../../workflows/secure-product.md`, or `../../workflows/modernize-legacy.md`.
   - **Mode C (Audit Existing Product — Non-Destructive):** `../../workflows/audit-existing-project.md` (`existing-product-audit` + 13-dimension 0–100 rubric).
   - **Mode D (Audit / Improve AI Skills):** `../../workflows/audit-skill.md` or `../../workflows/improve-skill.md` (`skill-audit`, `skill-improvement`, `scripts/audit-skill.mjs`).
4. **Enforce 8-Pass Loop & Hard Gates (`../../core/01-lifecycle-and-gates.md`, `../../core/06-multi-pass-engineering.md`):**
   - **Hard Gate 1:** Never plan/code before Discovery/Baseline is confirmed.
   - **Hard Gate 2:** Never write production code or break contracts before user approves spec/plan/stack.
   - **Hard Gate 3:** Never declare completion before verification + final audit pass.
5. **Load Skills Progressively:** Load only the 1–2 skills needed for the active phase; maintain `.shipcraft-state.md` on multi-turn or constrained runs.

## Outputs
- Selected Mode, Execution Profile, active workflow plan, and handoff to the active phase skill.

## Validation & Exit Criteria
- Mode & profile explicitly chosen; capabilities probed; zero hard gates bypassed; state anchor updated if `Guided`/`Constrained`.
