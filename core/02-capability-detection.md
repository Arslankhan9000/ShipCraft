# Core 02: Capability Detection & Graceful Fallbacks

ShipCraft runs across diverse AI coding agents (Codex, Gemini CLI, Antigravity, Claude Code, DeepSeek, Kimi, GLM, Cursor, Copilot, Windsurf) with varying toolchains. **Never assume a tool, API key, browser, or subagent exists without checking.**

## Runtime Capability Probe

Before executing tool-dependent steps, silently assess which capabilities exist in the active session:

| Capability | Primary Path (Best) | Fallback Path (Degraded) | Mandatory Disclosure in Degraded Mode |
|---|---|---|---|
| **Live Web Research** | Native web search / browser / fetch tools | MCP research connectors (e.g., Agent-Reach) → User-supplied URLs/exports | Flag research as *"Offline / User-Supplied Only — Confidence: Low"*. Never invent market stats or reviews. |
| **Browser & Visual QA** | Built-in browser agent / Playwright / Chrome DevTools MCP | Static HTML/CSS/a11y lint + responsive breakpoint code audit | State *"Visual rendering not verified in live browser — manual UI check required."* |
| **Shell & Test Runner** | Native terminal execution (`npm test`, `pytest`, `go test`, `maestro`) | Static contract/logic/type review + generated test files ready to run | State *"Tests written but not executed in this environment."* Never claim tests pass. |
| **Local Helper Scripts** | `node scripts/search-kb.mjs`, `node scripts/doctor.mjs` | Direct file reads of `references/industry-products/index.json` | No loss of functionality; pure-Markdown mode is always supported. |
| **Parallel Subagents** | Spawn independent subagents for Security, QA, and 7-Hat Audit | Sequential role-switching passes in main context (explicitly resetting bias per hat) | Note *"Single-context sequential audit performed."* |
| **Persistent Hooks** | Native `hooks/hooks.json` (Claude Code, Antigravity, Codex, Cursor) | Entry instructions in `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` / `.mdc` | No manual action required; entry file enforces Phase 1 gate. |

## Tool Routing & Safety Rules
1. **Native first:** Prefer the host agent's built-in search, file, and terminal tools before invoking external CLIs or MCP servers.
2. **Read-only by default in research:** Never ask the user for account passwords, never automate logins on behalf of the user, and never bypass CAPTCHAs or access controls.
3. **Never fail silently:** When a capability is missing, report what could not be verified and continue with the highest-integrity fallback.
