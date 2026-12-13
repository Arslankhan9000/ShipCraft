# Changelog

All notable changes to ShipCraft are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [1.0.0] - 2026-12-14

### Added
- **Core Doctrine (`core/`):** Operating Constitution, 11-Phase Lifecycle & Quality Gates, Capability Detection & Graceful Fallbacks, Anti-Slop Standards, and Continuous Improvement Protocol.
- **20 Modular Skills (`skills/`):** Full `agentskills.io`-compliant suite spanning Discovery, Market Research, Competitor Intelligence, Product Management, UX Research, UI Design, System Design, Web/Mobile/Backend/Database/API Engineering, Security Audit, Performance Engineering, Testing & QA, DevOps & CI/CD, 7-Hat Internal Product Audit, Existing Project Improvement, and Skill Maintenance.
- **~50-Product Knowledge Base (`references/industry-products/`):** 11 category guides covering 50 industry-leading products with `index.json` and `scripts/search-kb.mjs` local search, strictly separating publicly documented practices from inferred patterns.
- **Engineering Reference Library (`references/`):** System design patterns, modern SDLC practices, design principles (Apple HIG, Material 3 Expressive, WCAG 2.2 AA), technology selection matrices, and OWASP security checklists.
- **Adaptive Templates (`templates/`) & 7 End-to-End Workflows (`workflows/`):** Complete project documentation suite (`docs/00..20`), competitor screen-flow & negative-review sheets, threat models, test plans, and 7-hat audit reports.
- **Universal Multi-Agent Compatibility:** Thin native plugin manifests (`.antigravity-plugin`, `.claude-plugin`, `.codex-plugin`, `.cursor-plugin`, `.kimi-plugin`, `.agents/plugins/marketplace.json`, `gemini-extension.json`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `hooks/hooks.json`) plus deterministic adapter generator (`scripts/build-adapters.mjs`) for Cursor, GitHub Copilot, Windsurf, DeepSeek/GLM, and Generic agents.
- **Zero-Dependency CLI Tooling (`scripts/`) & Automated Validation Suite (`tests/`):** `build-adapters.mjs`, `install.mjs`, `doctor.mjs`, `search-kb.mjs`, and compatibility, workflow, and instruction-quality tests.
