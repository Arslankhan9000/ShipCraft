# Human-First UX, Zero-Friction Flows, Anti-AI Patterns & Design System Discipline

> **Purpose:** Ensure every product feels like it was crafted by experienced human designers for **ordinary everyday people** — zero AI tells, zero momentum-breaking friction, and zero sloppy design systems.

---

## 1. Built for Normal Everyday People (Not Developers)
- **3-Second Clarity Rule:** Any non-technical person opening a screen for the first time must immediately understand *(1) where they are*, *(2) what this screen is for*, and *(3) the ONE main action to take* — with zero tutorials or hidden gestures.
- **Plain Human Language Only:**
  - **Ban internal jargon in UI:** Never show `"401 Unauthorized"`, `"Invalid payload"`, `"Sync conflict"`, `"Null reference"`, `"Configure workspace entity"`, or `"Retry mutation"`.
  - **Write like a helpful human:** `"Sign in again to continue"`, `"Couldn't save right now — your draft is safe. Try again."`, `"No internet connection — changes will save when you're back online."`
- **Human Ergonomics & Forgiveness:**
  - Keep primary mobile actions in the natural thumb zone; make actions reversible (**Undo** toast instead of annoying confirmation popups for low-risk edits); reserve destructive confirmation dialogs strictly for irreversible deletion/charges.
  - Zero dark patterns, guilt-tripping copy, trick checkboxes, or surprise paywalls.

---

## 2. Zero Track-Breaking Friction (Keep Users Moving Smoothly)
Never interrupt or derail a user who is trying to get something done:
- **Value Before Gatekeeping:** Let users experience core value before forcing account registration or long onboarding surveys whenever the product allows.
- **Zero Permission / Popup Storms:** Never ask for notifications, camera, mic, or location on first launch — ask **just-in-time** right when the user triggers the feature that needs it, with one plain sentence explaining why.
- **Never Wipe User Work:** On validation errors, offline drops, or expired sessions, **always preserve everything the user typed or selected** and highlight the exact field inline.
- **Zero Dead Ends:** Every `empty`, `error`, `offline`, and `completed` screen MUST provide one obvious next step back onto the main track.
- **Cognitive Load Cap:** Never present more than **4 competing choices** at a single decision point; progressively disclose advanced options.

---

## 3. Anti-AI Smell Test (Eliminate Every AI-Generated Tell)

### A. Banned AI Copy Clichés (Delete on Sight)
- Never use generic LLM marketing fluff: *"Unlock your potential"*, *"Supercharge your workflow"*, *"Elevate your experience"*, *"Seamless"*, *"Revolutionize"*, *"Delve"*, *"Harness the power of"*, *"Game-changing"*, *"Next-generation"*, *"All-in-one platform"*, or robotic `"Great! I've updated..."` phrasing inside product UI.
- Replace vague buzzwords with concrete facts: what the button does, what the user gets, in plain everyday words.

### B. Banned AI Visual & Layout Tells
- Purple/indigo-to-cyan SaaS gradients, glowing dark-mode neon blobs, floating decorative glass panels.
- Generic 3-column feature grids with identical circular-badge icons and 2-line captions.
- Fake metrics (`"99.9% satisfaction"`), fake testimonials, fake logo walls, fake sparklines standing in for real content.
- Nested cards (card inside card), tracked ALL-CAPS eyebrow kickers, one-sided accent bars on rounded boxes, emoji standing in for real icons.

### C. Banned AI Code Tells
- Dead/stub buttons (`onClick={() => console.log('TODO')}`), fake hardcoded mock arrays left in production screens, unused wrapper abstractions, over-commented obvious lines (`// set loading to true`), and copy-pasted components with tiny color tweaks.

---

## 4. Zero-Sloppy Design System Governance
A sloppy design system makes an app look stitched together by 5 different people. Enforce strict single-source rules:
1. **One Token Source (Zero Magic Numbers):** Every color, spacing value, font size, radius, and shadow comes from declared tokens (`primitive → semantic → component`). Never hardcode `#3B82F6`, `13px`, or ad-hoc font weights inside screens.
2. **One Spacing Rhythm:** Stick to a single `4/8pt` scale (`4, 8, 12, 16, 24, 32, 48`) — tighter inside groups, wider between sections, **more space above a heading than below it**.
3. **One Type Ramp:** Max **1 display voice + 1 body voice** (or platform native ramp), **3–4 sizes**, **2–3 weights**, `tabular-nums` on every number/timer/price.
4. **One Icon Family:** Never mix SF Symbols, Material Icons, FontAwesome, custom SVGs, and emojis on the same screen. One consistent stroke weight and optical size.
5. **One Elevation & Radius System:** Pick **either** clean borders **or** soft offset shadows — never stack both on the same card. Use consistent radius tiers (`control`, `card`, `sheet`, `pill`) with continuous/squircle corners on mobile.
6. **Complete Component State Matrix:** Every shared button, input, row, and card MUST ship with `default`, `hover/pressed`, `focus-visible`, `disabled`, `loading`, and `error` states verified in **Light + Dark** and **Dynamic Type AX5 / 200% zoom**.
