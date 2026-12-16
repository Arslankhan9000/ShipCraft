# Cross-Stack Mobile Craft, Modern Motion & Free Flow Research

> **Stacks Covered:** Compose Multiplatform (KMP/CMP), Android Native (Jetpack Compose + Material 3 Expressive), iOS Native (SwiftUI + iOS 26 Liquid Glass / iOS 17–25 fallback), and Expo / React Native.  
> **Goal:** Deliver top-grossing native mobile UI/UX, gesture-driven spring motion, and real-app flow research **100% free** — no paid MCP required (though optional MCPs like Appllama/Mobbin are used automatically if connected).

---

## 1. Free "Study Like a Director" Flow Research (Before Drawing Any Screen)
Never design a mobile screen from imagination. Study **3–5 winning apps in the same flow** first:
- **Free Public Sources:** App Store / Google Play screenshots & preview videos, public web galleries (Mobbin public previews, PageFlows, Screenlane), official Apple HIG / WWDC & Material 3 Expressive galleries, YouTube app walkthroughs, `node scripts/search-kb.mjs <category>`, and top open-source production apps (see `proven-oss-libraries.md`). *(If a paid MCP like Appllama is connected, query it first; otherwise use these free sources seamlessly.)*
- **Study Flows, Not Isolated Screenshots:** Walk Onboarding, Paywall, Core Value Loop, Empty/Error, and Settings in order. Chart: step count, what each step asks vs. gives, presentation grammar (`push` vs. `sheet` vs. `modal` vs. `replace`), primary CTA placement, and element count.
- **Cross-App Before In-App:** Convergence across 4–5 winners = category grammar (break only intentionally). Divergence = deliberate product choice.

---

## 2. The Two Families of Modern Motion (Never Mix Them)

| Family | Driver | Physics / Curve | Examples |
|---|---|---|---|
| **Responsive** (user is touching it) | Gesture position + **release velocity** | Critically damped **Spring** seeded with gesture velocity | Bottom sheet drag, swipe-to-dismiss, pull-to-refresh, card pan |
| **Narrative** (system initiated) | Time | Ease-out `150–350ms` (exits `0.7×` faster than entrances) | Screen reveals, toasts, fades, staggered list entrances (`40ms` step, capped at ~8 items) |

**Universal Motion Rules:**
- **One spring vocabulary per app:** Define **SNAP** (critically damped, zero bounce — navigation, sheets, toggles) and **POP** (subtle single overshoot — celebrations, mascots, badges only) once and reuse everywhere.
- **Interruptible & Velocity-Aware:** Starting a new gesture mid-spring must grab the *current* animated value, never jump to the target. Dismiss thresholds combine **distance OR velocity** (a fast flick from 10pt away must dismiss).
- **Reduce Motion:** Always honor OS Reduce Motion — replace spatial slides/zooms with clean opacity fades.
- **Scroll-Linked Native Polish:** Large title collapse (`0..52pt`), hero overscroll stretch, translucent top-bar fade mask (never a hard clip under floating headers).

---

## 3. Exact Modern Motion & UI Idioms Across All 4 Stacks

### A. iOS Native (Swift / SwiftUI)
- **Springs:** `.spring(duration: 0.4, bounce: 0.0)` (`SNAP`) and `.spring(duration: 0.4, bounce: 0.2)` (`POP`); `.interactiveSpring` for drag gestures.
- **Transitions & Micro-Craft:** `matchedGeometryEffect` / `.navigationTransition(.zoom(...))` for continuity, `.contentTransition(.numericText())` for animated counters (`monospacedDigit()`), `PhaseAnimator` / `KeyframeAnimator` for multi-step delight, `.sensoryFeedback` for native haptics.
- **iOS 26 Liquid Glass:** Apply `.glassEffect()` strictly on the **controls layer** (tab bars, floating toolbars, pills), never content cards, wrapped in `#available(iOS 26, *)` with clean Material/semantic fallback for iOS 17–25.
- **Controls & Corners:** Native `Toggle`, `Picker(.segmented)`, `.sheet` with `.presentationDetents`, `ContextMenu`, `SF Symbols`, `RoundedRectangle(cornerRadius: r, style: .continuous)`.

### B. Android Native (Kotlin + Jetpack Compose + Material 3 Expressive)
- **Springs & M3 Expressive:** `spring(dampingRatio = Spring.DampingRatioNoBouncy, stiffness = Spring.StiffnessMediumLow)` (`SNAP`), `Spring.DampingRatioLowBouncy` (`POP`), Material 3 Expressive `MotionScheme.expressive()`.
- **Transitions:** `SharedTransitionLayout` + `Modifier.sharedElement()` / `sharedBounds()`, `AnimatedContent`, `Modifier.animateContentSize()`, `AnchoredDraggableState` for velocity-aware swipe/sheet dismissal.
- **Lists & Edge-to-Edge:** `LazyColumn` with **stable `key`** (never list index) and `contentType`, `enableEdgeToEdge()`, `WindowInsets` padding, `Material Symbols`, `HapticFeedbackType` for tactile feedback.

### C. Compose Multiplatform (KMP / CMP — Shared Android + iOS)
- **Shared Motion & Layout:** Use Compose's `SharedTransitionLayout`, `spring()`, `AnimatedContent`, `AnchoredDraggableState`, `LazyColumn(key = ...)`, and Material 3 tokens across Android & iOS.
- **Don't Let iOS Feel Like an Android Port:** Use **`expect/actual`** (or proven KMP wrappers) for platform-critical native feel: iOS swipe-back navigation physics, native iOS haptics (`UIImpactFeedbackGenerator`), native iOS/Android date/media pickers, Keychain/Keystore secure storage, and adaptive system bars/safe areas.
- **Shared Architecture:** Keep ViewModels, state machines, domain rules, and unit tests in `commonMain`; zero DB/network/AI work on the main thread.

### D. Expo / React Native (New Architecture)
- **Motion (UI Thread Only):** `react-native-reanimated` (`SNAP = { duration: 400, dampingRatio: 1 }`, `POP = { duration: 400, dampingRatio: 0.8 }`, always pass `velocity: event.velocityY`) + `react-native-gesture-handler`. **Never** read/write React state or call `runOnJS`/`scheduleOnRN` inside `onChange` — only on gesture end!
- **Continuity & Layout:** `entering={FadeInDown.duration(220).springify().damping(30)}`, `exiting={FadeOut.duration(150)}`, `layout={LinearTransition.springify().damping(30)}`. Defer heavy destination screen work until `InteractionManager.runAfterInteractions`.
- **Native Fidelity:** `borderCurve: 'continuous'`, `@shopify/flash-list` v2, `expo-image` (`recyclingKey`, `sf:` icons on iOS), `zeego` native context menus, `expo-haptics`, `react-native-safe-area-context`, `process.env.EXPO_OS`.

---

## 4. Non-Negotiable Mobile Performance Budgets
| Metric | Hard Target |
|---|---|
| Transition / Gesture FPS | Sustained **60 fps** (8ms budget on 120Hz displays) |
| Cold-Start Time to Interactive | **< 2.0 s** on mid-tier hardware |
| Keystroke → Echo Latency | **< 50 ms** |
| List Fling Scroll | **Zero blank cells**, zero main-thread I/O or allocation spikes |
