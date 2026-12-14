# Agent & Model Capability Matrix (December 2026)

> **Purpose:** Guide runtime capability detection (`core/02-capability-detection.md`) and execution profile selection (`core/07-model-elevation-profiles.md`). Never assume a capability is enabled in the user's current session — verify at runtime.

| Platform / Agent | Skill Loading | Instruction Files | Terminal / Files | Browser / Web | Subagents / Parallel | Recommended Default Profile |
|---|---|---|---|---|---|---|
| **Anthropic Claude Code** | `.claude-plugin/plugin.json`, `.claude/skills/`, `.agents/skills/` | `CLAUDE.md`, `AGENTS.md` | Native full | Web fetch/search + MCP / Playwright | Native subagents & hooks | `Standard` |
| **OpenAI Codex** | `.codex-plugin/plugin.json`, `.agents/skills/` | `AGENTS.md` | Native sandboxed | Configurable / MCP | Native subagents | `Standard` |
| **Google Gemini CLI / Antigravity** | `.antigravity-plugin/plugin.json`, `gemini-extension.json`, `.agents/skills/` | `GEMINI.md`, `AGENTS.md` | Native full | Native search + browser subagent | Native subagents & workflows | `Standard` |
| **Cursor** | `.cursor-plugin/plugin.json`, `.agents/skills/` | `.cursor/rules/*.mdc`, `AGENTS.md` | IDE terminal + files | Optional browser/web | Multi-agent Composer | `Standard` / `Guided` |
| **GitHub Copilot** | `.github/skills/`, `.agents/skills/` | `.github/copilot-instructions.md`, `*.instructions.md`, `AGENTS.md` | IDE / Coding Agent | Web/MCP (varies by host) | Coding Agent / workspace | `Standard` / `Guided` |
| **Windsurf** | `.windsurf/skills/`, `.agents/skills/` | `.windsurf/rules/*.md`, `AGENTS.md` | IDE terminal + files | Optional browser/web | Cascade flows | `Guided` |
| **Kimi (Kimi Code CLI)** | `.kimi-plugin/plugin.json`, `.agents/skills/` | `AGENTS.md` | CLI terminal + files | Built-in / MCP | Varies by CLI version | `Standard` / `Guided` |
| **DeepSeek & GLM Harnesses** | `.agents/skills/`, `.deepcode/skills/` | `AGENTS.md`, `adapters/deepseek-glm/SYSTEM_PROMPT.md` | Harness-dependent | Harness-dependent | Often single-agent | `Guided` / `Constrained` |
| **Local / Small Models (7B–35B)** | Manual or harness-injected `SKILL.md` | Compact `SYSTEM_PROMPT.md` + `.shipcraft-state.md` | Limited / strict JSON | Rarely native | None (avoid parallelism) | **`Constrained`** |

## Model-Specific Safeguards
- **If JSON tool-calling is flaky or context is <= 32k tokens:** Immediately drop to `Constrained` profile, keep file reads under 100 lines, and update `.shipcraft-state.md` after every micro-step.
- **If web/browser tools are absent:** Never invent market stats, competitor screenshots, or Lighthouse scores — tag unmeasured dimensions as `Unknown` and ask the user for exports if needed.
