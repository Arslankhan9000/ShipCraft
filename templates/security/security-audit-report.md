# Security Audit & Remediation Report

- **Date:** `<YYYY-MM-DD>`
- **Scope Inspected:** `<Frontend, Backend, Infra, Dependencies>`
- **What This Audit Cannot See (Limitations):** `<e.g., Live cloud IAM, WAF rules, runtime secrets, external SaaS config>`

## Confirmed Findings (Evidence-Backed Only)
> A candidate without `file:line`, violated trust boundary, affected principal/resource, and realistic exploit path is NOT listed here.

| ID | Severity | Location (`file:line`) | Trust Boundary & Impact | Smallest Effective Fix | Status |
|---|---|---|---|---|---|
| `SEC-001` | `High` | `src/api/orders.ts:42` | Missing tenant check allows cross-user order read | Filter by `ctx.user.tenantId` | Fixed & Re-verified |

## Dependency & Scanner Summary
- **Commands Run:** `<Exact commands and real outputs, or "Not executed — static review only">`
- **Residual Risks:** `<Honest summary>`
