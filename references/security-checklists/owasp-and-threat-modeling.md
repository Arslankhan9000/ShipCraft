# OWASP Security & Threat Modeling Checklist

> **Evidence Rule:** A checklist item is never "passed" until verified against concrete source files (`file:line`) or runtime tests. State explicitly what was checked and what remains outside audit visibility.

## 1. Authentication, Sessions & Access Control
- [ ] **Password Hashing:** Argon2id (preferred) or bcrypt with strong work factor; never MD5/SHA1/SHA256 for passwords.
- [ ] **Session / Token Lifecycle:** Short-lived access tokens, rotating refresh tokens with server-side revocation on logout/password-reset/compromise; `HttpOnly`, `Secure`, `SameSite=Lax/Strict` cookies for web sessions.
- [ ] **Broken Object Level Authorization (BOLA / IDOR):** Every endpoint fetching/mutating a resource by ID verifies ownership or tenant membership server-side (`WHERE id = $1 AND tenant_id = $2`).
- [ ] **Function-Level Authorization (BFLA):** Admin/privileged endpoints enforce explicit role/scope checks in middleware/handlers — never rely on hiding UI buttons.
- [ ] **Account Recovery & Rate Limits:** Constant-time token comparison, expiring single-use reset tokens, brute-force rate limiting on login/OTP/reset endpoints, no account enumeration where sensitive.

## 2. Input Validation, Injection & Web/API Defenses
- [ ] **SQL / NoSQL / Command Injection:** 100% parameterized queries/ORM bindings; never pass user input into shell strings (`exec`/`system`).
- [ ] **XSS & Content Security:** Context-aware escaping (React/template auto-escaping); never use `dangerouslySetInnerHTML` / raw HTML without strict sanitization (e.g., DOMPurify); set `Content-Security-Policy`, `X-Content-Type-Options: nosniff`.
- [ ] **CSRF & CORS:** CSRF protection on cookie-authenticated state-changing endpoints; explicit allowlist for CORS `Access-Control-Allow-Origin` (never `*` with credentials).
- [ ] **SSRF:** Validate/allowlist outbound URLs fetched on behalf of users; block private/link-local/metadata IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`, `::1`).
- [ ] **File Uploads:** Enforce strict size caps, validate MIME + magic bytes, strip metadata/EXIF where appropriate, generate random storage keys, serve user uploads from an isolated domain/CDN with `Content-Disposition: attachment`.

## 3. Secrets, Data Protection, Dependencies & Mobile
- [ ] **Secrets Management:** Zero hardcoded API keys, DB URLs, or signing secrets in source/git history; load from environment/secret manager; `.env` gitignored.
- [ ] **Sensitive Logging & Privacy:** Redact tokens, passwords, cookies, and PII from logs and error trackers; support user data export and account deletion.
- [ ] **Encryption:** TLS 1.2+/1.3 in transit; encrypt sensitive fields/backups at rest.
- [ ] **Dependency & Supply Chain:** Lockfiles committed; run `npm audit` / `pip-audit` / `govulncheck` / OSV check and evaluate actual reachability of reported CVEs.
- [ ] **Mobile Specific:** Store tokens in iOS Keychain / Android Keystore (never plain `UserDefaults`/`SharedPreferences`/AsyncStorage); never ship server-only secrets inside app binaries; enforce HTTPS/ATS.
