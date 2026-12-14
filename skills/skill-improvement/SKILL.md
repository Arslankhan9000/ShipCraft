---
name: skill-improvement
description: Mode D universal AI skill refactoring and upgrade engine. Refactors weak, bloated, conflicting, or outdated AI skills into modular, model-agnostic, progressive-disclosure agentskills.io bundles validated with before-and-after benchmarks. Use after skill-audit identifies concrete gaps. Do not break working skill capabilities without justification.
license: MIT
metadata:
  version: "2.0.0"
  phase: "mode-d"
  category: "meta"
---

# Universal AI Skill Improvement Engine (Mode D)

Transform weak, bloated, or brittle AI skills into crisp, portable, high-leverage engineering skills — and prove the improvement with repeatable checks.

## When to Use / Not Use
- **Use:** Upgrading an existing `SKILL.md`, `AGENTS.md`, `.cursorrules`, or skill repo after running `skill-audit`.
- **Do not use:** Rewriting a working skill from scratch without first preserving its validated strengths and baseline behavior.

## Inputs
- Target skill/repo and completed Skill Audit Report from `skill-audit`.

## Execution Steps
1. **Capture Baseline:** Run `node ../../scripts/audit-skill.mjs <target-path>` and record baseline static score, line counts, defects, and benchmark scenario behavior (`../../benchmarks/skill-quality/scenarios.json`).
2. **Preserve Working Behavior First:** List all existing capabilities, commands, and triggers that users rely on so refactoring does not silently regress them.
3. **Apply Targeted Refactorings (P0 → P3):**
   - **Structure & Progressive Disclosure:** Split monolithic prompts (>150 lines) into concise `SKILL.md` + `references/` + `templates/`.
   - **Resolve Conflicts & Vagueness:** Replace conflicting rules and vague adjectives ("make it awesome") with ordered steps, explicit inputs/outputs, decision rules, and verifiable exit criteria.
   - **Add Missing Safeguards:** Add negative triggers ("Do not use for..."), degraded-mode fallbacks (`core/02`), and `Constrained` model guidance (`core/07`).
   - **Upgrade Compatibility:** Migrate legacy `.cursorrules`-only skills to canonical `agentskills.io` `SKILL.md` + thin multi-platform manifests/adapters (eliminate duplicated copies).
4. **Re-Verify Before vs. After:**
   - Re-run `node ../../scripts/audit-skill.mjs <target-path>` and compare before/after static scores, token/line reduction, and link/manifest health.
   - Run relevant benchmark scenarios (`../../benchmarks/skill-quality/scenarios.json`) and record honest results (never fabricate "% better" claims).
5. **Document Versioned Changes:** Update the skill's `CHANGELOG.md` and regression tests.

## Outputs
- Refactored skill bundle, before-and-after audit diff, benchmark evaluation notes, and versioned changelog entry.

## Validation & Exit Criteria
- Static audit errors reduced to 0; preserved capabilities verified; before-and-after metrics reported honestly; zero fabricated benchmark gains.
