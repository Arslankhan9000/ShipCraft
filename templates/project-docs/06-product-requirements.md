# 06 — Product Requirements Document (PRD)

## Functional Requirements & Traceability
| Req ID | User Story / Capability | Priority | Acceptance Criteria (Given / When / Then) | Screen / API | Test ID |
|---|---|---|---|---|---|
| `REQ-001` | `<As a..., I want..., so that...>` | P0 | Given ..., when ..., then ... | `SCR-001` / `POST /...` | `TEST-001` |

## Non-Functional Requirements
- **Performance:** `<Latency, LCP/INP, startup, throughput budgets>`
- **Security & Privacy:** `<Authn/authz, encryption, data export/deletion>`
- **Accessibility:** `<WCAG 2.2 AA, keyboard, screen reader>`
- **Reliability & Offline:** `<Graceful error recovery, offline handling>`

## Product Completeness Checklist (Include What Fits; Justify Omissions)
- [ ] Onboarding & first-value experience
- [ ] Authentication, session refresh & account recovery
- [ ] Core value workflows & detail views
- [ ] Search, filtering & pagination
- [ ] Settings, profile, privacy & account deletion
- [ ] Billing / subscription lifecycle (if monetized)
- [ ] Empty, loading, error, offline & permission-denied states

## Out of Scope (v1)
- `<Explicitly deferred features to prevent scope creep>`
