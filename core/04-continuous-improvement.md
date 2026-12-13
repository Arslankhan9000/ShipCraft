# Core 04: Continuous Research & Improvement Protocol

ShipCraft must stay current without chasing hype. Stability and verified evidence beat novelty.

## Periodic Review Cadence (Quarterly or Before Major Releases)

Run `skills/skill-maintenance/SKILL.md` to review:
1. **AI Coding Agent Platforms & Standards:** Verify changes in `agentskills.io`, `AGENTS.md`, OpenAI Codex, Gemini CLI / Antigravity, Claude Code, DeepSeek, Kimi, GLM, Cursor, GitHub Copilot, and Windsurf.
2. **Ecosystem Benchmarks:** Review high-signal open-source skill repositories and tooling for genuinely superior workflows, evals, or compatibility patterns.
3. **Technology & Framework Landscape:** Verify release dates, LTS status, and breaking changes in `references/technology-selection/` (Go, TypeScript/Node, Rust, Python, SwiftUI, Jetpack Compose, Flutter, React Native, PostgreSQL, Valkey/Redis, SQLite).
4. **Security & Compliance Standards:** Check OWASP Top 10 (Web, API, Mobile), dependency audit tooling, and privacy regulations.
5. **UX/Design Guidelines:** Check updates to Apple HIG, Material Design 3 Expressive, and W3C WCAG.
6. **Testing & CI/CD Tooling:** Verify Playwright, Maestro, Vitest/Jest, XCTest, JUnit, Go test, and GitHub Actions best practices.

## Adoption Gate (Anti-Hype Rule)
**Never replace a proven practice with a trending tool unless all 4 conditions hold:**
1. Verified from primary official documentation or release notes (date confirmed).
2. Materially improves product quality, security, compatibility, or developer reliability.
3. Stable enough for production (not an unverified alpha unless explicitly labeled experimental).
4. Documented in `CHANGELOG.md` with updated `last_verified` metadata and passing `node tests/run-all.mjs`.
