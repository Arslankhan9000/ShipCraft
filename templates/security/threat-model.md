# 14 — Security Threat Model

## Assets, Principals & Trust Boundaries
- **Sensitive Assets:** `<User credentials, PII, payment data, tenant records, API keys>`
- **Principals:** `<Anonymous visitor, Authenticated user, Tenant admin, Support/Ops, Third-party webhook>`
- **Trust Boundaries:** `<Browser/Mobile <-> API Edge <-> Backend <-> DB/External APIs>`

## STRIDE Threat & Mitigation Matrix
| Threat ID | Category (STRIDE / OWASP) | Attack Scenario & Trust Boundary | Likelihood / Impact | Concrete Mitigation | Verification Method |
|---|---|---|---|---|---|
| `THR-001` | Elevation / BOLA (IDOR) | User A requests `/api/items/:id` belonging to User B | High / Critical | Scope every query by `session.tenantId` & `ownerId` | Automated cross-tenant API test |
