# Changelog

All notable changes to ShipCraft are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [2.0.0] - 2026-12-14

### Added
- **Four First-Class Operating Modes:** Unified Mode A (Create New Products), Mode B (Improve & Modernize Existing Products), Mode C (Non-Destructive Product Audits), and Mode D (Audit & Improve AI Skills) inside `skills/shipcraft-orchestrator/SKILL.md` and `AGENTS.md`.
- **Universal Core Expansion (`core/05..07`):**
  - `core/05-quality-scoring-and-prioritization.md`: 13-dimension 0–100 Quality Framework with strict `Measured`/`Expert`/`Estimated`/`Unknown` evidence tagging and P0–P3 prioritization rules.
  - `core/06-multi-pass-engineering.md`: 8-Pass Engineering & Self-Correction Loop with anti-loop-bloat guardrails.
  - `core/07-model-elevation-profiles.md`: Adaptive Execution Profiles (`Standard`, `Guided`, `Constrained`) with `.shipcraft-state.md` Running Anchor so weaker/smaller models deliver high engineering quality without dropping security or testing standards.
- **4 New Specialized Skills (20 → 24 Skills):** `existing-product-audit`, `legacy-modernization`, `skill-audit`, and `skill-improvement`.
- **6 New Standalone Workflows (7 → 13 Workflows):** `redesign-product.md`, `optimize-performance.md`, `secure-product.md`, `modernize-legacy.md`, `audit-skill.md`, and `improve-skill.md`.
- **Mode D Deterministic CLI (`scripts/audit-skill.mjs`):** Statically audits any external `SKILL.md` or skill repo for frontmatter validity, line/token budget, negative triggers, exit criteria, vague fluff, duplicated hidden skill trees, and broken links.
- **Repeatable Benchmarks & Runnable Fixtures (`benchmarks/`):** 10-scenario Skill Evaluation Suite (`scenarios.json`), 13-dimension Product Quality Rubric (`rubric.json`), Model Compatibility Profiles (`profiles.json`), plus synthetic fixtures (`weak-skill` and `flawed-api-app`).
- **Agent Capability Matrix & Modernization Templates:** `references/agent-capabilities/capability-matrix.md`, `templates/modernization/*`, and `templates/skill-audit/skill-audit-report.md`.

## [1.0.0] - 2026-12-14

### Added
- **Core Doctrine (`core/`):** Operating Constitution, 11-Phase Lifecycle & Quality Gates, Capability Detection & Graceful Fallbacks, Anti-Slop Standards, and Continuous Improvement Protocol.
- **20 Modular Skills (`skills/`):** Full `agentskills.io`-compliant suite spanning Discovery, Market Research, Competitor Intelligence, Product Management, UX Research, UI Design, System Design, Web/Mobile/Backend/Database/API Engineering, Security Audit, Performance Engineering, Testing & QA, DevOps & CI/CD, 7-Hat Internal Product Audit, Existing Project Improvement, and Skill Maintenance.
- **~50-Product Knowledge Base (`references/industry-products/`):** 11 category guides covering 50 industry-leading products with `index.json` and `scripts/search-kb.mjs` local search, strictly separating publicly documented practices from inferred patterns.
- **Engineering Reference Library (`references/`):** System design patterns, modern SDLC practices, design principles (Apple HIG, Material 3 Expressive, WCAG 2.2 AA), technology selection matrices, and OWASP security checklists.
- **Adaptive Templates (`templates/`) & 7 End-to-End Workflows (`workflows/`):** Complete project documentation suite (`docs/00..20`), competitor screen-flow & negative-review sheets, threat models, test plans, and 7-hat audit reports.
- **Universal Multi-Agent Compatibility:** Thin native plugin manifests (`.antigravity-plugin`, `.claude-plugin`, `.codex-plugin`, `.cursor-plugin`, `.kimi-plugin`, `.agents/plugins/marketplace.json`, `gemini-extension.json`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `hooks/hooks.json`) plus deterministic adapter generator (`scripts/build-adapters.mjs`) for Cursor, GitHub Copilot, Windsurf, DeepSeek/GLM, and Generic agents.
- **Zero-Dependency CLI Tooling (`scripts/`) & Automated Validation Suite (`tests/`):** `build-adapters.mjs`, `install.mjs`, `doctor.mjs`, `search-kb.mjs`, and compatibility, workflow, and instruction-quality tests.
