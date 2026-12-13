# Contributing to ShipCraft (Maintainer Guide)

> **Scope:** This file is for contributors maintaining the `ShipCraft` repository itself. End-user agents working on a product should read `AGENTS.md` and `skills/shipcraft-orchestrator/SKILL.md`.

## Core Maintenance Rules

1. **Single Source of Truth:** Edit canonical files in `core/`, `skills/`, `references/`, `templates/`, and `workflows/` only. Never hand-edit generated files under `adapters/`.
2. **Regenerate Adapters:** After any change to `core/` or `skills/`, run:
   ```bash
   node scripts/build-adapters.mjs
   ```
3. **Progressive Disclosure Budget:** Keep every `skills/*/SKILL.md` at or under **150 lines**. Move bulky checklists, matrices, or examples into `references/` or `templates/` and link them cleanly.
4. **Evidence Over Invention:** In `references/industry-products/`, cite publicly documented engineering blogs, official docs, or talks. Clearly mark inferred patterns and never fabricate internal architectures or market statistics.
5. **Validate Before Committing:** Run the full test suite and doctor check:
   ```bash
   node scripts/doctor.mjs
   node tests/run-all.mjs
   ```
6. **Changelog Discipline:** Record all skill, reference, and adapter updates in `CHANGELOG.md` and update `last_verified` metadata when refreshing references.
