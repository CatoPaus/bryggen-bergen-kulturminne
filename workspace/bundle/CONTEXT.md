# Bryggen i Bergen: Rettslig vern, verdensarvforvaltning, brannsikring, grunnvann og restaurering — Portable OKF v0.3 + ICM Routing Map (`CONTEXT.md`)

> Autoritativ fag- og forvaltningsveileder om rettsvern etter kulturminneloven, UNESCOs verdensarvstatus, brannsikring, overvåking av middelalderske kulturlag og prosessuell restaurering på Bryggen i Bergen.

Portable, vendor-neutral **Open Knowledge Format (`OKF v0.3`, `okf_version: "0.3"`)** bundle (3 concepts: 1 `human-reviewed`, 2 `machine-confirmed`, 53 cited source entry/entries · License: `Apache-2.0`). Consumable by **any** AI agent, LLM, IDE, or RAG pipeline (Gemini, Claude, ChatGPT, Grok, Cursor, local Gemma/Llama, or deterministic code) with **zero runtime dependencies**.

---

## Consumer Rules (`OKF v0.3` §§5 & 11.2)

1. **Progressive Disclosure:** Start at [`index.md`](index.md) or [`llms.txt`](llms.txt) and load only the concept files needed for the user query.
2. **Current Lifecycle (`status`):** Treat `stable` (or omitted `status`) concepts as current. Treat `draft`, `deprecated` (follow `superseded_by`), and unknown `status` values as non-current.
3. **Current-Only Trust (`trust_tier`):** Compute trust strictly from `verified[]` events where `verified[].at >= generated.at` (`human:<id>` -> `human-reviewed`; `<producer>/<version>` -> `machine-confirmed`; none or older than `generated.at` -> `unverified`).
4. **Freshness & Verbatim Provenance:** Treat `now >= stale_after` (or unparseable `stale_after`) as stale ("re-check upstream"), and preserve inline `[^source-id]` citations bound to `frontmatter.sources[]`.

---

## Concept Routing Table

| Concept | Type | Status | Trust Tier | Freshness | Sources |
| :--- | :--- | :--- | :--- | :--- | ---: |
| [Lov om kulturminner [kulturminneloven]](references/kulturminneloven.md) | `Reference` | `stable` | `machine-confirmed` (`bryggen-open-data-sync/1.0`) | fresh (until `2027-06-17T12:50:58Z`) | 1 |
| [Stiftelsen Bryggen — Enhetsregisteret og stedsdata (Bredsgården, Bergen)](references/stiftelsen-bryggen-site.md) | `Reference` | `stable` | `machine-confirmed` (`bryggen-open-data-sync/1.0`) | fresh (until `2027-03-19T12:50:59Z`) | 4 |
| [Bryggen i Bergen: Rettslig vern, verdensarvforvaltning, brannsikring, grunnvann og restaurering](research/bryggen-i-bergen-rettslig-vern.md) | `Regulatory Guide` | `stable` | `human-reviewed` (`human:Cato-Paus-Skrede`) | fresh (until `2027-01-18T12:59:17Z`) | 48 |

---

## Bundle Entrypoints & Surfaces

* [`index.md`](index.md) — Official OKF v0.3 progressive-disclosure directory index (`okf_version: "0.3"`).
* [`llms.txt`](llms.txt) — Standard `llms.txt` machine-readable index for web crawlers and external LLMs.
* [`log.md`](log.md) — Chronological OKF v0.3 bundle audit log (`## YYYY-MM-DD`).
* [`a2ui.html`](a2ui.html) — Self-contained offline A2UI v1.0 interactive Studio surface.
* [`viz.html`](viz.html) — Self-contained offline Cytoscape.js OKF v0.3 provenance graph explorer.
