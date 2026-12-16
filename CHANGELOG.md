# Changelog

All notable changes to ShipCraft are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [2.5.0] - 2026-12-16

### Added
- **Visual, Animation-Video & Design-URL Reference Engineering (`skills/visual-reference-engineering/SKILL.md`, `references/design-principles/visual-and-motion-deconstruction.md`):**
  - 8-Point Image Deconstruction Spec (grid, spacing, surface stack, color proportions, typography ramp, radii, iconography, hidden states).
  - Frame-by-frame UI/UX animation video analysis + zero-dependency `scripts/extract-keyframes.mjs` (`ffmpeg`/`ffprobe` wrapper with graceful fallback, bundled into `.agents/scripts/` on install).
  - Priority URL routing for **Figma** (Figma MCP → REST/export), **Dribbble**, **Behance**, and **Pinterest** with strict Pattern-Not-Plagiarism copyright safety and honest login/CAPTCHA fallbacks.
  - 8-Checkpoint Side-by-Side Pixel-Fidelity verification loop.

## [2.4.0] - 2026-12-16

### Added
- **Deterministic Craft, Code, Anti-AI & Security Checker (`scripts/check-craft.mjs`):** Zero-dependency static scanner (bundled into `.agents/scripts/` on install) catching hardcoded secrets, SQLi, XSS, `transition: all`, `overflow-x: hidden`, dead AI stub handlers, banned AI copy clichés, bloated files (`>350` lines), and catch-all `utils` dumping grounds — plus optional live Playwright DOM/overflow check (`--url`).
- **Executable Benchmark Runner & Measured Report (`scripts/run-benchmarks.mjs`, `benchmarks/BENCHMARK_REPORT.md`):** Reproducible measurements for Tier-1 token footprint, Mode D skill audit detection, Mode B/C craft/security detection, and equivalent-workload $O(n^2)$ vs. $O(n)$ performance speedup.
- **10 Unbreakable Iron Laws, Human-First / Anti-AI UX (`references/design-principles/human-first-and-anti-ai.md`), and Human-Grade Code & Clean Directory Rules (`references/engineering-practices/human-grade-code-and-structure.md`).**

## [2.3.0] - 2026-12-16

### Added
- **Free Cross-Stack Mobile Craft & Modern Motion Manual (`references/mobile-craft/cross-stack-mobile-motion.md`):** Free Appllama-level flow research playbook (no paid MCP required), Responsive (velocity-seeded spring) vs. Narrative motion physics, and exact modern idioms for **Compose Multiplatform (KMP/CMP)**, **Android Native (Jetpack Compose + Material 3 Expressive)**, **iOS Native (SwiftUI + iOS 26 Liquid Glass fallback)**, and **Expo / React Native (Reanimated + Gesture Handler + FlashList v2)**.
- **Proven OSS & Official Examples First Catalog (`references/mobile-craft/proven-oss-libraries.md`):** Curated top GitHub reference apps and battle-tested OSS libraries across CMP, Android, iOS, Expo/RN, and Web, paired with **Iron Law #7** in `core/08-iron-laws-and-anti-rationalization.md` forbidding agents from hand-rolling custom controls/animations from scratch.

### Improved
- Upgraded `skills/mobile-engineering/SKILL.md`, `AGENTS.md`, and generated platform adapters to enforce Proven-OSS-First and Cross-Stack Mobile Motion across all agents.

## [2.2.0] - 2026-12-16

### Added
- **Iron Laws, Root-Cause Debugging & Anti-Rationalization (`core/08-iron-laws-and-anti-rationalization.md`):**
  - 6 Unbreakable Iron Laws (No Code Before Understanding, No Fixes Without Root Cause + 3-Fix Stop Rule, Surgical Diffs Only, Goal-Driven Verification Loops, No UI Sign-Off Without Render Inspection, No Completion Claims Without Fresh Command Output).
  - Explicit Anti-Rationalization Table blocking common LLM excuses to skip tests, screenshots, root-cause tracing, or scope boundaries.

### Improved
- Wired the Iron Laws directly into `AGENTS.md`, `skills/existing-project-improvement/SKILL.md`, `skills/testing-qa/SKILL.md`, and all generated platform adapters (Cursor, Copilot, Windsurf, DeepSeek/GLM).

## [2.1.0] - 2026-12-15

### Added
- **Diamond Craft Floor (`references/design-principles/craft-floor.md`):** Unbreakable mechanical UI/UX laws, explicit banned AI-slop list (nested cards, tracked-caps eyebrows, one-sided accent bars, emoji-as-icons, `transition: all`, gradient text), Native Mobile Fidelity Laws (native controls, continuous corners, push-vs-replace one-way doors, dynamic safe areas, keyboard glide), Refinement vs. Redesign law, and Surface-Mode Ambition Scaling (`Persuade/Experience` vs. `Operate/Read`).
- **Live Visual & Simulator Iteration Loop (`references/design-principles/visual-iteration-loop.md`):** Diagnose exact Top-3 Deficits → 6-line checkable visual spec → 5 Surgical Verbs (`Critique`, `Distill`, `Clarify`, `Harden`, `Polish`) → Live Browser & Mobile Device Matrix verification + 1-step-before/after flow walk.

### Improved
- Upgraded `ui-design`, `existing-project-improvement`, `web-engineering`, `mobile-engineering`, `workflows/redesign-product.md`, and generated Cursor/Copilot adapters to mandate concrete visual craft, surgical existing-product fixes, and live render verification.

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
