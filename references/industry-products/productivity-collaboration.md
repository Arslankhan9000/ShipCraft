# Industry Reference: Productivity, Design & Collaborative Workspaces

> **Products Covered (5):** Notion, Figma, Linear, Miro, Atlassian Jira  
> **Use When Building:** B2B/prosumer SaaS workspaces, document editors, collaborative canvases, project trackers, or local-first tools.

---

## 1. Notion
- **Observable UX Patterns:** Unified block-based mental model (everything is a composable block), `/` slash command palette, progressive complexity (simple note → linked database → team wiki), clean minimal typography.
- **Publicly Documented Engineering (Notion Engineering Blog):**
  - Sharded **PostgreSQL** storing the unified block tree, **SQLite WASM** in the browser for local client caching and faster page transitions, and async search/permissions indexing.
- **Reusable Decision Lesson:** A single composable primitive (blocks) beats 15 disconnected object types; local client caching transforms web workspace responsiveness.

## 2. Figma
- **Observable UX Patterns:** Multiplayer cursors and zero-conflict real-time co-editing, smooth 60fps zoom/pan canvas in a browser, instant share-by-URL permissions, component/token design systems.
- **Publicly Documented Engineering (Figma Engineering Blog):**
  - C++ 2D rendering engine compiled to **WebAssembly (WASM) + WebGL** for native-speed canvas performance.
  - Real-time multiplayer sync inspired by CRDTs (fractional indexing + server-authoritative last-writer-wins property sync over WebSockets) and horizontally sharded PostgreSQL.
- **Reusable Decision Lesson:** Put heavy spatial/rendering workloads on the right runtime (Canvas/WebGL/WASM) and design explicit conflict-resolution rules for multiplayer state.

## 3. Linear
- **Observable UX Patterns:** Sub-50ms interactions, full keyboard-first navigation (`Cmd+K`, single-key shortcuts), opinionated calm minimal UI (zero visual clutter), instant offline-tolerant editing.
- **Publicly Documented Engineering (Linear Architecture Talks):**
  - **Local-first sync engine**: full relevant workspace graph hydrated into IndexedDB on the client, optimistic local mutations applied immediately, and delta-sync engine reconciling with backend PostgreSQL over GraphQL/WebSockets.
- **Reusable Decision Lesson:** Perceived speed is a primary product feature; optimistic local mutations + delta sync make web SaaS feel like a native desktop app.

## 4. Miro
- **Observable UX Patterns:** Infinite collaborative whiteboard with viewport culling, structured facilitation tools (timers, voting, templates), smooth multiplayer presence.
- **Publicly Documented Engineering (Miro Tech Blog):**
  - Spatial indexing / viewport culling so only visible board objects render, WebSocket room sharding per board, and careful memory management for huge boards.
- **Reusable Decision Lesson:** For unbounded canvases or lists, always implement spatial/viewport virtualization from the start.

## 5. Atlassian Jira
- **Observable UX Patterns:** Highly configurable issue workflows, permissions schemes, deep audit trails, and rich marketplace extensibility (though often criticized in negative reviews for setup complexity and sluggish UI — a key differentiation lesson exploited by Linear).
- **Publicly Documented Engineering (Atlassian Engineering):**
  - Enterprise multi-tenant SaaS on AWS, strict tenant isolation & compliance (SOC2/ISO/data residency), and sandboxed extension platform (Forge).
- **Reusable Decision Lesson:** Study both strengths (enterprise permissions/auditability) and user complaints (configuration bloat/slowness) to find your product wedge.
