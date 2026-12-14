# ShipCraft v2.0 — Universal AI Product Engineering, Modernization & Intelligence System

> **Not a tool for generating more software — a system for making software significantly better.**  
> Elevates every AI coding agent (from frontier models to small/constrained local models) into a disciplined product engineering organization.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/Standard-agentskills.io-black.svg)](skills/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen.svg)](package.json)

---

## Four First-Class Operating Modes

| Mode | Purpose | Entry Workflows |
|---|---|---|
| **Mode A — Create** | Build new production-grade products from idea discovery to launch | `workflows/research-idea.md`, `workflows/new-product.md` (+ web/mobile/backend overlays) |
| **Mode B — Improve & Modernize** | Upgrade existing apps, redesign UI/UX, optimize performance, harden security, modernize legacy codebases without reckless rewrites | `workflows/improve-existing-product.md`, `redesign-product.md`, `optimize-performance.md`, `secure-product.md`, `modernize-legacy.md` |
| **Mode C — Audit Product** | Non-destructive 15-point repo intelligence, 13-dimension 0–100 baseline scorecard (`Measured`/`Expert`/`Estimated`/`Unknown`), and P0–P3 plan | `workflows/audit-existing-project.md` |
| **Mode D — Audit & Improve AI Skills** | Evaluate, benchmark, and refactor external `SKILL.md`, `AGENTS.md`, `CLAUDE.md`, or `.cursorrules` toolkits | `workflows/audit-skill.md`, `workflows/improve-skill.md`, `npm run audit-skill` |

---

## Universal Model Elevation Layer

ShipCraft adapts execution to the model's real capabilities (`core/07-model-elevation-profiles.md`) **without ever lowering security, testing, or verification standards**:
- **`Standard`:** Frontier reasoning models (128k+ context, full tools, parallel read-only audits).
- **`Guided`:** Mid-tier models (explicit 3–5 step checklists, state checkpoints).
- **`Constrained`:** Small/weak/local models (7B–35B, 8k–32k context) — single micro-step per turn, zero parallelism, bounded reads, and a persistent `.shipcraft-state.md` Running Anchor.

---

## Quick Install (Works Everywhere)

```bash
# Option 1: Universal skills CLI (agentskills.io)
npx skills add <your-github-username>/ShipCraft

# Option 2: Clone & run zero-dependency installer (global or per-project)
git clone https://github.com/<your-github-username>/ShipCraft.git
cd ShipCraft
./install.sh --global                                    # Global (~/.agents/)
./install.sh --target all --dest /path/to/your-project   # Per-project (all agents)
```

Native manifests included for **Claude Code** (`.claude-plugin/`), **OpenAI Codex** (`.codex-plugin/`), **Google Gemini CLI / Antigravity** (`.antigravity-plugin/`, `gemini-extension.json`), **Cursor** (`.cursor-plugin/`, `.mdc`), **GitHub Copilot** (`.github/copilot-instructions.md`), **Windsurf** (`.windsurf/rules/`), **Kimi** (`.kimi-plugin/`), **DeepSeek / GLM**, and any `AGENTS.md` / `agentskills.io` harness.

---

## What's Inside (v2.0)

- **`core/` (8 files):** Operating Constitution, 11-Phase Lifecycle & Gates, Capability Detection, Anti-Slop Standards, Continuous Improvement, **13-Dimension Quality Rubric & P0–P3 Prioritization**, **8-Pass Engineering Loop**, and **Model Elevation Profiles**.
- **`skills/` (24 modular `agentskills.io` skills, all `<= 150` lines):** Full lifecycle + `existing-product-audit`, `legacy-modernization`, `skill-audit`, and `skill-improvement`.
- **`references/` (19 files):** Searchable **50-product industry knowledge base** (11 categories), **Agent Capability Matrix**, system design patterns, modern SDLC, HIG/M3/WCAG design principles, stack matrices, and OWASP checklists.
- **`templates/` (17 files) & `workflows/` (13 standalone workflows):** Adaptive `docs/00..20`, Baseline Quality Report, Modernization Roadmap (`Keep/Improve/Refactor/Replace/Remove`), `.shipcraft-state.md` anchor, Skill Audit Report, and 7-Hat Product Audit.
- **`benchmarks/` & `scripts/`:** 10-scenario Skill Benchmark Suite, 13-dim Rubric JSON, runnable fixtures (`weak-skill`, `flawed-api-app`), plus `audit-skill.mjs`, `doctor.mjs`, `search-kb.mjs`, `build-adapters.mjs`, and `install.mjs`.

---

## Verify & Use CLI Tools Locally

```bash
npm run doctor                           # Health check (24 skills, 9 manifests, 50 KB products, benchmarks)
npm test                                 # Full compatibility, workflow, quality & benchmark test suite
npm run audit-skill -- .                 # Audit ShipCraft itself (or pass any external skill repo path)
npm run search-kb -- --list              # Browse all 50 industry product benchmarks
```

---

## License & Governance

- **License:** [MIT License](LICENSE) | **Credits:** [CREDITS.md](CREDITS.md) | **Contributing:** [CONTRIBUTING.md](CONTRIBUTING.md) | **Security:** [SECURITY.md](SECURITY.md)
