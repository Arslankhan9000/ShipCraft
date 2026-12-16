# Proven OSS & Official Examples First — Never Reinvent From Scratch

> **Iron Law for AI Agents:** Stop hand-rolling brittle custom bottom sheets, toggles, image caches, swipe gestures, navigation stacks, auth flows, or animation engines from scratch. **First check native OS controls → then top battle-tested GitHub repos & official sample apps → verify current official docs & license → adapt cleanly to the project's tokens and architecture.**

---

## 1. The Proven-First Decision Hierarchy
Before writing any non-trivial UI component, animation, or infrastructure module:
1. **Native OS / Framework Primitive:** Does SwiftUI, Jetpack Compose, CMP, or React Native ship this natively? Use it.
2. **Existing Project Code:** Does the repo already have a component, token, or helper for this? Reuse it.
3. **Top Battle-Tested OSS Library / Official Sample:** Pick a widely adopted, actively maintained, permissively licensed (MIT/Apache-2.0) library or official sample repo from the catalog below, inspect its real docs/examples, and adapt it cleanly.
4. **Custom Code Only When Justified:** Write custom code only for unique product domain logic or when no native/proven option fits — never to reinvent standard UI controls.

*Verification Rule:* Always check license compatibility, platform support (Android + iOS for KMP/CMP/RN), bundle impact, and current version docs before adding any dependency.

---

## 2. Curated Proven Libraries & Top GitHub Reference Repos

### A. Compose Multiplatform (KMP / CMP)
- **Official Samples & Architecture:** `JetBrains/compose-multiplatform` (official samples), `android/nowinandroid` (gold-standard Compose architecture, Material 3, offline-first, testing).
- **Images & Caching:** **Coil 3** (`coil-kt/coil` — native KMP support).
- **Lottie / Vector Animations:** **Compottie** (`alexzhirkevich/compottie` — pure KMP Lottie) or official `lottie-compose` on Android.
- **Blur / Glass Effects:** **Haze** (`chrisbanes/haze` — production KMP blur/glass).
- **Navigation & Architecture:** Official JetBrains `navigation-compose` (KMP), **Decompose** (`arkivanov/Decompose`), or **Voyager** (`adrielcafe/voyager`).
- **Networking, Persistence & DI:** **Ktor** (`ktorio/ktor`), **SQLDelight** (`sqldelight/sqldelight`) or **Room KMP**, **Koin** (`InsertKoinIO/koin`), **Kotlinx Serialization / Coroutines / DateTime**.
- **Native iOS/Android UI Interop:** **Calf** (`MohamedRejeb/Calf` — adaptive native sheets, pickers, webview for CMP).

### B. Android Native (Kotlin + Jetpack Compose)
- **Official Gold-Standard Repos:** `android/nowinandroid`, `android/compose-samples` (Crane, Jetsnack, Jetchat, Owl — real animation, shared-element, and adaptive layout patterns), `android/platform-samples`.
- **Core Stack:** Jetpack Compose + Material 3 Expressive, `Navigation 3` / `Navigation Compose`, **Coil 3**, **Room**, **Hilt** or **Koin**, **Retrofit/Ktor**, **Media3 (ExoPlayer)**, **CameraX**, **Baseline Profiles** (for startup/scroll performance).

### C. iOS Native (Swift + SwiftUI)
- **Official & Top Open-Source Reference Apps:** Apple WWDC Sample Projects (Fruta, Backyard Birds, Food Truck — official SwiftUI + Liquid Glass + WidgetKit + StoreKit 2 patterns), **IceCubesApp** (`Dimillian/IceCubesApp` — large-scale production SwiftUI architecture & smooth feeds), **Signal-iOS** (`signalapp/Signal-iOS` — rock-solid messaging/crypto).
- **Core Stack:** Native SwiftUI + Swift Concurrency (`async/await`), **SwiftData** or **GRDB.swift** (`groue/GRDB.swift` for serious SQLite), **Kingfisher** or **Nuke** (`kean/Nuke`) for image pipelines, **Lottie-iOS** (`airbnb/lottie-ios`), **KeychainAccess** / native Security framework, **StoreKit 2** (never legacy StoreKit 1).

### D. Expo / React Native
- **Top Open-Source Production Reference Apps:** **Bluesky** (`bluesky-social/social-app` — gold-standard RN/Expo performance, feeds, navigation, native feel), **Expensify App** (`Expensify/App` — offline-first cross-platform), `expo/examples` (official Expo Router + Reanimated + native module recipes).
- **Core Stack:** **Expo Router**, **Reanimated** (`software-mansion/react-native-reanimated`), **Gesture Handler** (`software-mansion/react-native-gesture-handler`), **FlashList v2** (`Shopify/flash-list`), **Expo Image** (`expo-image`), **Zeego** (`nandorojo/zeego` — native iOS/Android context menus), **@gorhom/bottom-sheet** or native Expo Router `formSheet`, **Expo Haptics**, **MMKV** (`mrousavy/react-native-mmkv`) or **Expo SQLite**, **TanStack Query**.

### E. Web & Full-Stack Reference Primitives
- **Accessible Headless Primitives (Never Hand-Roll Accessible Modals/Comboboxes):** **Radix UI**, **React Aria / Base UI**, **shadcn/ui** (copy-and-adapt clean source code), **Motion** (`motion.dev` — spring physics for web), **TanStack Query / Table / Router**.
