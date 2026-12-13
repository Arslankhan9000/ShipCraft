# Industry Reference: AI-Native Applications & Developer Agents

> **Products Covered (5):** ChatGPT, Perplexity, Cursor, Midjourney, Claude  
> **Use When Building:** AI assistants, RAG/search apps, generative creative tools, or agentic workflows.

---

## 1. ChatGPT
- **Observable UX Patterns:** Token-by-token streaming responses (minimizing perceived latency), clear stop/regenerate/edit controls, multimodal composer (text, voice, files, images), persistent thread history + memory controls, Canvas/side-by-side editing for structured artifacts.
- **Publicly Documented Engineering (OpenAI Engineering):**
  - Server-Sent Events (SSE) / WebSocket streaming, strict rate-limiting and safety moderation pipelines, sandboxed code-interpreter containers, and structured tool-calling schemas.
- **Reusable Decision Lesson:** Stream long LLM outputs immediately, provide instant cancel/retry controls, and move complex edits out of pure chat bubbles into dedicated structured panes.

## 2. Perplexity
- **Observable UX Patterns:** Answer-first synthesis with inline clickable numbered citations, visible source cards, transparent step-by-step search progress ("Searching → Reading 8 sources"), and relevant follow-up questions.
- **Publicly Documented Engineering (Public Architecture Talks):**
  - Low-latency hybrid retrieval (web search + reranking + chunk extraction) paired with grounded LLM generation and aggressive caching for popular queries.
- **Reusable Decision Lesson:** Trust in AI research products comes from **verifiable inline citations** and transparent sourcing — never opaque unsourced claims.

## 3. Cursor
- **Observable UX Patterns:** Tab-autocomplete inline ghost text, targeted Cmd+K inline diff edits, multi-file agentic Composer with clear accept/reject diff review, `@` context pinning (files, docs, symbols), and modular `.cursor/rules/`.
- **Publicly Documented Engineering (Cursor Blog):**
  - Fast speculative edits / diff-apply models, Merkle-tree incremental codebase indexing for semantic search without re-uploading unchanged files, and local privacy mode.
- **Reusable Decision Lesson:** Keep humans in control of AI mutations with crisp **diff previews, granular accept/reject controls, and explicit context visibility**.

## 4. Midjourney
- **Observable UX Patterns:** Progressive low-res-to-high-res image rendering (visual feedback during slow generation), 4-variation grid encouraging rapid exploration, simple upscale/vary controls, strong aesthetic defaults.
- **Publicly Documented Engineering (Public Docs/Talks):**
  - Asynchronous GPU job queues with priority/fast-vs-relaxed tiers, progressive intermediate previews streamed to clients, and CDN asset caching.
- **Reusable Decision Lesson:** For slow async AI jobs, show progressive intermediate output and give users fast branching variations instead of forcing them to start over from scratch.

## 5. Claude (Anthropic)
- **Observable UX Patterns:** Interactive **Artifacts** side-pane rendering live code/diagrams/documents alongside chat, Projects for persistent shared context, clear thinking/tool-use transparency, and `CLAUDE.md` / `SKILL.md` progressive-disclosure agent workflows.
- **Publicly Documented Engineering (Anthropic Engineering Blog):**
  - Published **Model Context Protocol (MCP)** for standardized tool integration and **Agent Skills (`SKILL.md`)** for 3-tier progressive disclosure; emphasizes eval-driven prompt/agent engineering and Constitutional AI safety.
- **Reusable Decision Lesson:** Use progressive disclosure and structured evals when building agentic systems; pair conversational interfaces with interactive artifact previews for complex outputs.
