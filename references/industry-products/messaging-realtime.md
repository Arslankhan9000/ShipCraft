# Industry Reference: Messaging & Real-Time Communication

> **Products Covered (4):** WhatsApp, Slack, Discord, Telegram  
> **Use When Building:** Chat apps, team collaboration, customer messaging, or real-time voice/presence systems.

---

## 1. WhatsApp
- **Observable UX Patterns:** Radical simplicity, instant local-first message rendering (SQLite on device), clear delivery/read receipts (`sent`, `delivered`, `read`), works reliably on 2G/flaky networks, default end-to-end encryption (Signal Protocol).
- **Publicly Documented Engineering (WhatsApp / Meta Engineering):**
  - Famously ran massive concurrent persistent connections per server using **Erlang/BEAM** (lightweight actor processes, fault-tolerant supervision trees, hot code upgrades) and FreeBSD tuning.
  - Store-and-forward server model: messages are queued only until delivered to recipient devices, minimizing server storage liability.
- **Reusable Decision Lesson:** Local-first persistence on the client + idempotent message IDs + explicit delivery state machines are the foundation of trustworthy messaging.

## 2. Slack
- **Observable UX Patterns:** Channel + thread hierarchy, keyboard-first quick switcher (`Cmd+K`), unread markers synced across devices, rich app/webhook integrations, instant search across workspace history.
- **Publicly Documented Engineering (Slack Engineering Blog):**
  - **Vitess (MySQL)** for workspace-sharded relational data, **Flannel** (edge cache layer sitting between clients and backend WebSocket servers to hydrate channel/user metadata and reduce thundering herds on reconnect).
  - Job queues for async notifications, unfurling links, and search indexing.
- **Reusable Decision Lesson:** Plan for **reconnection storms** (jittered exponential backoff + edge metadata caching) whenever maintaining persistent WebSocket connections.

## 3. Discord
- **Observable UX Patterns:** Low-latency voice + persistent text channels, role-based granular permissions, smooth scrolling through millions of messages, instant presence indicators.
- **Publicly Documented Engineering (Discord Engineering Blog):**
  - Migrated message storage from MongoDB → Cassandra → **ScyllaDB** (with Rust data services coalescing identical concurrent reads via request collapsing) to eliminate GC pauses and tail-latency spikes.
  - Uses **Elixir** for real-time gateway fan-out and **Rust** for latency-sensitive hot paths (read states, voice/media routing).
- **Reusable Decision Lesson:** Profile tail latency (p99) and request-coalesce hot reads before over-provisioning database clusters; pick memory-predictable runtimes for extreme-fanout hot paths.

## 4. Telegram
- **Observable UX Patterns:** Fast cloud-synced multi-device history, silky 60/120fps native mobile clients, rich bot API, resumable large file uploads/downloads.
- **Publicly Documented Engineering (Telegram Core Docs / MTProto):**
  - Custom binary protocol (**MTProto**) over persistent connections, aggressive client-side caching, and native C++/Swift/Kotlin UI rendering (avoiding heavy abstraction layers on mobile).
- **Reusable Decision Lesson:** Resumable chunked media transfers and native list virtualization make heavy-media messaging apps feel effortlessly fast.
