# Human-Grade Code Craft & Clean Project Directory Rules

> **Goal:** Code must read like it was written by a disciplined senior human engineer — concise, idiomatic, cleanly organized, and zero AI bloat.

---

## 1. Concise, Human-Written Code Rules (Eliminate AI Bloat)
1. **Hard Size Discipline:**
   - Keep functions short and single-purpose (**target `<= 30–40 lines`**; split only when a real cohesive sub-task exists, never into 2-line pass-through wrappers).
   - Keep source files focused (**target `<= 250–300 lines`**); split giant screens/god-classes along clear UI/ViewModel/domain boundaries.
   - Keep nesting depth **`<= 3`** using **early returns / guard clauses** instead of pyramid `if/else` ladders.
2. **Zero Unnecessary Abstraction:**
   - **Rule of Three:** Do not create generic factories, abstract base classes, or shared helpers for something used once. Duplicate 3 lines cleanly rather than inventing a brittle leaky abstraction.
   - Delete dead code, unused imports, unused parameters, commented-out blocks, and speculative `"for future use"` config flags.
3. **Human Commenting Standard:**
   - **Never narrate the obvious:** Delete comments like `// Fetch user`, `// Increment counter`, `// Return result`, or decorative ASCII banners (`// ===== HELPERS =====`).
   - **Comment ONLY `WHY`:** Non-obvious business rules, edge-case invariants, platform workarounds, or concurrency/locking guarantees.
4. **Validate at Boundaries, Stay Clean Inside:**
   - Parse and validate untrusted inputs once at the boundary (HTTP handler, form submit, external API response, file read). Do not scatter redundant null checks and empty `try/catch` blocks throughout trusted internal code.
5. **Match the Repo's Native Style 100%:**
   - Before creating a single file, read 2–3 neighboring files in the repo and match their exact naming (`PascalCase` / `kebab-case` / `camelCase`), export style, error pattern, and folder layout. Never introduce a second competing convention.

---

## 2. Clean, Idiomatic Project Directory Conventions

**Universal Rules:**
- **Ban dumping-ground folders/files:** Never create catch-all `misc/`, `temp/`, `stuff/`, or 1,000-line `utils.ts` / `helpers.kt` files. Group by **feature/domain** first, with small shared primitives in `design-system/` or `core/`.
- **Strict Layer Separation:** UI/Views never run raw SQL or direct HTTP parsing; domain/ViewModel logic has zero UI-framework imports so it stays unit-testable.

### Recommended Clean Layouts by Stack
- **Compose Multiplatform (KMP / CMP):**
  ```text
  shared/src/
    commonMain/kotlin/<pkg>/
      core/         # domain models, networking, storage, result types
      features/     # <feature>/{ui, viewmodel, data}
      designsystem/ # tokens, theme, reusable components
    androidMain/    # expect/actual Android native bindings
    iosMain/        # expect/actual iOS native bindings
    commonTest/     # unit tests for every ViewModel & domain rule
  ```
- **iOS Native (SwiftUI):** `App/` (entry, DI), `DesignSystem/` (tokens, components), `Features/<Feature>/` (`View`, `ViewModel`, `Components`), `Services/` (API, Keychain, Persistence), `Tests/`.
- **Android Native (Jetpack Compose):** `app/` (entry, nav), `core/designsystem/`, `core/data/`, `feature/<name>/` (`Screen`, `ViewModel`, `UiState`), `test/` & `androidTest/`.
- **Expo / React Native:** `app/` (Expo Router routes only — keep route files thin!), `features/<name>/` (`screens`, `components`, `hooks`, `api`), `components/ui/` (design-system primitives), `theme/` (tokens), `lib/` (typed clients).
- **Web (Next.js / React / Vue / Svelte):** `src/app/` (thin routes), `src/features/<domain>/`, `src/components/ui/` (primitives), `src/lib/` (config, clients), `tests/`.
- **Backend (TypeScript / Go / Python / Rust):** `cmd/` or `src/index` (thin entrypoint), `internal/` or `src/modules/<domain>/` (`handler`/`routes`, `service`/`domain`, `repository`), `migrations/`, `tests/`.
