---
name: competitor-intelligence
description: Deep competitor analysis, publicly observable screen-by-screen UX reverse-engineering, and negative review intelligence mining. Use in Phase 2 after an idea is chosen to understand why users adopt or abandon existing products. Do not use to copy competitor code, assets, or proprietary copy.
license: MIT
metadata:
  version: "1.0.0"
  phase: "2"
  category: "research"
---

# Competitor Intelligence & Observable UX Reverse-Engineering

Understand why users choose top competitors, why users abandon them, and where we can build something meaningfully better — without copying them.

## When to Use / Not Use
- **Use:** Immediately after the user selects a product idea, or before redesigning a competitive product.
- **Do not use:** Copying proprietary code/assets, or claiming undocumented internal implementation details as fact.

## Inputs
- Selected product idea, category, and competitor list from `market-research`.

## Execution Steps
1. **Select 3–5 Benchmark Products:** 2–3 direct category leaders + 1–2 indirect/workaround leaders.
2. **Audit Publicly Observable Product Surface** (via official docs, demos, public web/store screenshots, reviews, pricing pages):
   - Onboarding, authentication, account recovery, navigation, core screens, secondary screens, settings, billing/monetization, notifications, engagement/retention, error/empty/loading/offline states, accessibility, performance, integrations, and support.
3. **Document Screen-by-Screen Workflows** (`../../templates/competitor-analysis/screen-workflow-matrix.md`):
   - For each key screen: Screen Name, Purpose, User Actions, Navigation, Observable Business Logic, Inputs/Outputs, Dependencies, Edge Cases, Success/Failure States, Feature Relationships.
   - **Strict Labeling:** Clearly tag **Observed Behavior** vs. **Inferred Architecture**. Never claim knowledge of private internals.
4. **Mine Negative Review Intelligence (High-Value Step):**
   - Analyze 1–3 star public reviews and forum complaints across competitors.
   - Extract: recurring bugs, missing features, confusing workflows, pricing/paywall anger, performance/reliability failures, support gaps, and unmet expectations.
   - Cluster complaints into themes, estimate relative frequency/severity from available evidence, and convert each theme into an **Actionable Differentiation Opportunity**.
5. **Synthesize Strategic Wedge:** Define what we must match (table stakes), what we will deliberately omit (bloat), and where we will outperform (wedge).

## Outputs
- `docs/03-competitor-analysis.md` (feature matrix, screen-by-screen workflows, negative review themes, differentiation wedge).

## References & Templates
- `../../templates/competitor-analysis/screen-workflow-matrix.md`
- `../../templates/competitor-analysis/negative-review-intelligence.md`

## Validation & Exit Criteria
- Direct + indirect competitors analyzed; observed vs. inferred behavior clearly separated; negative review themes mapped to concrete product opportunities.
