# Top Web & Mobile Motion Libraries & Animated Component Catalog

> **Proven-First Motion Law:** Never hand-roll brittle physics, magnetic hover math, shared-tab morphing, or custom mascot animations from scratch when top open-source motion libraries and copy-adapt component collections exist. **Pick the right tool for the surface mode, adapt it 100% to the project's semantic tokens, and honor Reduce Motion.**

---

## 1. Surface-Mode Motion Budget (Prevent Motion Slop)
- **One Signature Moment Per Screen:** Never stack 8 competing animations in one viewport.
- **Persuade / Experience** (landing pages, onboarding, celebrations, mascots): 1–2 memorable authored moments (text reveal, interactive product frame, Rive mascot reaction, scroll-linked showcase).
- **Operate / Read** (SaaS dashboards, tables, settings, forms): Functional micro-interactions ONLY (`layoutId` active tab pill, crisp `150–220ms` sheet/dialog transitions, smooth list reordering, `tabular-nums` counters). **Zero particles, zero 3D tilt-cards, zero bouncing buttons.**
- **Accessibility Non-Negotiable:** Always honor `@media (prefers-reduced-motion: reduce)` (Web) and OS Reduce Motion (iOS/Android) — degrade spatial motion to clean opacity fades.

---

## 2. Top Web Motion & Animated Component Sources

| Library / Source | Repo / Platform | Best Used For | Craft Guardrail |
|---|---|---|---|
| **React Bits** | `DavidHDev/react-bits` | Copy-and-adapt animated React/Tailwind components: split/blur text reveals, animated counters, magnetic CTA, dock magnification, spotlight cards, smooth marquee | Adapt strictly to your semantic tokens; strip excess glow/particles; max 1–2 components per landing page. |
| **Motion Primitives** | `ibelick/motion-primitives` | Clean, restrained SaaS UI micro-interactions built on `motion.dev` (morphing dialogs, sliding numbers, animated tab indicators, disclosures, scroll progress) | Ideal default for modern `Operate` SaaS products. |
| **Motion** (`motion.dev`) | `motiondivision/motion` | Production React/JS spring physics, `layoutId` shared-element tabs/cards, `AnimatePresence`, scroll-linked `useScroll` + `useTransform` | Default animation engine for React/Next.js apps. |
| **Magic UI / Aceternity UI** | `magicuidesign/magicui` | High-impact marketing/hero showcase components (bento grids, beam connectors, marquee, globe/orbit) | **Marketing/Persuade surfaces ONLY** — never use in dense operational dashboards. |
| **GSAP** | `greensock/GSAP` | Complex multi-step editorial timelines & `ScrollTrigger` storytelling | Use when choreographing long scroll narratives; clean up `gsap.context()` on unmount. |
| **CSS View Transitions & Scroll-Driven CSS** | Native Web Platform | Zero-JS route transitions (`document.startViewTransition`), subtle `animation-timeline: view()` reveals | Prefer native CSS first for simple fades/route morphs. |
| **Rive** | `rive-app/rive` | Interactive state-machine vector animations (mascots, onboarding art, progress celebrations, empty-state characters) | Tiny file size, 60/120fps, reacts live to user input (taps, gaze, success/error states). |
| **Lottie** | `airbnb/lottie-web` | Non-interactive vector celebrations, loaders, and micro-icons | Keep JSON small; never use giant multi-MB Lottie files on initial load. |

---

## 3. Top Mobile Motion & Animated Component Sources (CMP, Android, iOS, Expo/RN)

| Stack | Top Proven Motion Libraries & Reference Repos | Best Patterns to Adapt |
|---|---|---|
| **iOS Native (SwiftUI)** | Native SwiftUI (`matchedGeometryEffect`, `.navigationTransition(.zoom)`, `PhaseAnimator`, `KeyframeAnimator`, `.contentTransition(.numericText())`), **Pow** (`EmergeTools/Pow` — tactile SwiftUI spring/confetti/shake effects), **Rive iOS** (`rive-app/rive-ios`), **Lottie-iOS** | Use native `.spring(duration: 0.4, bounce: 0.0)` (`SNAP`) and `.sensoryFeedback`; use `Pow` / `Rive` sparingly for celebrations & mascots. |
| **Android Native (Jetpack Compose)** | Material 3 Expressive (`MotionScheme.expressive()`), `SharedTransitionLayout` (`sharedElement`/`sharedBounds`), `AnchoredDraggableState`, `android/compose-samples`, **Rive Android** (`rive-app/rive-android`), **Lottie Compose** | Use `Spring.DampingRatioNoBouncy` (`SNAP`) for navigation/sheets and `Spring.DampingRatioLowBouncy` (`POP`) for celebrations. |
| **Compose Multiplatform (KMP/CMP)** | Shared Compose `SharedTransitionLayout` / `AnimatedContent` / `spring()`, **Compottie** (`alexzhirkevich/compottie` — pure KMP Lottie), **Haze** (`chrisbanes/haze` — KMP blur/glass), **Calf** (`MohamedRejeb/Calf`), `expect/actual` native haptics | Keep shared animation specs in `commonMain`; bridge iOS-native haptics & swipe-back via `expect/actual`. |
| **Expo / React Native** | **Reanimated** (`software-mansion/react-native-reanimated`), **Gesture Handler**, **Moti** (`nandorojo/moti` — ergonomic Reanimated wrapper), **Rive RN** (`rive-app/rive-react-native`), **Lottie RN**, `bluesky-social/social-app` | All gesture animations run on UI thread worklets; pass `velocity` into `withSpring`; zero `runOnJS` inside `onChange`. |
