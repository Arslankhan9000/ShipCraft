---
name: shipcraft-orchestrator
description: Master workflow router and phase-gate enforcer for ShipCraft. Use whenever starting a new product, researching a product opportunity, improving an existing application, or auditing a codebase end-to-end. Do not use for trivial one-line edits or simple Q&A.
license: MIT
metadata:
  version: "1.0.0"
  phase: "all"
  category: "orchestration"
---

# ShipCraft Orchestrator

Route the user's request to the right workflow, detect runtime capabilities, and enforce all mandatory quality gates so the agent operates like a complete product organization.

## When to Use / Not Use
- **Use:** New product ideas, "find me an idea to build", major feature builds, full-stack/mobile/web/backend projects, brownfield upgrades, or holistic product audits.
- **Do not use:** One-line bug fixes, formatting tweaks, or pure conceptual questions.

## Inputs
- User's initial prompt, existing repository (if any), and runtime tool availability.

## Execution Steps
1. **Load Constitution & Probe Capabilities:** Follow `../../core/00-operating-constitution.md` and `../../core/02-capability-detection.md`. Note available tools (web search, browser, shell, subagents) and record any degraded fallbacks.
2. **Classify Request & Select Workflow:**
   - User wants an idea discovered → `../../workflows/research-idea.md` (`product-discovery` + `market-research`).
   - New product (general / web / mobile / backend) → `../../workflows/new-product.md` (+ platform overlay `build-web-app.md`, `build-mobile-app.md`, or `build-backend.md`).
   - Existing project improvement → `../../workflows/improve-existing-product.md` (`existing-project-improvement`).
   - Standalone audit → `../../workflows/audit-existing-project.md` (`product-audit` + `security-audit`).
3. **Enforce Hard Gates (`../../core/01-lifecycle-and-gates.md`):**
   - **Hard Gate 1 (After Phase 2):** Never start planning/coding until the user selects a validated idea or confirms the problem definition.
   - **Hard Gate 2 (After Phase 6):** Never write production code until requirements, key flows, UX direction, tech stack, and acceptance criteria are explicitly approved by the user.
   - **Hard Gate 3 (Phase 11):** Never declare a product complete until `product-audit` (7-hat audit) runs and all Critical/High in-scope defects are resolved.
4. **Load Skills Progressively:** Activate only the skills required for the active phase; never dump all 20 skills into context simultaneously.
5. **Maintain Traceability:** Ensure decisions in `docs/` stay synchronized with code and tests.

## Outputs
- Active workflow plan, phase-gate checklist, and handoff to the active phase skill.

## Worked Example
- *User:* "Build me a habit tracker app."
- *Action:* Do **not** scaffold code. Route to `workflows/new-product.md` → invoke `product-discovery` to ask 3–4 focused questions (target user, pain with existing trackers, platform, monetization) and challenge differentiation before research.

## Validation & Exit Criteria
- Correct workflow selected, capabilities probed, no hard gate bypassed, and user explicitly approved progression at Gates 1 and 2.
