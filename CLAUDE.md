# ShipCraft — Claude Code Entry (`CLAUDE.md`)

Follow the universal ShipCraft product engineering rules in `AGENTS.md` and route non-trivial product requests through `skills/shipcraft-orchestrator/SKILL.md`.

## Claude Code Native Mapping
- **Skills:** Loaded progressively from `skills/*/SKILL.md` (via `.claude-plugin/plugin.json`).
- **Subagents:** When running Phase 9 (`security-audit`) or Phase 11 (`product-audit`), spawn independent read-only or review subagents when available to avoid confirmation bias; otherwise perform sequential role-switching passes.
- **Hard Gates:** Never start coding before Hard Gate 2 approval; never claim tests pass or code is secure without verified command output.
