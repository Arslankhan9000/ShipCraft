# Workflow Overlay: Build Production Web Application

> **Use Alongside:** `workflows/new-product.md` when the target platform is Web (SaaS, consumer web app, marketplace, or dashboard).

## Web-Specific Requirements & Gates

1. **Design & Accessibility (`skills/ui-design`):**
   - Define semantic CSS tokens (light/dark, typography scale, spacing rhythm), responsive breakpoints (`360px`, `768px`, `1280px+`), keyboard navigation, focus management, and WCAG 2.2 AA contrast.
2. **Architecture & Rendering (`skills/system-design` + `skills/web-engineering`):**
   - Justify SSR vs. SSG vs. SPA based on SEO, auth, and interactivity requirements.
   - Enforce strict TypeScript, shared validation schemas, and zero client-exposed secrets.
   - Set Core Web Vitals budgets (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`) and bundle size limits.
3. **Web Security (`skills/security-audit`):**
   - Verify CSP headers, XSS escaping, CSRF protection, strict CORS, `HttpOnly/Secure/SameSite` cookies, and server-side BOLA/IDOR checks on every API route.
4. **Web QA & Visual Finish Gate (`skills/testing-qa`):**
   - Unit/component tests (Vitest/Jest) + Playwright E2E tests covering real user journeys, empty/error/offline states, and responsive mobile + desktop viewports.
   - Visually inspect rendered pages in a browser when available (or disclose static-only review).
