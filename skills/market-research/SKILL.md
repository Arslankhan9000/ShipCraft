---
name: market-research
description: Evidence-backed market demand validation, category mapping, and opportunity sizing without fabricated statistics. Use during Phase 2 after initial discovery or alongside autonomous idea discovery. Do not use for code implementation or internal architecture design.
license: MIT
metadata:
  version: "1.0.0"
  phase: "2"
  category: "research"
---

# Market Research & Demand Validation

Validate whether real users actively seek, pay for, or struggle with a solution to the target problem using verifiable public evidence.

## When to Use / Not Use
- **Use:** Validating demand, pricing willingness, distribution channels, and market gaps for a proposed product or major pivot.
- **Do not use:** Low-level technical implementation or internal refactoring.

## Inputs
- Problem statement, target audience hypothesis, and product category from `product-discovery`.

## Execution Steps
1. **Verify Research Tools:** Use native web search/fetch first; fall back to MCP research connectors or user-supplied data (`../../core/02-capability-detection.md`). Never bypass paywalls, logins, or CAPTCHAs.
2. **Map the Landscape:**
   - **Direct competitors:** Products solving the same job for the same audience.
   - **Indirect competitors:** Adjacent tools or manual workarounds (spreadsheets, Notion, email, WhatsApp).
   - **Category leaders:** Query `node ../../scripts/search-kb.mjs <category>` (or read `../../references/industry-products/index.json`) to study 2–3 relevant leaders.
3. **Gather Demand Signals (Primary Evidence Only):**
   - Public community discussions (Reddit, Hacker News, forums, GitHub issues) showing recurring pain.
   - Public pricing pages and willingness-to-pay benchmarks.
   - App Store / Play Store / G2 / Capterra review volume and sentiment patterns.
   - Emerging platform/API/regulatory shifts creating a timing window.
4. **Synthesize Findings with Strict Epistemic Hygiene:**
   - Label every claim with source URL, observation date, and **Confidence (`High / Medium / Low`)**.
   - Explicitly list **What Remains Unvalidated** (e.g., conversion rate, retention, enterprise procurement friction) and suggest cheap real-world validation tests (landing page, waitlist, 5 user interviews).

## Outputs
- `docs/02-market-research.md` containing: Category Map, Demand Evidence Table, Willingness-to-Pay Signals, Distribution Channels, Key Risks, and Unvalidated Assumptions.

## References & Templates
- `../../references/industry-products/index.json`
- `../../templates/project-docs/02-market-research.md`

## Worked Example
- *Input:* "B2B invoice reconciliation for small agencies."
- *Output:* Evidence table citing 6 public forum threads on QuickBooks/Xero bank-feed mismatches, public pricing tiers of 3 direct tools ($29–$99/mo), confidence `Medium`, and explicit note that churn rate is unvalidated without founder interviews.

## Validation & Exit Criteria
- Every demand claim has a real source or is explicitly labeled an assumption; zero fabricated market statistics; category leaders identified.
