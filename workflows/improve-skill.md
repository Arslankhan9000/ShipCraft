# Workflow: Improve Existing AI Skill (Mode D)

> **Entry Condition:** User wants to refactor, modernize, or strengthen an existing AI skill or agent toolkit.

## Execution Steps

1. **Baseline Audit (`workflows/audit-skill.md`):**
   - Run `node scripts/audit-skill.mjs <target>` and record baseline score, line counts, defects, and working features to preserve.
2. **Refactoring Plan (Hard Gate for Breaking Changes):**
   - Prioritize P0/P1 fixes (conflicting rules, broken links, missing exit criteria, context bloat, legacy-only format, unsafe instructions) while preserving working capabilities.
3. **Execute Refactoring (`skills/skill-improvement`):**
   - Split monolithic files via progressive disclosure (`<= 150 lines` per `SKILL.md`), add explicit negative triggers, degraded-mode fallbacks, and `agentskills.io` + `AGENTS.md` compatibility.
4. **Before-and-After Verification:**
   - Re-run `node scripts/audit-skill.mjs <target>` and target skill tests.
   - Compare before-and-after metrics honestly in `templates/skill-audit/skill-audit-report.md` and update the target's changelog.
