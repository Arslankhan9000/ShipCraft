# Workflow Overlay: Build Production Mobile Application

> **Use Alongside:** `workflows/new-product.md` when the target platform is iOS, Android, or Cross-Platform Mobile.

## Mobile-Specific Requirements & Gates

1. **Stack Selection (`skills/system-design`):**
   - Evaluate Native (SwiftUI + Jetpack Compose) vs. React Native (Expo) vs. Flutter against hardware needs, team skills, and maintenance budget (`references/technology-selection/stack-matrices.md`). Get user approval before scaffolding.
2. **Native UX & Accessibility (`skills/ui-design` + `skills/mobile-engineering`):**
   - Respect Apple HIG (Dynamic Type, safe areas, 44×44pt targets, VoiceOver) and Material 3 Expressive (48×48dp targets, edge-to-edge, TalkBack).
   - Design complete mobile flows: onboarding, auth/biometrics, just-in-time permissions, offline banner & local persistence, settings, and **in-app account deletion** (mandatory for App Store & Google Play).
3. **Mobile Security & Performance (`skills/security-audit` + `skills/performance-engineering`):**
   - Store tokens in Keychain / Keystore only; zero embedded server secrets; enforce TLS/HTTPS.
   - Maintain 60/120fps scrolling (virtualized lists, cached images), fast cold start, and graceful background/process-death recovery.
4. **Mobile QA (`skills/testing-qa`):**
   - Unit/widget/ViewModel tests + Maestro / XCTest / Compose UI / Flutter integration tests covering happy, offline, permission-denied, and error flows.
