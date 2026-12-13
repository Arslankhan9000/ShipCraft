---
name: product-discovery
description: Conversational problem discovery, assumption challenging, autonomous opportunity research, and 5-idea scoring engine. Use at the start of any new product idea or when the user asks to find an underserved market or unique product opportunity. Do not use once requirements are already approved and implementation is underway.
license: MIT
metadata:
  version: "1.0.0"
  phase: "1-2"
  category: "discovery"
---

# Product Discovery & Idea Validation Engine

Ensure we solve a real, painful, validated user problem before designing or writing a single line of code.

## When to Use / Not Use
- **Use:** User pitches a product idea, OR user says "research it yourself", "find a unique product idea", "identify underserved markets", or "suggest something worth building".
- **Do not use:** Bug fixes, refactors, or post-approval implementation tasks.

## Inputs
- User's rough idea, constraints, or request for autonomous opportunity discovery.

## Execution Steps

### Mode A: User Provides an Idea (Conversational Discovery)
1. **Ask 3–5 High-Leverage Questions Conversationally** (never an overwhelming 20-item form). Cover only what materially changes the product:
   - What exact problem are we solving, and who experiences it?
   - How do they solve it today, and why do current solutions fail them?
   - Target platform(s), constraints (budget, timeline, solo vs. team), and business model?
   - What makes this meaningfully different from established alternatives?
2. **Challenge Weak Assumptions Constructively:** If the idea is crowded, low-frequency, or undifferentiated, state why with concrete reasoning and propose sharper positioning angles.
3. **Confirm Problem Statement** before moving to `market-research` and `competitor-intelligence`.

### Mode B: Autonomous Research Mode (User Asks You to Find an Idea)
1. **Check Research Capabilities** (`../../core/02-capability-detection.md`). Prefer native web search/browser tools; if offline, state the limitation clearly.
2. **Investigate Real Signal Across Sources:** Product directories, App Store / Play Store reviews (especially 1–3 star complaints), Reddit & niche forums, Product Hunt, GitHub issues/projects, competitor sites, and search/industry trends.
3. **Never Claim Uniqueness Prematurely:** A quick search returning no exact match does not prove uniqueness or demand.
4. **Score Candidates Objectively (1–5 scale with evidence)** across 11 dimensions:
   - Problem severity, problem frequency, market demand, competitor weaknesses, differentiation, feasibility, technical complexity, monetization potential, retention potential, distribution opportunities, competitive defensibility.
5. **Present Top 5 Opportunities.** For each, provide:
   1. Problem, 2. Target audience, 3. Existing alternatives, 4. Evidence of demand (with links), 5. Underserved opportunity, 6. Proposed solution, 7. Differentiating features, 8. Business potential, 9. Technical feasibility, 10. Main risks, plus **Confidence Level (`High/Medium/Low`)** and **Assumptions**.
6. **Hard Gate 1:** Let the user choose an idea (or refine) before proceeding to Phase 3.

## Quality & Evidence Rules
- Separate **Verified Facts** from **Assumptions**. Never invent TAM/SAM statistics or fake user quotes.

## Outputs
- Confirmed Problem Statement (Mode A) or Scored Top-5 Opportunity Brief (Mode B) → feeds `docs/00-product-vision.md` and `docs/01-problem-definition.md`.

## References & Templates
- `../../core/00-operating-constitution.md`
- `../../templates/project-docs/00-product-vision.md`

## Validation & Exit Criteria
- Problem, audience, workaround, differentiation, and risks are explicit; evidence links and confidence levels are cited; user has selected a direction.
