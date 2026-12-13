# Workflow: Autonomous Idea Discovery & Validation

> **Entry Condition:** User asks to "research it yourself", "find a unique product idea", "find an underserved market", or "suggest something worth building".

## Execution Steps

1. **Clarify Minimal Constraints (Only If Unspecified):** Ask at most 2–3 quick questions if needed (e.g., preferred platform, B2B vs. consumer, solo vs. team build scope) — or proceed directly if the user asked for full autonomy.
2. **Probe Research Capabilities (`core/02-capability-detection.md`):** Use native web search/browser tools (and optional MCP connectors). If offline, disclose immediately and refuse to invent fake demand data.
3. **Mine Real Market Pain (`skills/product-discovery` Mode B + `skills/market-research`):**
   - Investigate App Store / Play Store 1–3 star reviews, Reddit/HN/niche communities, Product Hunt, GitHub issues, and competitor pricing complaints.
   - Generate 8–12 raw candidates and filter out crowded clones or unverified "cool tech" with no real pain.
4. **Score Candidates Objectively (11 Dimensions, 1–5 Scale):**
   - Problem severity, frequency, market demand, competitor weaknesses, differentiation, feasibility, technical complexity, monetization, retention, distribution, competitive defensibility.
5. **Present Top 5 Opportunities:**
   - For each: Problem, Target Audience, Existing Alternatives, Evidence of Demand (with URLs), Underserved Opportunity, Proposed Solution, Differentiating Features, Business Potential, Technical Feasibility, Main Risks, Confidence Level (`High/Medium/Low`), and Unvalidated Assumptions.
6. **Hard Gate 1:** Stop and let the user choose an opportunity (or refine criteria). Once chosen, transition into `workflows/new-product.md` at Phase 2 (`competitor-intelligence`).
