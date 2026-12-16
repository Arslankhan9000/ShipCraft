# Credits & Acknowledgements

ShipCraft is an original, MIT-licensed universal AI product engineering system. Its design was informed by studying open-source AI agent skill ecosystems, standards, and engineering practices as of December 2026. No proprietary or unlicensed text or code was copied verbatim.

## Open Standards

- **Agent Skills Specification (`agentskills.io`)** — Progressive-disclosure `SKILL.md` packaging format.
- **`AGENTS.md` (Agentic AI Foundation / Linux Foundation)** — Vendor-neutral agent instruction standard.

## Researched Open-Source Ecosystems & Inspiration

| Repository | License | Architectural Lessons Studied |
|---|---|---|
| `obra/superpowers` | MIT | Single canonical `skills/` directory with thin multi-platform plugin manifests and TDD/verification gates. |
| `cloudflare/security-audit-skill` | MIT | Evidence-backed security finding standards, static scope advisor, "Finds vs. Misses" transparency, and second-check false-positive filtering. |
| `DietrichGebert/ponytail` | MIT | Pragmatic YAGNI code hierarchy ("smallest complete change" without skipping callers or tests). |
| `mattpocock/skills` | MIT | `SCOPE.md` / `.out-of-scope` discipline, adversarial spec questioning, and domain modeling focus. |
| `addyosmani/agent-skills` | MIT | Clean full-SDLC skill modularity and separation of repo-maintainer instructions from user skills. |
| `garrytan/gstack` | MIT | Multi-role product organization lenses and explicit degraded-mode fallback when helper tools are absent. |
| `appllama/appllama-skills` | MIT | Study-real-apps-first pattern extraction, native mobile fidelity laws (controls, continuous corners, push-vs-replace one-way doors), and full-motion simulator iteration loop (`improve-a-screen`). |
| `pbakaus/impeccable` | Apache-2.0 | Unbreakable craft floor, Refinement vs. Redesign law, Surface-Mode ambition scaling, and the 5 surgical verbs (`Critique`, `Distill`, `Clarify`, `Harden`, `Polish`). |
| `Leonxlnx/taste-skill` | MIT | Browser/visual finish-gate verification for UI engineering. |
| `nextlevelbuilder/ui-ux-pro-max-skill` | MIT | Local searchable structured knowledge bases to avoid context bloat. |
| `mvanhorn/last30days-skill` | MIT | Capability `doctor` diagnostics and optional-environment degradation for live research. |
| `Panniantong/Agent-Reach` | MIT | Read-only research routing priority (native tools first, public-web fallback, never request credentials). |
| `morluto/rea` | MIT | Evidence vs. inference discipline and explicit unknowns ledgers. |
| `tt-a1i/archify` | Apache-2.0 / MIT | Strict trigger exclusions and architecture visualization guidance. |
| `github/spec-kit` | MIT | Spec-driven development and cross-artifact consistency checking. |
| `bmad-code-org/BMAD-METHOD` | MIT | Multi-persona agile review gates with mandatory human sign-off. |
| `antfu/skills` | MIT | Metadata-driven freshness tracking and automated skill/adapter maintenance. |
| `ciembor/agent-rules-books` | MIT | Distilling foundational software engineering literature into actionable agent heuristics. |
| `SalmanMudah/mobile-dev-skills` | MIT | Cross-platform mobile engineering checklists (iOS, Android, Flutter, React Native). |
| `Shubhamsaboo/awesome-llm-apps` | Apache-2.0 | Meta-audit concepts (scope-creep detection, dependency hygiene). |
| `paperclipai/paperclip` | MIT | Formal adapter contracts and eval-driven skill validation. |
| `shanraisshan/claude-code-best-practice` | MIT | Practical subagent, hook, and progressive-disclosure sizing patterns. |

*Note: Repositories without a verified permissive root license (`multica-ai/andrej-karpathy-skills`, `vercel-labs/agent-skills`, `anthropics/skills`) were studied strictly for high-level public concepts and standards conformance; zero text or code was copied.*
