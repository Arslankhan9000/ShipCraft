---
name: mobile-engineering
description: Diamond-grade mobile engineering for Compose Multiplatform (KMP/CMP), Android (Kotlin/Jetpack Compose), iOS (Swift/SwiftUI), Expo/React Native, and Flutter. Enforces Proven-OSS-First (adapt top GitHub repos/official libraries instead of reinventing), modern spring motion physics, native fidelity laws, 60fps budgets, and free live simulator verification. Use in Phase 7 or Mode B mobile upgrades. Do not use for web-only projects.
license: MIT
metadata:
  version: "2.3.0"
  phase: "7,mode-b"
  category: "engineering"
---

# Diamond Mobile Engineering (CMP, Android, iOS, Expo/RN)

Engineer native-feeling, benchmark-quality mobile apps that match top App Store & Play Store apps in craft, gesture-driven motion, native feel, and performance — using proven OSS libraries and free flow research.

## When to Use / Not Use
- **Use:** Phase 7 builds and Mode B UI/UX, animation, performance, or architecture upgrades on Compose Multiplatform (KMP/CMP), Android Compose, iOS SwiftUI, Expo/React Native, or Flutter.
- **Do not use:** Web-only or backend-only projects.

## Mandatory References (Load Immediately)
- `../../references/mobile-craft/proven-oss-libraries.md` — **Never reinvent from scratch:** official samples & battle-tested OSS catalog for CMP, Android, iOS, and Expo/RN.
- `../../references/mobile-craft/cross-stack-mobile-motion.md` — Free 3–5 app flow research, Responsive (velocity-seeded spring) vs. Narrative motion physics, and exact idioms for SwiftUI, Compose, CMP, and Reanimated.
- `../../references/design-principles/craft-floor.md`, `../../references/design-principles/visual-iteration-loop.md`, & `../../references/engineering-practices/human-grade-code-and-structure.md`.

## Execution Steps
1. **Proven-First Before Coding (`proven-oss-libraries.md`):**
   - Never hand-roll custom toggles, bottom sheets, image caches, swipe gestures, or animation engines from imagination. Pick native OS controls first → then top verified OSS libraries/samples (`nowinandroid`, `compose-multiplatform`, `Coil 3`, `Compottie`, `Haze`, `Calf`, `SwiftUI` WWDC samples, `Reanimated`, `Gesture Handler`, `FlashList v2`, `Zeego`, `Expo Image`) and adapt cleanly to project tokens.
2. **Study Winning Flows Free (`cross-stack-mobile-motion.md` §1):**
   - Study 3–5 category-leading apps in the target flow (App Store/Play Store, Mobbin/PageFlows public previews, top OSS apps, or connected MCP) and extract layout skeleton, presentation grammar (`push` vs `sheet` vs `replace`), and CTA placement.
3. **Enforce Native Fidelity & Modern Motion (`cross-stack-mobile-motion.md` §2–3):**
   - **One spring vocabulary (`SNAP` critically damped / `POP` subtle celebration)**; pass gesture velocity into springs; never mix timing curves into gesture drags; never run React state/`runOnJS` inside gesture `onChange`.
   - **CMP/KMP:** Keep business logic & ViewModels in `commonMain`; use `expect/actual` for iOS native feel (haptics, swipe-back, sheets, Keychain/Keystore).
   - **iOS SwiftUI:** `.spring`, `matchedGeometryEffect`, `.sensoryFeedback`, `SF Symbols`, `.continuous` corners, iOS 26 `.glassEffect()` strictly on controls layer with `#available` fallback.
   - **Android Compose:** Material 3 Expressive `MotionScheme.expressive()`, `SharedTransitionLayout`, `AnchoredDraggableState`, `LazyColumn` with stable `key` + `contentType`, `enableEdgeToEdge()`.
4. **Harden Mobile Reality & 60fps Budgets:**
   - Offline queue/banner, background/kill-relaunch state restore, smooth keyboard glide, Keychain/Keystore tokens (zero hardcoded secrets), in-app account deletion, `< 2s` cold start, `60/120fps` transitions, zero DB/AI work on main thread.
5. **Live Simulator Loop (`visual-iteration-loop.md`):**
   - Verify on iPhone Pro + iPhone SE + Android Pixel (Light + Dark, Dynamic Type AX5, Reduce Motion, keyboard glide, 1 step before & after in flow). Disclose explicitly if simulator/emulator is unavailable.

## Outputs
- Production mobile code built on native/proven libraries, unit/ViewModel/UI/Maestro tests, and live simulator verification evidence.

## Validation & Exit Criteria
- Clean build & tests; zero hand-rolled fake controls or Craft Floor violations; 60fps/offline/Dynamic Type handled; simulator verification completed (or limitation disclosed).
