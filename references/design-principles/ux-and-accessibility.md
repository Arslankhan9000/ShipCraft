# UX Architecture, State Completeness & Accessibility Checklist

## 1. Mandatory Screen State Matrix
Every data-driven screen in `docs/09-screen-inventory.md` must specify and implement all applicable states:
- **Default / Populated:** Clear hierarchy, primary action obvious, scannable typography.
- **Loading:** Layout-matched skeleton or inline spinner (prevent layout shift / CLS).
- **Empty (First-Run vs. Zero-Search-Results):** Explain *why* it's empty and give a single clear CTA (e.g., "Create your first project" or "Clear filters").
- **Error (Recoverable vs. Fatal):** Plain-language explanation of what failed + actionable retry/support button (never raw HTTP 500 JSON).
- **Offline / Degraded:** Non-intrusive connectivity banner, preserve user input locally, queue or retry safely when reconnected.
- **Permission Denied / Unauthenticated:** Clear explanation of required access and path to sign in or request permission.

## 2. WCAG 2.2 AA Accessibility Minimums
- **Contrast:** >= 4.5:1 for normal text (< 18pt / 14pt bold); >= 3:1 for large text, icons, and form input borders.
- **Color Independence:** Never convey status/errors by color alone — pair with text labels or icons.
- **Forms:** Explicit `<label>` bound to every input, descriptive inline error messages linked via `aria-describedby`, preserve user-typed values on validation failure.
- **Media & Alternatives:** Meaningful `alt` text for informative images; `alt=""` for decorative images; captions/transcripts for video/audio.
- **Zoom & Reflow:** Usable at 200% browser zoom without losing content or functionality.

## 3. Anti-Slop Visual Audit Questions
1. If I hide the logo, does this look like a real product designed for *this* audience, or a generic AI template?
2. Does every card, badge, icon, and gradient serve a user decision — or can 30% of visual noise be deleted?
3. Can a brand-new user tell what to do within 5 seconds of landing on the screen?
