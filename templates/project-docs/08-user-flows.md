# 08 — User Flows & Screen Inventory

## Core User Flows (Mermaid)
```mermaid
flowchart TD
    Start["Entry Point"] --> Auth{"Authenticated?"}
    Auth -->|No| Onboard["Onboarding / Sign-In"]
    Auth -->|Yes| Home["Primary Workspace"]
    Onboard --> Home
    Home --> Action["Core Value Action"]
    Action -->|Success| Saved["Confirmation + Updated State"]
    Action -->|Validation Error| InlineErr["Inline Field Error (Input Preserved)"]
    Action -->|Network/Server Error| Retry["Recoverable Error + Retry"]
```

## Screen Inventory (`09-screen-inventory.md` Summary)
| Screen ID | Name | Primary Purpose | Entry Points | Required States (`default`, `loading`, `empty`, `error`, `offline`) |
|---|---|---|---|---|
| `SCR-001` | `<Name>` | `<Single clear job>` | `<Routes>` | `<Specify exact copy/CTA for each state>` |
