# Visual, Animation-Video & Design-URL Deconstruction Playbook

> **Purpose:** Give AI coding agents a repeatable, mechanical method to turn **UI images**, **app animation videos**, and **Figma / Dribbble / Behance / Pinterest URLs** into pixel-accurate, 60fps production UI — without hallucinating layouts or copying copyrighted assets.

---

## 1. 8-Point Image Deconstruction Spec (Before Writing Any UI Code)
Never glance at a screenshot and immediately write code. Measure and write down these 8 concrete specs first:
1. **Viewport & Grid Skeleton:** Aspect ratio (e.g., `390×844` mobile / `1280×800` web), column count, horizontal outer margin (`16/20/24pt`), max container width, sticky header/tab-bar heights.
2. **Spacing & Grouping Rhythm:** Exact inner card padding, inter-item gap, section-to-section gap, and heading top-vs-bottom spacing ratio.
3. **Surface & Elevation Stack:** Layer hierarchy (`canvas/bg0 → surface/bg1 → elevated/bg2 → scrim/overlay`), border thickness/opacity vs. shadow offset/blur (never stack both unless explicitly present in the user's Figma).
4. **Color Roles & Proportions:** Dominant neutral % (~70–85%), secondary surface % (~10–20%), primary accent % (~5–10%), semantic status colors, and Dark Mode mapping.
5. **Typography Ramp:** Display size/weight/line-height/tracking, section title, body, caption, and numeric alignment (`tabular-nums`).
6. **Corner Radii & Shapes:** Exact radius tiers (`control`, `card`, `sheet`, `pill`), continuous/squircle corners on mobile, media aspect ratios (`1:1`, `4:3`, `16:9`).
7. **Iconography & Media Treatment:** Single icon family (SF Symbols / Material Symbols / stroke-matched SVG), stroke weight, optical sizing, image overlay gradients/scrims for text contrast.
8. **Hidden States (Not Shown in a Static Mockup):** Explicitly define `loading`, `empty`, `error`, `offline`, long-text truncation, and keyboard-open behavior so pixel-accuracy never breaks on real data.

---

## 2. Human-Eye Video Animation Analysis (`.mp4`, `.mov`, `.webm`, `.gif`)
Why ordinary AI agents fail on animation videos: inspecting separate low-FPS frames destroys temporal perception, hides subtle parallax/opacity, and misses `180–250ms` spring peaks. Use the **Human-Eye Motion Protocol**:

1. **Watch Natively First (When Supported):** If your agent runtime supports native video ingestion (e.g., Gemini / Antigravity `read_file` on `.mp4`/`.mov`), inspect the video directly first to perceive real-time rhythm, velocity, and emotional feel.
2. **Generate the 4-View Human-Vision Motion Pack:** Run:
   ```bash
   node scripts/extract-keyframes.mjs <video-file> --fps 15 --max-frames 16
   ```
   *(Installed projects: `node .agents/scripts/extract-keyframes.mjs <video-file> --fps 15 --max-frames 16`.)*
   This produces 4 animator-grade views:
   - **`contact_sheet.png`:** All keyframes side-by-side in ONE tiled image with timestamps — compare frame `N` vs. `N+1` in a single glance with zero cross-turn memory loss.
   - **`motion_trail.png` (Onion-Skin Composite):** Semi-transparent frame overlay (like an animator's lightbox) showing exact trajectories and easing spacing.
   - **`motion_diff.png` (Pixel-Difference Heatmap):** Static background turns black; every moving, scaling, blurring, or fading element glows brightly (catches subtle parallax and micro-interactions).
   - **`motion_timeline.json`:** Exact duration, FPS, resolution, and frame-to-millisecond map (`t=0ms`, `t=67ms`, `t=133ms`...).
3. **Read the Motion Pack Like a Senior Animator (Spacing = Easing):**
   - **Tight spacing → wide spacing → tight spacing** = `ease-in-out` (Narrative).
   - **Wide initial jump → progressively tighter spacing to rest** = crisp `ease-out` or critically damped **SNAP spring** (`bounce: 0`).
   - **Element passes its final rest position by 4–12px then snaps back** = **POP spring** (`bounce: 0.2` / `dampingRatio: 0.8`).
   - **Multiple rows shifted diagonally across consecutive tiles** = **staggered entrance** (measure exact delay = `frame_delta × stepMs`, usually `30–50ms`).
   - Record: **Trigger** (tap / drag / scroll / mount), **`t0 → t_peak → t_settle` (ms)**, **animated properties** (`dx/dy`, `scale`, `opacity`, radius morph, shared bounds, blur), and **Responsive vs. Narrative** classification.
4. **Map Directly to Target Stack Primitives (`cross-stack-mobile-motion.md`):**
   - **SwiftUI:** `.spring(duration:bounce:)`, `matchedGeometryEffect`, `.navigationTransition(.zoom)`, `PhaseAnimator`, `.sensoryFeedback`.
   - **Jetpack Compose / CMP:** `SharedTransitionLayout`, `spring()`, `AnimatedContent`, `AnchoredDraggableState`, `MotionScheme.expressive()`.
   - **Expo / RN:** `react-native-reanimated` UI-thread worklets (`withSpring(..., { velocity })`, `entering`/`exiting`/`layout`) + `react-native-gesture-handler`.
   - **Web:** `Motion` (`motion.dev`) spring/layout transitions or GPU-composited CSS (`transform`/`opacity`), honoring `prefers-reduced-motion: reduce`.

---

## 3. Design URL Routing (Figma, Dribbble, Behance, Pinterest)

| Source URL | Priority 1 (Best) | Fallback Path | Legal & Safety Guardrail |
|---|---|---|---|
| **Figma** (`figma.com/design/...`, `file/...`, `proto/...`) | Connected **Figma MCP** (`get_design_context`, `get_variable_defs`, `get_screenshot`) | Figma REST API (user's `FIGMA_TOKEN`) or user-exported frame PNGs + token JSON | Match user's own Figma frames pixel-accurately; never invent unseen private frames. |
| **Dribbble** (`dribbble.com/shots/...`) | Host browser / web fetch on public shot (inspect static frames + animated GIF/MP4) | Ask user to drop screenshot/video directly if rate-limited or login-gated | **Pattern, not plagiarism:** extract layout skeleton, spacing, type scale, palette balance, and motion — replace copy, logos & artwork with user's product truth. |
| **Behance** (`behance.net/gallery/...`) | Host browser / web fetch on public case study (inspect full-scroll system & flows) | Ask user to drop exported screens if blocked | Same Pattern-Not-Plagiarism rule. |
| **Pinterest** (`pinterest.com/pin/...`, `pin.it/...`) | Host browser on public pin; follow original source if linked | Pinterest frequently login-gates pins — **never bypass logins/CAPTCHAs**; ask user to paste the image directly | Same Pattern-Not-Plagiarism rule. |

---

## 4. Side-by-Side Pixel-Fidelity Verification Loop
1. Render your implementation at the **exact viewport/device ratio** of the reference (`390×844` / iPhone Pro / Pixel / `1280×800`).
2. Compare side-by-side against the reference image or extracted video keyframes across **8 checkpoints**:
   `(1) Proportions & alignment · (2) Spacing & padding · (3) Type scale & weight · (4) Color & contrast · (5) Radii & elevation · (6) Icon & media framing · (7) Motion curve, duration & stagger · (8) Edge states, Light/Dark & Reduce Motion`.
3. Batch-fix every visible discrepancy in one pass, re-capture, and re-compare until the visual craft genuinely holds up side-by-side.
