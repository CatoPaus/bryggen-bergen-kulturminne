---
okf_version: "0.3"
id: "specialization-bryggen-gemma4-e4b-lora"
type: "SpecializationCard"
kind: "SpecializationCard"
title: "OKS x Model Specializer 2.0 — bryggen-gemma4-e4b-lora"
trust_tier: "human-reviewed"
stale_after: "2027-03-22T13:02:10Z"
generated:
  by: "agent:oks-model-specializer-v2"
  at: "2026-12-22T20:03:35.395Z"
verified:
  - by: "human:Cato-Paus-Skrede"
    at: "2026-12-22T20:10:13.567Z"
x-okstudio-visibility: "private"
x-okstudio-promotion-state: "promoted"
x-okstudio-baseline-retained: false
x-okstudio-content-sha256: "79636b21f417c531676c4785add75b46a9aac25f152e7ca0fdd9d469c9df25aa"
x-okstudio-upstream-clean: true
---
# Specialized Model & Contract Card — `bryggen-gemma4-e4b-lora`

## 1. Specialization Summary
- **Run ID:** `bryggen-gemma4-e4b-lora`
- **Pathway:** `sft`
- **Target Model:** `google/gemma-4-e4b-it`
- **Primary Metric:** `macro_f1`
- **Promotion Lifecycle State:** `promoted` (approved by `human:Cato-Paus-Skrede` at `2026-12-22T20:10:13.567Z`)
- **Visibility Lock:** `private` (PII detected: `true`, host inline PII clean: `true`)

## 2. Holdout Empirical Receipt (`Delta = max(0, M_opt - M_base)`)
- **Holdout Split (`test.jsonl`) SHA-256:** `42da5f10db2673449bd92e58bc55744c90d878db90d379c0a60e0e3bc219e33a`
- **Evaluated Holdout Instances:** `37`
- **Untuned Baseline ($M_{\text{base}}$):** `0.182857`
- **Specialized Candidate ($M_{\text{opt}}$):** `1` (95% CI: `[0.8, 1]`)
- **Paired Bootstrap $\Delta$-CI (2,000 draws):** `[0.583927, 0.891667]`
- **Effective Uplift ($\Delta_{\text{eff}}$):** `+0.817143` (`baselineRetained: false`)
- **Statistical Variance Caveat:** Small holdout sample ($N_{\text{test}} < 100$ or minority class $< 30$) carries elevated statistical variance; re-validate on expanded cohorts before autonomous high-stakes deployment.

## 3. Data Hygiene & Partition Provenance
- **Source Dataset Rows:** `305` (exact duplicates removed: `4`, conflicting-label rows quarantined: `0`, unlabeled rows dropped: `1`)
- **Group Disjointness Key:** `eiendom_aktor_gruppe` (`maxCrossSplitGroupOverlap = 0`)
- **Partition Counts (`seed=42`):** `train=214`, `validation=49`, `test=37`

## 4. Specialized Prompt / Adapter Artifact
- **Execution State:** `completed`
- **Adapter / Bundle Path:** `workspace/runs/bryggen-gemma4-e4b-lora/stages/07_optimize/output/colab_job/adapter_bundle.tar.gz`

## 5. Upstream OKF v0.3 Regulatory & Knowledge Drift Locks
- **Drift Status:** `CLEAN` (8 locked concepts)
- `index` (`references/index.md`) — sha256: `ff9f37e9c52aedb5d200f60ddf6533a9eae97ac3d14da08f919d7f336939eaf8`
- `kulturminneloven` (`references/kulturminneloven.md`) — sha256: `edf2249b13d0dc88dc103da50006cee17244d3e37f292bb2647b7aac23c273a5`, stale_after: `2027-06-20T13:02:10Z`
- `ngu-granada-bryggen-grunnvann` (`references/ngu-granada-bryggen-grunnvann.md`) — sha256: `c037656a3752d0f26a6ba96a453a5b9f18aacdca7a7ff546f9e8c516829279d4`, stale_after: `2027-03-22T13:02:10Z`
- `plan-og-bygningsloven-vern` (`references/plan-og-bygningsloven-vern.md`) — sha256: `dcf92d2ac8c0389bc3689b5815adf722ff3cc33138ab3b1e19222d22e267e4be`, stale_after: `2027-06-20T13:02:10Z`
- `riksantikvaren-bryggen-fredning` (`references/riksantikvaren-bryggen-fredning.md`) — sha256: `fea444a42e5fd7d5d62ff525bb1471128da76cc5315a68291378ebfd76f15ce9`, stale_after: `2027-03-22T13:02:10Z`
- `stiftelsen-bryggen-matrikkel-lidar` (`references/stiftelsen-bryggen-matrikkel-lidar.md`) — sha256: `8cc09741b113e7b3db96fd022f0c5899ee3f14d8d90f51c8c30a73155934d2d1`, stale_after: `2027-03-22T13:02:10Z`
- `bryggen-i-bergen-rettslig-vern-unesco` (`research/bryggen-i-bergen-rettslig-vern-unesco.md`) — sha256: `317edabaffc0c4409eb043c66a433b4ae6833ab218934552cf8a7cc588cb56c2`, stale_after: `2027-06-20T00:00:00Z`
- `index` (`research/index.md`) — sha256: `e2f33de7074bba5e98930b37aaa328040e79078b68a84fc1c7ac2b0dcf93fc3b`

## 6. Compute & Token Cost Ledger
- **Total Estimated API + Compute Cost:** `$0.723846` (`1.4651 Colab CU`)
