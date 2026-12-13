# ShipCraft — Gemini CLI & Antigravity Entry (`GEMINI.md`)

Follow the universal ShipCraft product engineering rules in `AGENTS.md` and route non-trivial product requests through `skills/shipcraft-orchestrator/SKILL.md`.

## Gemini CLI / Antigravity Native Mapping
- **Skills:** Discovered progressively from `skills/*/SKILL.md` (via `.antigravity-plugin/plugin.json` and `gemini-extension.json`).
- **Web Research & Browser QA:** Use native search and browser subagent tools when available; degrade gracefully per `core/02-capability-detection.md` if offline.
- **Hard Gates:** Never write production application code before Hard Gate 2 approval; run the 7-Hat Internal Product Audit (`skills/product-audit/SKILL.md`) before declaring completion.
