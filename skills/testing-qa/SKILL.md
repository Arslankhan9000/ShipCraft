---
name: testing-qa
description: Stack-matched testing strategy and QA execution across unit, integration, API, E2E, UI, accessibility, security, and edge-case tests. Use in Phase 5 (strategy) and Phase 8 (implementation & execution). Never fabricate passing test results.
license: MIT
metadata:
  version: "1.0.0"
  phase: "5,8"
  category: "quality"
---

# Testing & Quality Assurance

Verify real user journeys, business rules, failure paths, and regressions using the right testing tools for the chosen stack.

## When to Use / Not Use
- **Use:** Designing `docs/16-testing-strategy.md`, writing tests alongside implementation, or executing Phase 8 QA verification.
- **Do not use:** Blindly installing every test framework or writing superficial mock-heavy tests that never catch real bugs.

## Inputs
- `docs/06-product-requirements.md`, `docs/08-user-flows.md`, `docs/13-api-specification.md`, implemented codebase.

## Execution Steps
1. **Select Stack-Matched Tooling (`docs/16-testing-strategy.md`):**
   - **Web JS/TS:** Vitest or Jest (unit/integration) + Playwright (E2E/visual/a11y).
   - **Mobile:** Maestro (cross-platform E2E), XCTest (iOS), JUnit/Compose UI Test (Android), Flutter widget/integration test.
   - **Backend:** Go `testing` + `httptest`/testcontainers, Python `pytest`, Rust `cargo test`, Node `vitest`/`node:test`.
   - **Security/API:** Authz boundary tests (IDOR/unauthenticated/wrong-role), input fuzz/malformed payload checks.
2. **Cover All Essential Layers:**
   - **Unit:** Pure domain logic, edge cases, boundary values, state transitions.
   - **Integration & API:** Real DB/migration tests, API contract validation, authn/authz failures, rate-limit and error envelopes.
   - **End-to-End & UI:** Complete user journeys from onboarding/auth through core workflows — testing both **happy paths** and **unhappy paths** (invalid inputs, empty states, network failure, denied permissions).
   - **Accessibility & Regression:** Keyboard/ARIA checks on key views; regression test for every bug fixed.
3. **Execute & Report Honestly (`../../templates/testing/qa-report.md` & `../../core/08-iron-laws-and-anti-rationalization.md`):**
   - **Iron Law:** NO completion claims without fresh verification output run *after* the final edit. For bug fixes, write a failing test that reproduces the bug *first*, then verify it passes after the fix.
   - Run the actual test commands and record exact pass/fail counts, coverage (where meaningful), unresolved bugs, critical defects, and known limitations.
   - **Hard Prohibition:** Never fabricate passing test results. If the environment cannot run a suite (e.g., no mobile emulator), state it explicitly.

## Outputs
- `docs/16-testing-strategy.md`, automated test suites linked to `REQ-xxx`, and honest QA Verification Report.

## Validation & Exit Criteria
- Core user journeys and failure paths covered; tests executed with verified output (or explicit limitation disclosed); zero unacknowledged failing tests.
