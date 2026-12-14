# Core 05: 13-Dimension Quality Framework & P0–P3 Prioritization

Every product audit, baseline report, and modernization plan uses this objective framework. **The goal is never a higher score on paper — it is a measurably better product.**

## 1. 13-Dimension Quality Assessment (0–100 Scale)

Define evidence before scoring. Every single dimension MUST carry an explicit **Evidence Type** tag:
- **`Measured`** — backed by real tool/command output (Lighthouse, test suite, profiler, `EXPLAIN ANALYZE`, scanner, benchmark).
- **`Expert`** — verified by reading actual source code, execution paths, configs, or rendered screens.
- **`Estimated`** — inferred from partial artifacts or indirect signals.
- **`Unknown`** — not inspectable in the current environment (leave score as `N/A — Unknown`; **never invent a number**).

**Never average `Measured`, `Expert`, `Estimated`, and `Unknown` into one misleading composite score.**

| # | Dimension | What 0–39 (Weak) Looks Like | What 40–69 (Functional) Looks Like | What 70–89 (Strong) Looks Like | What 90–100 (Exceptional) Looks Like |
|---|---|---|---|---|---|
| 1 | **Product Value** | Unclear problem, zero differentiation | Solves real need, weak wedge | Clear PMF signal, sharp wedge | Compelling, validated, defensible value |
| 2 | **Functional Completeness** | Prototype; broken/missing core flows | Core happy path works; edge cases missing | Complete journeys + empty/error states | Coherent end-to-end lifecycle & recovery |
| 3 | **UX Quality** | Confusing nav, high friction, dead ends | Usable with effort; onboarding clunky | Intuitive flows, fast time-to-value | Effortless, forgiving, low cognitive load |
| 4 | **UI Quality** | Generic AI slop, inconsistent spacing | Clean but uneven visual hierarchy | Deliberate tokens, platform-native craft | Cohesive, polished, visually verified |
| 5 | **Performance** | Blocking ops, N+1, >5s loads | Acceptable on small data, degrades at scale | Budgets met, key hot paths optimized | Profiled, budgeted, fast p95/p99 & 60fps |
| 6 | **Architecture** | Tangled coupling, god files, leaky layers | Basic separation, growing tech debt | Clean boundaries, right-sized, ADRs | Resilient, evolvable, zero bloat |
| 7 | **Code Quality** | Duplicated logic, untyped, swallowed errors | Readable mostly, inconsistent patterns | Strongly typed, modular, YAGNI | Surgical, self-documenting, low complexity |
| 8 | **Security** | Critical vulns (SQLi/IDOR/hardcoded secrets) | Basic auth, missing defense-in-depth | Threat-modeled, OWASP controls verified | Least-privilege, audited, zero Critical/High |
| 9 | **Reliability** | Crashes on bad input/offline, silent fails | Handles common errors, weak retries | Explicit timeouts, retries, recovery UX | Fault-tolerant, idempotent, observable |
| 10 | **Accessibility** | No keyboard/labels, broken contrast | Partial semantic HTML/labels | WCAG 2.2 AA verified on core flows | Full keyboard, screen reader, reduced-motion |
| 11 | **Testing** | 0 tests or trivial broken mocks | Basic unit tests, no E2E/regression | Unit + integration + core journey E2E | Comprehensive regression, edge & authz tests |
| 12 | **Maintainability** | Undocumented, brittle deps, no conventions | Docs partially stale, manual setup | Clear docs, clean deps, easy onboarding | Synchronized docs, low churn, fast iteration |
| 13 | **Operational Readiness** | Manual deploys, no CI, exposed secrets | Basic CI build, no rollback plan | PR gates, scans, staging/prod separation | Automated CI/CD, safe rollback, observability |

## 2. P0–P3 Prioritization Rules (Fix What Matters First)

Score every finding across: **User Impact, Business Impact, Security Risk, Performance Impact, Frequency, Severity, Effort, Dependencies, Regression Risk, and Confidence**.

- **P0 — Critical (Fix Immediately):** Security vulnerabilities, data loss/corruption, broken core workflows, production outages, exposed secrets.
- **P1 — High (Fix Next):** Major usability blockers, severe performance bottlenecks, missing essential workflows, failing/missing critical tests.
- **P2 — Medium (Planned Sprint):** Technical debt, secondary UX friction, maintainability improvements, moderate feature gaps.
- **P3 — Low (Backlog / Polish):** Minor visual tweaks, optional enhancements, micro-optimizations without bottleneck evidence.

**Hard Priority Rules:**
- Never polish icons (`P3`) while authentication, data integrity, or core workflows (`P0`) are broken.
- Never add new features while unresolved `P0` security vulnerabilities exist.
