# ShipCraft — Universal AI Product Engineering Skill System

> **From Idea Discovery to Production-Grade Software.**  
> Turn any modern AI coding agent into a disciplined, evidence-driven product engineering organization.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/Standard-agentskills.io-black.svg)](skills/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen.svg)](package.json)

Most AI coding agents act like junior developers who immediately start generating code after a one-line prompt — producing generic UI, weak architecture, security holes, and products nobody needs.

**ShipCraft changes that behavior completely.** It guides your AI agent through a complete, adaptive 11-phase lifecycle with mandatory quality gates:

```text
Problem → Discovery → Research → Validation → Competitor Intelligence → Product Strategy
→ Requirements → UX/UI → Architecture → Implementation → Testing → Security → Performance
→ Release Engineering → 7-Hat Final Product Audit
```

---

## Quick Install (Works Everywhere)

### Option 1: Universal `skills` CLI (`agentskills.io`)
Works across Claude Code, OpenAI Codex, Gemini CLI, Antigravity, Cursor, GitHub Copilot, Windsurf, Kimi, and OpenCode:
```bash
npx skills add <your-github-username>/ShipCraft
```

### Option 2: Clone & Run Zero-Dependency Installer (Global or Per-Project)
```bash
git clone https://github.com/<your-github-username>/ShipCraft.git
cd ShipCraft

# Install globally into ~/.agents/ (available across all projects)
./install.sh --global

# OR install into a specific project for all supported agents
./install.sh --target all --dest /path/to/your-project

# Preview without writing files first
./install.sh --target cursor --dest /path/to/your-project --dry-run
```

### Option 3: Native Platform Plugins
| Platform | Native Install / Discovery |
|---|---|
| **Claude Code** | `/plugin marketplace add <your-github-username>/ShipCraft` → `/plugin install shipcraft` |
| **Google Gemini CLI / Antigravity** | `gemini extensions install https://github.com/<your-github-username>/ShipCraft` or `.antigravity-plugin/plugin.json` |
| **OpenAI Codex** | Native `.codex-plugin/plugin.json` + `AGENTS.md` + `.agents/skills/` |
| **Cursor** | Native `.cursor-plugin/plugin.json` or `./install.sh --target cursor --dest <project>` |
| **GitHub Copilot** | `./install.sh --target copilot --dest <project>` (`.github/copilot-instructions.md` + scoped rules) |
| **Windsurf** | `./install.sh --target windsurf --dest <project>` (`.windsurf/rules/`) |
| **Kimi Code CLI** | Native `.kimi-plugin/plugin.json` |
| **DeepSeek / GLM / Other CLIs** | `./install.sh --target deepseek --dest <project>` (`AGENTS.md` + `.deepcode/SYSTEM_PROMPT.md`) |

---

## Try It Right Away (Example Prompts)

Once installed, prompt your AI agent naturally:

- **Autonomous Idea Discovery:** *"Use ShipCraft to research underserved markets and propose 5 validated product opportunities."*
- **New Product (Full Lifecycle):** *"I want to build a B2B invoice reconciliation tool. Use ShipCraft — start with discovery, competitor intelligence, and UX/architecture before writing any code."*
- **Existing Codebase Upgrade:** *"Use ShipCraft to audit and incrementally improve this codebase's UX, architecture, and test coverage."*
- **Pre-Launch 7-Hat Audit:** *"Run ShipCraft's 7-hat Internal Product Audit and security audit on this repository."*

---

## What's Inside

- **`core/`** — Operating Constitution (epistemic rigor, anti-sycophancy), 11-Phase Lifecycle & Hard Gates 1–3, Capability Detection & Graceful Fallbacks, Anti-Slop Standards, and Continuous Improvement Protocol.
- **`skills/`** — **20 modular `agentskills.io` skills** (`<= 150 lines` each for lean progressive disclosure): Orchestrator, Product Discovery, Market Research, Competitor Intelligence, Product Management, UX Research, UI Design, System Design, Web/Mobile/Backend/Database/API Engineering, Security Audit, Performance Engineering, Testing & QA, DevOps/CI-CD, 7-Hat Product Audit, Existing Project Improvement, and Skill Maintenance.
- **`references/`** — Searchable **50-product industry knowledge base** across 11 categories (`npm run search-kb -- <keyword>`), system design patterns, modern SDLC practices, Apple HIG / Material 3 / WCAG 2.2 AA guides, stack trade-off matrices, and OWASP checklists.
- **`templates/` & `workflows/`** — Adaptive `docs/00..20` templates, competitor screen-flow & negative-review sheets, threat models, QA reports, 7-hat audit reports, and 7 end-to-end workflows.
- **`adapters/` & `scripts/`** — Single canonical source of truth with deterministic generated adapters (`npm run build:adapters`), health diagnostics (`npm run doctor`), and automated tests (`npm test`).

---

## Verify Locally

```bash
npm run doctor                 # Check manifests, 20 skills, 50 KB products, and links
npm test                       # Run full compatibility, workflow & quality test suite
npm run search-kb -- --list    # Browse all 11 industry categories (50 products)
npm run search-kb -- fintech   # Search by category, keyword, or company
```

---

## Contributing, Security & License

- **License:** [MIT License](LICENSE)
- **Credits & Standards:** [CREDITS.md](CREDITS.md)
- **Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md)
- **Security Policy:** [SECURITY.md](SECURITY.md)
