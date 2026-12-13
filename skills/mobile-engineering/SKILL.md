---
name: mobile-engineering
description: Production mobile engineering for iOS (Swift/SwiftUI), Android (Kotlin/Jetpack Compose), React Native, and Flutter, including offline-first sync, permissions, lifecycle, performance, and store readiness. Use in Phase 7 when building mobile apps. Do not use for web-only projects.
license: MIT
metadata:
  version: "1.0.0"
  phase: "7"
  category: "engineering"
---

# Production Mobile Engineering

Engineer resilient, platform-native mobile apps that handle real-world constraints: flaky networks, backgrounding, permissions, low-end devices, and App Store / Play Store review rules.

## When to Use / Not Use
- **Use:** Phase 7 implementation and optimization of iOS, Android, React Native, or Flutter apps.
- **Do not use:** Web-only or backend-only projects.

## Inputs
- Approved `docs/06`, `docs/09`, `docs/10-ux-design-system.md`, `docs/11-system-architecture.md`, `docs/13-api-specification.md`.

## Execution Steps
1. **Respect Native Platform Ergonomics:**
   - **iOS (SwiftUI):** NavigationStack/TabView conventions, Dynamic Type, safe areas, Keychain for tokens, VoiceOver labels, Swift Concurrency without main-thread blocking.
   - **Android (Jetpack Compose):** Material 3 Expressive components, edge-to-edge insets, EncryptedSharedPreferences / Keystore, TalkBack semantics, proper ViewModel/lifecycle state hoisting.
   - **Cross-Platform (Flutter / React Native):** Clean layered architecture (UI / Domain / Data), platform-adaptive navigation/haptics, native secure storage, strict list virtualization and image caching.
2. **Design for Mobile Reality (Never Assume Stable Wi-Fi):**
   - Local persistence / caching + clear offline indicators and retry queues.
   - Graceful handling of app backgrounding, process death, deep links, push notifications, and cold-start speed.
   - Just-in-time permission prompts with clear pre-permission rationale and graceful degradation if denied.
3. **Implement Complete Mobile Flows:** Onboarding, auth/biometric/session refresh, main tabs/navigation, core workflows, empty/loading/error/offline states, settings, account deletion (required by Apple/Google stores), and privacy controls.
4. **Performance & Battery Discipline:**
   - Keep UI thread under 16ms/frame (60fps) / 8ms (120Hz); avoid unnecessary recompositions/rebuilds; paginate large feeds; cancel in-flight requests on screen exit; minimize background wakeups.
5. **Store & Security Readiness:**
   - Never embed API secrets in mobile binaries; enforce HTTPS/TLS; verify privacy manifest / data safety disclosures and store review compliance.

## Outputs
- Production mobile codebase, platform configs, offline/error handling, and mobile test suite (Maestro / XCTest / JUnit / Flutter widget & integration tests).

## References
- `../../references/design-principles/platform-guidelines.md`
- `../../references/security-checklists/owasp-and-threat-modeling.md`

## Validation & Exit Criteria
- Builds cleanly for target platform(s); offline/permission-denied/error states handled; secure token storage verified; accessibility & frame-budget checks addressed.
