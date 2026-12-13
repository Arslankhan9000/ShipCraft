---
name: security-audit
description: Threat modeling (Phase 5) and evidence-backed security auditing (Phase 9) across web, mobile, backend, APIs, and dependencies using OWASP standards and second-check false-positive filtering. Use before implementation for threat modeling and before release for security review. Do not claim security solely because scanners pass.
license: MIT
metadata:
  version: "1.0.0"
  phase: "5,9"
  category: "security"
---

# Security Engineering, Threat Modeling & Evidence-Backed Audit

Embed least-privilege security into architecture from day one, and verify implementations through rigorous, evidence-backed auditing.

## When to Use / Not Use
- **Use:** Phase 5 threat modeling (`docs/14-security-threat-model.md`), Phase 9 pre-release security audit, PR diff security reviews, or investigating a vulnerability.
- **Do not use:** As rubber-stamp checkbox compliance without inspecting real code paths and trust boundaries.

## Inputs
- Architecture/API specs (`docs/11`, `docs/13`) for threat modeling; full frontend + backend source code and dependency manifests for audits.

## Execution Steps

### Mode A: Threat Modeling (Phase 5)
1. **Map Assets, Principals & Trust Boundaries:** Identify unauthenticated users, authenticated tenants, admins, third-party webhooks, and sensitive data stores.
2. **Apply STRIDE + OWASP (`../../references/security-checklists/owasp-and-threat-modeling.md`):** Evaluate authn/authz, session/token lifecycle, password hashing (Argon2id/bcrypt), input validation, SQLi, XSS, CSRF, SSRF, BOLA/IDOR, rate limiting, file upload safety, secrets management, encryption in transit/at rest, mobile binary/storage security, privacy, and sensitive-data logging.
3. **Document Mitigations** in `docs/14-security-threat-model.md` with secure defaults and least-privilege controls.

### Mode B: Codebase Security Audit (Phase 9 / Standalone)
1. **Define Scope & Limitations ("Finds vs. Misses"):** State explicitly what was reviewed (frontend, backend, infra, locked dependencies) and what could not be observed (deployed cloud IAM, WAF, live secrets).
2. **Inspect Trust Boundaries & Entry Points:** Trace every route, handler, state transition, authz middleware, query, parser, and file upload path. Run dependency advisory checks (`npm audit`, `pip-audit`, `govulncheck`, etc.) when shell access exists.
3. **Second-Check Filter (Eliminate False Positives):** A candidate is **NOT** a confirmed finding unless you prove:
   - Exact `file:line` source evidence,
   - Concrete trust boundary violated,
   - Affected principal/resource and realistic exploit path,
   - Smallest effective fix.
4. **Produce Remediation Report (`../../templates/security/security-audit-report.md`):** Rate findings (`Critical`, `High`, `Medium`, `Low`), fix in-scope Critical/High issues, and re-verify.

## Hard Rules
- Never claim an application is "secure" solely because automated linters or scanners returned zero alerts.
- Never hardcode or print real secrets/tokens in code, tests, or logs.

## Validation & Exit Criteria
- Threat model covers all trust boundaries; every confirmed finding has concrete evidence + fix; zero unmitigated Critical/High findings; audit limitations stated honestly.
