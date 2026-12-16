---
name: visual-reference-engineering
description: Pixel-accurate UI & animation engineering from user-supplied UI screenshots, screen-recording videos (.mp4/.mov/.webm/.gif), and Figma, Dribbble, Behance, or Pinterest URLs. Deconstructs layout grids, spacing, typography, tokens, and frame-by-frame motion curves into native SwiftUI, Jetpack Compose, CMP, Expo/RN, or Web code, then verifies side-by-side against the render. Use whenever the user shares visual/video references or design URLs. Do not use for backend-only tasks.
license: MIT
metadata:
  version: "2.5.0"
  phase: "4,7,mode-b"
  category: "design"
---

# Visual, Video & Design-URL Reference Engineering

Turn UI screenshots, animation videos, and Figma/Dribbble/Behance/Pinterest links into pixel-accurate, smooth, production-grade implementations — never blurry approximations.

## When to Use / Not Use
- **Use:** User attaches UI screenshots, app animation videos (`.mp4`/`.mov`/`.gif`), or shares a **Figma, Dribbble, Behance, or Pinterest** reference URL to match, adapt, or elevate.
- **Do not use:** Backend-only services or tasks with no visual/motion reference.

## Mandatory References (Load Immediately)
- `../../references/design-principles/visual-and-motion-deconstruction.md` — 8-point image spec, frame-by-frame video animation extraction, Figma/Dribbble/Behance/Pinterest routing, and pixel-fidelity loop.
- `../../references/design-principles/craft-floor.md` & `../../references/mobile-craft/cross-stack-mobile-motion.md`.

## Execution Steps
1. **Ingest the Reference Cleanly (`visual-and-motion-deconstruction.md` §1–3):**
   - **UI Image:** Inspect directly; map exact grid, padding/gap ratios, surface elevation stack, color roles, type ramp, radii, and iconography.
   - **Animation Video (`.mp4`/`.mov`/`.webm`/`.gif`):** Watch natively first if your runtime supports video `read_file`; then run `node ../../scripts/extract-keyframes.mjs <video-path> --fps 15 --max-frames 16` to generate the **4-View Human-Vision Motion Pack** (`contact_sheet.png` single tiled filmstrip, `motion_trail.png` onion-skin composite, `motion_diff.png` pixel-diff heatmap, `motion_timeline.json`). Read spacing like an animator (wide→tight = ease-out/SNAP spring; overshoot→return = POP spring; diagonal shift = stagger ms).
   - **Figma URL:** Prefer **Figma MCP** (`get_design_context`, `get_variable_defs`, `get_screenshot`) first → Figma REST API / exported frames second. Never guess private frames.
   - **Dribbble / Behance / Pinterest URL:** Use host browser/fetch on public pages to inspect layout, palette, typography, and motion. **If login-gated or bot-blocked, never bypass CAPTCHAs or ask for passwords** — ask the user to paste the screenshot/video directly.
2. **Extract Pattern, Not Plagiarism:**
   - For the user's own Figma/screenshots: match proportions, tokens, and motion pixel-accurately.
   - For public Dribbble/Behance/Pinterest inspiration: extract the **structural skeleton, spacing rhythm, type scale, palette balance, and motion choreography** — replace copy, logos, and copyrighted artwork with the user's own product truth.
3. **Write a Checkable 8-Point Visual & Keyframe Spec Before Coding:**
   - Grid/proportions, spacing tokens, surface stack (`bg0/bg1/bg2`), color roles (Light + Dark), type scale/weights, radii/elevation, icon family, and keyframe timeline (`t0 → t1 → t2`, Responsive velocity-spring vs. Narrative timing).
4. **Implement With Proven Primitives & Semantic Tokens (`proven-oss-libraries.md`):**
   - Translate tokens first, then build using native SwiftUI / Compose / CMP / Reanimated / Web Motion primitives — zero magic numbers or hand-rolled janky animations.
5. **Side-by-Side Pixel-Fidelity Loop (`visual-and-motion-deconstruction.md` §4):**
   - Render at the **exact same viewport/device aspect ratio** → compare side-by-side against the reference image/keyframes across all 8 checkpoints → batch-fix every visible mismatch → verify real edge states (`loading`, `empty`, `error`, `offline`, Dynamic Type / 200% zoom, Reduce Motion).

## Outputs
- 8-Point Visual & Keyframe Spec, semantic token updates, production UI/animation code, and side-by-side verification report.

## Validation & Exit Criteria
- All 8 pixel-fidelity checkpoints verified against render (or runtime limitation disclosed); zero Craft Floor violations; smooth 60fps/Reduce-Motion compliant animation; real edge states wired.
