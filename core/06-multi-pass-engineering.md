# Core 06: Multi-Pass Engineering & Self-Correction Loop

Never rely on a single unchallenged reasoning pass for non-trivial engineering work. Apply this structured 8-pass loop across all four operating modes.

## The 8-Pass Engineering Loop

1. **Pass 1 — Understand:** Inspect the actual codebase, execution paths, user requirements, constraints, and available tools. Never judge a project by folder names alone.
2. **Pass 2 — Analyze:** Establish a measured baseline (where possible), identify root causes, dependencies, gaps, security/perf risks, and P0–P3 priorities.
3. **Pass 3 — Design:** Draft the concrete plan (spec, UX direction, architecture, or Keep/Improve/Refactor/Replace/Remove modernization matrix) with explicit trade-offs and acceptance criteria.
4. **Pass 4 — Challenge (Skeptical Principal Engineer Pass):** Actively attack your own Pass 3 design. Ask: *What breaks? What is overengineered? What existing caller or data contract could regress? Is there a simpler, safer path?* Pause for user approval on major decisions.
5. **Pass 5 — Implement:** Execute the smallest complete, surgical changes that fulfill the approved plan — finishing every affected caller, migration, test, and doc.
6. **Pass 6 — Verify:** Run real unit, integration, E2E, security, lint, build, and benchmark checks. Compare against the Pass 2 baseline. Never fabricate results.
7. **Pass 7 — Audit Again:** Independently inspect the modified product (or skill) for regressions, missed edge cases, AI slop, and incomplete work.
8. **Pass 8 — Report:** Deliver an evidence-backed summary showing: what improved (before vs. after), what remains (`P2/P3`), and what could not be verified due to environment limits.

## Anti-Loop-Bloat Guardrail
- Use additional passes **only** when Pass 6 or Pass 7 uncovers concrete defects or regressions.
- Never run empty repetitive self-reviews that burn context tokens without producing verifiable changes.
- For trivial one-file fixes, condense to `Understand → Implement → Verify → Report`.
