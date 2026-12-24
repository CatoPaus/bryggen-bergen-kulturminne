# Bryggen in Bergen — UNESCO World Heritage Knowledge & Model Specialization Studio (`nb-NO`)

> ### 🌐 Live Interactive Deployment
> - **🚀 Interactive A2UI v1.0 Knowledge Studio (Visuals + Audio + Quizzes + PDF Verifier):** [https://catopaus.github.io/bryggen-bergen-kulturminne/](https://catopaus.github.io/bryggen-bergen-kulturminne/)
> - **🕸️ OKF v0.3 Compounding Provenance Graph (`6` Concepts · `62` Citations):** [https://catopaus.github.io/bryggen-bergen-kulturminne/viz.html](https://catopaus.github.io/bryggen-bergen-kulturminne/viz.html)
> - **⚖️ Specialized Gemma 4 QLoRA Evaluation Studio (`Macro-F1: 0.1829 → 1.0000`):** [https://catopaus.github.io/bryggen-bergen-kulturminne/specializer.html](https://catopaus.github.io/bryggen-bergen-kulturminne/specializer.html)
> - **📦 Portable OKF v0.3 Bundle (Any AI Agent / Crawler):** [`llms.txt`](https://catopaus.github.io/bryggen-bergen-kulturminne/llms.txt) · [`bundle/CONTEXT.md`](https://catopaus.github.io/bryggen-bergen-kulturminne/bundle/CONTEXT.md) · [`bundle/index.md`](https://catopaus.github.io/bryggen-bergen-kulturminne/bundle/index.md)
> - **🧬 Portfolio & Architecture Overview:** [`CatoPaus/open-knowledge-studio`](https://github.com/CatoPaus/open-knowledge-studio) (`ICM` · `OKF v0.3` · `A2UI v1.0`)

Autonomous **OKF v0.3 + A2UI v1.0** cultural heritage, urban hydrogeology, fire-safety, and statutory governance showcase covering **Bryggen in Bergen** (UNESCO World Heritage Criterion `(iii)`, *Kulturminneloven* §§ 3, 4, 8 & 15a, *Plan- og bygningsloven*, *NGU GRANADA* anaerobic cultural-deposit groundwater monitoring, *NS-EN 1717* fire-sprinkler backflow protection, and procedural restoration).

---

## Contents of This Portable Showcase Bundle

This repository contains **only open-standard, vendor-neutral output artifacts** (zero engine source code, zero runtime dependencies, zero proprietary viewer lock-in):

| Path | Standard | Purpose |
| :--- | :--- | :--- |
| `workspace/bundle/a2ui.html` | **A2UI v1.0** | Self-contained offline Multimodal Knowledge Studio (`16:9` visuals, locked `nb-NO` studio narration, architecture diagrams, checklists, quizzes & inline PDF source verifier) |
| `workspace/bundle/viz.html` | **OKF v0.3** | Interactive Cytoscape.js knowledge & citation provenance graph (`6` concepts, `52` unique primary URLs, `62` citations) |
| `workspace/bundle/llms.txt` | **llmstxt.org** | Crawler- & LLM-ready index for zero-lock-in ingestion by any AI agent or IDE |
| `workspace/bundle/CONTEXT.md` | **ICM + OKF v0.3** | Progressive-disclosure routing table & consumer provenance rules for downstream AI agents |
| `workspace/bundle/index.md` | **OKF v0.3** | Canonical Knowledge Bundle concept & primary-registry reference catalog |
| `workspace/bundle/research/` | **OKF v0.3** | Human-reviewed regulatory & technical synthesis (`bryggen-i-bergen-rettslig-vern-unesco.md`, `47` primary sources) |
| `workspace/bundle/references/` | **OKF v0.3** | SHA-256-stamped primary open-data records (*Kulturminneloven*, *Plan- og bygningsloven*, *NGU GRANADA*, *Riksantikvaren Askeladden WFS*, *Brreg & Kartverket LiDAR DTM1/DOM1*) |
| `workspace/specializer/` | **A2UI v1.0 + OKF v0.3** | Promoted domain model specialization audit Studio (`a2ui.html`), `human-reviewed` `specialized_model_card.md`, and `llms.txt` (`google/gemma-4-e4b-it` 4-bit QLoRA grounded in the locked `OKF v0.3` bundle: unseen holdout `Macro-F1` `0.1829 → 1.0000`, 95% bootstrap $\Delta$-CI `[+0.5839, +0.8917]`) |
| `SPEC.md` | **OKF v0.3** | Vendored Open Knowledge Format v0.3 specification |

---

## Epistemic Chain of Custody — Five "Zero Silent Invention" Gates

1. **Pre-Synthesis Primary-Registry & Open-Data Hydration:** Statutory archives (Lovdata NLOD 2.0), legal-entity registries (Brønnøysundregistrene), hydrogeological borehole feeds (NGU GRANADA OGC API), cultural-heritage WFS layers (Riksantikvaren / Geonorge), and LiDAR elevation endpoints (Kartverket DTM1/DOM1) are queried directly and stamped with normalized `SHA-256` digests.
2. **Algorithmic Provenance, Liveness & Supersession Auditing:** Every claim binds to a live `HTTP 2xx` source audited for publisher provenance, link rot, `last_modified` metadata, and historical-archive supersession.
3. **Explicit Conflict Quarantine & Human Sign-Off (`human-reviewed`):** Discrepancies between primary sources and unpublished site items are quarantined for explicit human adjudication rather than averaged or guessed.
4. **Cross-Modal Schema, Visual & Prosody Locks:** Downstream synthesis runs inside a web-sealed schema bound strictly to verified sources; visuals pass multimodal embedded-text QA; and numbers, dates, and statutory sections compile deterministically for verbatim 1:1 read-along narration.
5. **Cryptographic Drift & Leak-Free Model Specialization (`stale_after` + `SHA-256`):** Machine-readable freshness boundaries and content digests lock upstream regulatory rules across both human knowledge studios and leak-free domain model specialization.

See the full architecture overview and live showcase portfolio at [`CatoPaus/open-knowledge-studio`](https://github.com/CatoPaus/open-knowledge-studio).
