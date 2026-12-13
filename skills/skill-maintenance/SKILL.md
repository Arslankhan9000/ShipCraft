---
name: skill-maintenance
description: Periodic research, freshness verification, ecosystem benchmark review, adapter regeneration, and changelog maintenance for ShipCraft itself. Use when updating ShipCraft for new AI coding agents, frameworks, security standards, or quarterly reviews. Do not use during ordinary end-user product engineering.
license: MIT
metadata:
  version: "1.0.0"
  phase: "maintenance"
  category: "meta"
---

# Continuous Skill Research & Maintenance

Keep ShipCraft accurate, compatible, and evidence-backed over time without chasing hype or breaking stable practices.

## When to Use / Not Use
- **Use:** Quarterly reviews, adding support for a new AI coding agent or skill format, refreshing technology/security/design references, or auditing ShipCraft's own health.
- **Do not use:** When building an end-user application with ShipCraft.

## Inputs
- Current ShipCraft repository, `CHANGELOG.md`, `core/04-continuous-improvement.md`, and web research tools.

## Execution Steps
1. **Run Diagnostics First:** Execute `node scripts/doctor.mjs` and `node tests/run-all.mjs` to establish current repository health.
2. **Audit Ecosystem Changes (Primary Sources Only):**
   - Check updates to `agentskills.io`, `AGENTS.md`, Codex, Gemini CLI / Antigravity, Claude Code, DeepSeek, Kimi, GLM, Cursor, Copilot, and Windsurf.
   - Review major framework/runtime LTS releases, OWASP updates, Apple HIG / Material 3 / WCAG updates, and leading open-source skill repos.
   - Verify release dates and real compatibility — never rely on rumor or social hype.
3. **Apply the 4-Condition Adoption Gate (`../../core/04-continuous-improvement.md`):**
   - Primary source verified? Material improvement? Production-stable? Documented & tested?
   - Reject churn: keep proven practices intact unless clear evidence justifies replacement.
4. **Update Canonical Files & Regenerate Adapters:**
   - Update only canonical files in `core/`, `skills/`, `references/`, `templates/`, `workflows/`.
   - Run `node scripts/build-adapters.mjs` so all generated files in `adapters/` stay synchronized.
   - Update `CHANGELOG.md` and `last_verified` timestamps.
5. **Re-Verify:** Run `node scripts/doctor.mjs` and `node tests/run-all.mjs`; confirm 100% pass.

## Outputs
- Updated canonical docs/manifests/adapters, updated `CHANGELOG.md`, and verified test/doctor output.

## Validation & Exit Criteria
- All primary sources dated and verified; adapters regenerated cleanly; `doctor.mjs` and `tests/run-all.mjs` pass with zero errors.
