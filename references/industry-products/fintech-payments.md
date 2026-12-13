# Industry Reference: Fintech, Payments & Financial Infrastructure

> **Products Covered (5):** Stripe, Revolut, Wise, Plaid, Coinbase  
> **Use When Building:** Payment flows, subscriptions, wallets, double-entry ledgers, multi-currency apps, or regulated financial products.

---

## 1. Stripe
- **Observable UX Patterns:** Gold-standard developer documentation (interactive live examples, copyable curl/SDK snippets), clean Checkout/Elements UX with localized payment methods, transparent webhook event logs and test-mode toggle.
- **Publicly Documented Engineering (Stripe Engineering Blog):**
  - **Idempotency keys** on all mutating `POST` requests (safely retrying failed network calls without double-charging).
  - **Immutable double-entry ledger** design (never `UPDATE balance = balance - 10`; always append balanced debit/credit journal entries).
  - **Date-based API versioning** with transformation layers so old integrations keep working for years; **Sorbet** static typing on Ruby.
- **Reusable Decision Lesson:** Every financial mutation MUST be idempotent, audited, and backed by an append-only double-entry ledger with integer minor units (cents, never floating-point).

## 2. Revolut
- **Observable UX Patterns:** Instant spending notifications, clean multi-currency account switching, one-tap card freeze/virtual disposable cards, clear biometric step-up authentication for sensitive actions.
- **Publicly Documented Engineering (Public Talks / Tech Articles):**
  - Strong focus on modular domain services (accounts, cards, FX, fraud scoring), real-time transaction authorization pipelines, and strict KYC/AML onboarding flows with clear document-capture guidance.
- **Reusable Decision Lesson:** Pair high-stakes financial actions with explicit **step-up authentication** (biometric/2FA) and instant user-visible confirmation/notifications.

## 3. Wise (formerly TransferWise)
- **Observable UX Patterns:** Radical fee and exchange-rate transparency upfront before login, clear step-by-step transfer tracker showing exact settlement stages and realistic arrival times.
- **Publicly Documented Engineering (Wise Tech Blog):**
  - Modularized from a monolithic app into domain-aligned services with **local payout rail integrations** per country (matching local liquidity pools instead of slow correspondent banking) and event-driven compliance checks.
- **Reusable Decision Lesson:** Radical pricing transparency and real-time progress visibility turn anxious multi-day async workflows into high-trust user experiences.

## 4. Plaid
- **Observable UX Patterns:** Drop-in bank-linking modal (Plaid Link) handling institution search, OAuth redirects, MFA challenges, and clear error recovery when bank credentials expire.
- **Publicly Documented Engineering (Plaid Engineering Docs):**
  - Token-exchange security model (`public_token` in client → exchanged server-side for `access_token`), webhook-driven async sync updates, and strict sandbox testing modes.
- **Reusable Decision Lesson:** Never expose long-lived third-party access tokens to client apps; use short-lived client link tokens exchanged securely on the backend.

## 5. Coinbase
- **Observable UX Patterns:** Clear asset custody & confirmation states, strong 2FA/passkey/hardware-key security UX, explicit irreversible-action warnings before sending funds.
- **Publicly Documented Engineering (Coinbase Engineering Blog):**
  - Defense-in-depth key management (cold/warm/hot wallet separation), strict reconciliation engines verifying on-chain vs. internal ledger state, and rigorous security review gates.
- **Reusable Decision Lesson:** For irreversible transactions, add deliberate confirmation friction, clear recipient/amount summaries, and automated background reconciliation jobs.
