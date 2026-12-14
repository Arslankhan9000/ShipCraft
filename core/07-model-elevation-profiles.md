# Core 07: Universal AI Model Elevation & Adaptive Execution Profiles

ShipCraft elevates every AI coding agent — from frontier reasoning models to smaller, weaker, or context-constrained models — by supplying deterministic structure, explicit checkpoints, and externalized state.

## 1. Adaptive Execution Profiles

Select the profile that matches the active model and runtime harness (`references/agent-capabilities/capability-matrix.md`):

| Profile | Target Models / Environments | Task Granularity | Context & Tool Strategy | State Persistence |
|---|---|---|---|---|
| **`Standard`** | Frontier reasoning models with large context (128k+), reliable tool calling, and subagent support | Multi-file vertical slices; parallel read-only audits/research | Load 1–2 active skills + relevant references on demand | `docs/` + phase gates |
| **`Guided`** | Mid-tier models or agents with moderate context / occasional instruction drift | Explicit numbered checklists (3–5 steps per turn); verify after each step | Load 1 skill at a time; explicit input/output contracts per step | `docs/` + `.shipcraft-state.md` |
| **`Constrained`** | Smaller/weaker models (e.g., 7B–35B local/open-weights), small context windows (8k–32k), limited tools, or unreliable multi-step memory | **Single micro-task per turn**; zero parallelism; targeted file reads (<100 lines) | Load ONLY active skill + `.shipcraft-state.md` Running Anchor; never dump large docs | **Mandatory `.shipcraft-state.md` Running Anchor** updated at every checkpoint |

## 2. Constrained Profile Operating Rules (Quality Never Drops)
When operating in `Constrained` mode:
1. **Externalize Memory Immediately:** Create and maintain `.shipcraft-state.md` (`templates/modernization/project-state.md`) recording: Active Mode, Current Phase/Pass, Done `[x]`, Active `-> [ACTIVE]`, Next `[ ]`, Verified Commands, and Open Risks.
2. **One Micro-Step at a Time:** Complete and verify step $N$ (via test, lint, or explicit check) before reading files for step $N+1$.
3. **Deterministic Over Abstract:** Follow explicit checklists, concrete schemas, and CLI scripts (`scripts/doctor.mjs`, `scripts/search-kb.mjs`, `scripts/audit-skill.mjs`) rather than open-ended prose reasoning.
4. **Zero Quality Compromise:** Never skip security checks, input validation, error handling, or regression tests just because the model is constrained — instead, break them into smaller verified steps.

## 3. Deterministic Recovery Protocol
If the active agent hits a missing capability, context limit, or failing tool call:
1. Identify the exact missing capability or failure.
2. Switch to a smaller micro-step or fallback path (`core/02-capability-detection.md`).
3. Update `.shipcraft-state.md` so work resumes cleanly without losing progress.
4. Ask the user **only** if an external credential, physical device, or authorization is required.
5. Record anything unverified honestly — never pretend an unavailable step succeeded.
