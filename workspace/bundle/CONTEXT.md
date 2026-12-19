# Bryggen i Bergen: Kulturminnevern, UNESCO verdensarvforvaltning, grunnvannssikring og brannsikring — Portable OKF v0.3 + ICM Routing Map (`CONTEXT.md`)

> Helhetlig faglig og rettslig oversikt over verdensarvforvaltningen, fredningsregimet etter kulturminneloven, ansvarsdelingen, grunnvanns- og klimatilpasningstiltakene samt brannsikringen ved Bryggen i Bergen.

Portable, vendor-neutral **Open Knowledge Format (`OKF v0.3`, `okf_version: "0.3"`)** bundle (4 concepts: 1 `human-reviewed`, 3 `machine-confirmed`, 64 cited source entry/entries · License: `Apache-2.0`). Consumable by **any** AI agent, LLM, IDE, or RAG pipeline (Gemini, Claude, ChatGPT, Grok, Cursor, local Gemma/Llama, or deterministic code) with **zero runtime dependencies**.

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
| [Lov om kulturminner [kulturminneloven]](references/lovdata-kulturminneloven.md) | `Reference` | `stable` | `machine-confirmed` (`bryggen-open-data-sync/1.0`) | fresh (until `2027-03-18T06:44:55Z`) | 1 |
| [Riksantikvaren OGC API – Freda bygninger og brannsmitteområder ved Bryggen i Bergen](references/riksantikvaren-bryggen-freda-bygninger.md) | `Reference` | `stable` | `machine-confirmed` (`bryggen-open-data-sync/1.0`) | fresh (until `2027-02-16T06:44:55Z`) | 2 |
| [Stiftelsen Bryggen, Bryggens Museum og stedfesting/høydedata for Bryggen i Bergen](references/stiftelsen-bryggen-og-sted.md) | `Reference` | `stable` | `machine-confirmed` (`bryggen-open-data-sync/1.0`) | fresh (until `2027-02-16T06:44:56Z`) | 5 |
| [Bryggen i Bergen: Kulturminnevern, UNESCO verdensarvforvaltning, grunnvannssikring og brannsikring](research/bryggen-i-bergen-kulturminnevern-unesco.md) | `Regulatory Guide` | `stable` | `human-reviewed` (`human:Cato-Paus-Skrede`) | fresh (until `2027-01-17T06:55:53Z`) | 56 |

---

## Bundle Entrypoints & Surfaces

* [`index.md`](index.md) — Official OKF v0.3 progressive-disclosure directory index (`okf_version: "0.3"`).
* [`llms.txt`](llms.txt) — Standard `llms.txt` machine-readable index for web crawlers and external LLMs.
* [`log.md`](log.md) — Chronological OKF v0.3 bundle audit log (`## YYYY-MM-DD`).
* [`a2ui.html`](a2ui.html) — Self-contained offline A2UI v1.0 interactive Studio surface.
* [`viz.html`](viz.html) — Self-contained offline Cytoscape.js OKF v0.3 provenance graph explorer.
