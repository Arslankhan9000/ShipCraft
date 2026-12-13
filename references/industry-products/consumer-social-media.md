# Industry Reference: Consumer Social & Content Networks

> **Products Covered (5):** Instagram, TikTok, X, Reddit, Facebook  
> **Use When Building:** Social feeds, creator platforms, community forums, short-form media, or UGC discovery products.  
> **Epistemic Note:** Engineering details below reflect publicly published blogs, talks, and official docs; private proprietary ranking weights and internal services are not assumed.

---

## 1. Instagram
- **Observable UX Patterns:** Zero-friction camera/media capture, instant optimistic likes/saves, media-first visual hierarchy, clear tab-bar navigation, aggressive image/video pre-fetching so scrolling feels instantaneous.
- **Publicly Documented Engineering (Meta Engineering Blog):**
  - Started as a famously lean **Django + PostgreSQL** stack with smart sharding (logical shards mapped across physical Postgres nodes) and custom 64-bit time-sortable IDs.
  - Heavy use of **Memcached / TAO-style social graph caching** and CDN edge media optimization (adaptive image formats and resolutions per viewport).
- **Reusable Decision Lesson:** Do not abandon a relational monolith early; clean logical sharding + aggressive read caching + optimistic UI scale astonishingly far.

## 2. TikTok
- **Observable UX Patterns:** Full-screen immediate playback (zero home-screen chrome before value), vertical swipe gesture, rapid implicit-signal feedback loop (watch time, re-watches, skips) rather than heavy upfront onboarding forms.
- **Publicly Documented Engineering (ByteDance / Monolith papers):**
  - Published research (e.g., *Monolith* real-time recommendation architecture) emphasizes collisionless embedding tables and near-real-time online feature updates so feeds adapt within minutes of user interaction.
  - Pre-loading next video segments and adaptive bitrate streaming keep start-up latency imperceptible.
- **Reusable Decision Lesson:** Deliver core value on screen 1; measure implicit behavioral signals alongside explicit likes; pre-fetch the next item in linear media feeds.

## 3. X (formerly Twitter)
- **Observable UX Patterns:** Ultra-fast chronological/ranked micro-posting, threaded conversations, lightweight inline engagement, strict character/media composer ergonomics.
- **Publicly Documented Engineering (Twitter/X Engineering Blog & open-sourced components):**
  - Classic **hybrid fan-out architecture**: fan-out-on-write (pushing posts to follower timeline caches) for ordinary accounts, combined with fan-out-on-read (merge at read time) for high-follower celebrity accounts to avoid write storms.
  - **Snowflake** 64-bit distributed time-sortable IDs; Redis-backed timeline caches; strict rate-limiting and abuse pipelines.
- **Reusable Decision Lesson:** Separate write-heavy celebrity/hotspot paths from normal fan-out paths; use time-sortable IDs for cursor pagination.

## 4. Reddit
- **Observable UX Patterns:** Community-scoped information architecture (subreddits), nested comment trees with collapse/sort controls, transparent upvote/downvote curation, volunteer moderation tooling.
- **Publicly Documented Engineering (Reddit Engineering Blog):**
  - Evolved from Python monolith toward service-oriented Go/Python backends, GraphQL federation for unified client data fetching, and Cassandra/PostgreSQL/Redis storage tiers depending on consistency vs. write throughput.
  - Heavy investment in **community moderation queues, AutoModerator rules, and trust-and-safety rate limits**.
- **Reusable Decision Lesson:** Any UGC community product fails without first-class moderation, reporting, rate-limiting, and spam controls built into v1.

## 5. Facebook
- **Observable UX Patterns:** Multi-format social graph (feed, groups, marketplace, events), resilient offline/low-bandwidth mobile experience (Facebook Lite patterns), granular audience/privacy selectors per post.
- **Publicly Documented Engineering (Meta Engineering):**
  - **TAO** (distributed read-optimized social graph cache over sharded MySQL), **GraphQL** (invented to eliminate mobile over-fetching/under-fetching), **React** (declarative UI), and **Relay** (co-located data fragments).
- **Reusable Decision Lesson:** Design API payloads around client screen data needs and cache hot graph reads separately from durable transactional writes.
