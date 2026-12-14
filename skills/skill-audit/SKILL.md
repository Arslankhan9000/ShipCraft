---
name: skill-audit
description: Mode D universal AI skill evaluator. Audits any external SKILL.md, AGENTS.md, CLAUDE.md, .cursorrules, system prompt, or agent toolkit across 13 criteria (clarity, conflicts, token efficiency, progressive disclosure, compatibility, security, practical effectiveness). Use when evaluating or reviewing an AI skill. Do not assume a popular skill is good without evidence.
license: MIT
metadata:
  version: "2.0.0"
  phase: "mode-d"
  category: "meta"
---

# Universal AI Skill Auditor (Mode D)

Evaluate AI skills, prompts, and agent toolkits on actual engineering effectiveness — never star count or README claims.

## When to Use / Not Use
- **Use:** Auditing an existing `SKILL.md`, prompt library, `AGENTS.md`/`CLAUDE.md`, `.cursorrules`, or multi-agent skill repo before adopting or refactoring it.
- **Do not use:** Auditing ordinary web/mobile/backend application code (use `existing-product-audit` instead).

## Inputs
- Target skill file or repository path, and optional target agent platforms / models.

## Execution Steps
1. **Run Static Skill Diagnostics First (When Shell Exists):**
   - Execute `node ../../scripts/audit-skill.mjs <target-path>` (fall back to direct file inspection if shell is unavailable).
2. **Inspect Complete Structure (Not Just README):**
   - Read every `SKILL.md`, manifest, hook, script, reference, and adapter file.
3. **Evaluate Across 13 Criteria (`../../templates/skill-audit/skill-audit-report.md`):**
   (1) Purpose & activation clarity, (2) negative triggers / scope boundaries, (3) instruction determinism (no vague "make it great"), (4) workflow completeness & exit criteria, (5) technical accuracy & freshness, (6) model compatibility (works on `Constrained` models?), (7) tool integration & degraded fallbacks, (8) progressive disclosure & token efficiency (`<= 150 lines` per `SKILL.md`), (9) error recovery, (10) security & prompt-safety hygiene, (11) maintainability & single-source-of-truth (zero duplicated skill trees), (12) documentation accuracy, (13) practical benchmark quality.
4. **Flag Specific Failure Patterns:**
   - Conflicting directives (e.g., "be ultra-brief" vs. "write exhaustive specs"), bloated monolithic prompts, broken relative links, hardcoded model/tool assumptions, missing edge cases, outdated legacy-only formats (`.cursorrules` only).
5. **Run Benchmark Evaluation (Optional / Recommended):**
   - Test against relevant scenarios in `../../benchmarks/skill-quality/scenarios.json` without fabricating scores.

## Outputs
- Evidence-backed Skill Audit Report (`../../templates/skill-audit/skill-audit-report.md`) with P0–P3 findings, static metrics, and improvement recommendations.

## Validation & Exit Criteria
- Every finding cites concrete `file:line` evidence; static metrics separated from expert/measured benchmark results; zero unverified claims.
