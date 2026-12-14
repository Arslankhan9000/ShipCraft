# Workflow: Security Audit & Hardening

> **Operating Mode:** Mode B / Mode C  
> **Core Rule:** Never run destructive exploits against production systems, and never claim an app is secure merely because automated scanners passed.

## Execution Steps

1. **Asset, Principal & Trust-Boundary Discovery (`skills/security-audit` Mode A):**
   - Map entry points (HTTP routes, GraphQL, webhooks, file uploads, background workers, mobile storage), principals, and sensitive data stores.
2. **Threat Modeling & Codebase Audit (`skills/security-audit` Mode B):**
   - Inspect authn/authz, BOLA/IDOR, session/token lifecycle, injection (SQL/NoSQL/command/XSS), CSRF/CORS, SSRF, secrets, logging, rate limits, mobile storage, privacy, and locked dependencies (`npm audit` / `pip-audit` / `govulncheck` / OSV).
   - Apply **second-check false-positive filtering**: require `file:line`, trust boundary, affected principal/resource, and exploit path.
3. **Prioritize P0–P3 & Present Findings (`templates/security/security-audit-report.md`):**
   - Rank by severity, exploitability, and business impact. State clearly what the audit could *not* observe (e.g., live cloud IAM, WAF).
4. **Remediate Approved Findings:**
   - Apply smallest effective, least-privilege fixes starting with `P0` Critical/High issues.
5. **Verify Without Regressions (`skills/testing-qa`):**
   - Add automated security regression tests (e.g., cross-tenant IDOR denial, unauthenticated rejection, malformed input checks), re-run full test suite, and confirm zero new vulnerabilities introduced.
