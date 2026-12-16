# ShipCraft Measured Benchmark Report

- **Date:** 2026-12-16
- **Runtime:** Node v22.23.5
- **Evidence Standard:** Every number below is **Measured** by `node scripts/run-benchmarks.mjs`. Multi-model LLM A/B evaluation scores (Claude / Gemini / Codex / local 14B–32B) remain **Unmeasured** until executed with live model API keys (never fabricated).

## 1. Progressive Disclosure & Tier-1 Context Efficiency (Measured)
| Metric | Measured Value | Target |
|---|---:|---|
| Canonical Skills | 25 | 20–25 focused skills |
| Max `SKILL.md` Lines | 55 | <= 150 lines |
| Total Tier-1 Discovery Footprint | ~2709 tokens (10836 chars) | < 3,000 tokens |
| Duplicated Hidden Skill Trees | 0 | 0 |

## 2. Mode D Skill Auditor Detection Benchmark (Measured)
| Target | Static Score | Findings Caught |
|---|---:|---:|
| ShipCraft v2.4.0 (`.`) | **100/100** | 0 |
| `benchmarks/fixtures/weak-skill` | **37/100** | 6 (frontmatter, negative triggers, exit criteria, vague fluff, broken link) |

## 3. Mode B/C Craft & Security Scanner Benchmark (Measured)
| Fixture | Files Scanned | P0 Findings Caught | Detected IDs |
|---|---:|---:|---|
| `benchmarks/fixtures/flawed-api-app` | 1 | 2 | `SEC-SECRET`, `SEC-SQLI` |

## 4. Equivalent-Workload Performance Benchmark (Measured — `findDuplicateEmails`, N=5000)
| Implementation | Time (ms) | Exact Output Match | Speedup |
|---|---:|---|---:|
| Baseline `flawed-api-app` ($O(n^2)$) | 205.42 ms | — | 1.0× |
| Optimized `Set` ($O(n)$) | 2.45 ms | Yes | **83.7×** |

## 5. Multi-Model LLM A/B Runs (Honest Status)
- **Status:** `Not yet executed` — run the 10 scenarios in `benchmarks/skill-quality/scenarios.json` across your target LLM harness (baseline vs. ShipCraft) and append verified results here.
