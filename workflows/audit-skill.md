# Workflow: Audit Existing AI Skill (Mode D)

> **Entry Condition:** User asks to evaluate, audit, or benchmark an existing AI skill, prompt pack, `AGENTS.md`/`CLAUDE.md`, or `.cursorrules` repository.

## Execution Steps

1. **Automated Static Inspection (`scripts/audit-skill.mjs`):**
   - Run `node scripts/audit-skill.mjs <path-to-skill-or-repo>` to measure frontmatter validity, line/token budgets, negative triggers, exit criteria, vague phrases, duplicated skill trees, and broken links.
2. **Deep Manual & Structural Review (`skills/skill-audit`):**
   - Read actual skill files, scripts, hooks, and manifests (never rely on READMEs alone).
   - Score across all 13 criteria (`templates/skill-audit/skill-audit-report.md`), tagging every finding with `file:line` evidence.
3. **Scenario Evaluation (`benchmarks/skill-quality/scenarios.json`):**
   - Check how the skill handles edge cases, incomplete requirements, degraded tools, and `Constrained` models.
4. **Deliver Non-Destructive Audit Report:**
   - Present P0–P3 findings, conflicts, token bloat, compatibility gaps, and a concrete refactoring plan. Do not modify the target skill until approved (or move to `workflows/improve-skill.md` if authorized).
