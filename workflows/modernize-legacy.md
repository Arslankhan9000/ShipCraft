# Workflow: Legacy System Modernization

> **Operating Mode:** Mode B (Improve Existing Product)  
> **Core Rule:** Preserve working user value. Never default to a big-bang rewrite when incremental modernization is safer and cheaper.

## Execution Steps

1. **Architecture & Dependency Discovery (`skills/existing-product-audit` + `skills/legacy-modernization`):**
   - Trace real execution paths, module coupling, EOL/vulnerable dependencies, implicit data contracts, and deployment pipelines.
2. **Baseline & Risk Assessment (`templates/modernization/baseline-quality-report.md`):**
   - Record current 13-dimension baseline and establish characterization tests covering critical existing behavior before changing production code.
3. **Component Disposition Matrix (`templates/modernization/modernization-roadmap.md`):**
   - Classify every major subsystem as **Keep**, **Improve**, **Refactor**, **Replace**, or **Remove** with explicit migration risk, compatibility plan, and expected benefit.
   - **Hard Gate:** Obtain explicit user approval before any breaking API/schema migration or component replacement.
4. **Incremental Migration (Strangler-Fig / Expand-and-Contract):**
   - Migrate one bounded vertical slice at a time behind feature flags where appropriate; maintain backward compatibility and explicit rollback steps.
5. **Compatibility, Regression & Before/After Verification:**
   - Run characterization, integration, contract, security, and performance tests after each wave; update current-state architecture docs and `.shipcraft-state.md`.
