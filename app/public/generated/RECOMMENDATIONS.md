# Phase 1 — Analysis Report & Recommendations

**Scope:** Analysis only. No application code, no Phase 2 at-scale task generation. This report consolidates Deliverables #1 (curriculum map), #2 (concept extraction), #4 (estimated task counts & difficulty distribution), and #8 (recommendations), and points to the artifact files produced alongside it.

## Artifacts produced in `generated/`

| File | Deliverable | What it is |
|---|---|---|
| `extraction/lab*.extract.json` | (working data) | Uniform extraction of all 12 notebooks (outputs + embedded images stripped). |
| `curriculum.json` | #1 Curriculum map | Labs, tracks, prerequisite edges, suggested order. |
| `concepts.json` | #2 Concept report | 46 concepts with difficulty, prerequisites, related labs. |
| `schemas/task.schema.json` | #3 JSON schema | Formal task contract (draft 2020-12). |
| `schemas/concept.schema.json`, `schemas/hint.schema.json` | #3 | Concept + progressive-hint contracts. |
| `samples/lab3,4,7,11.tasks.json` | #4–#7 | 5 sample tasks per representative lab (20 total). |
| `UI-WIREFRAMES.md` | (added per request) | ASCII wireframes for all Phase 3 screens. |
| `RECOMMENDATIONS.md` | #8 | This report. |
| `../tools/extract_notebook.py` | (tooling) | Reusable extractor; front-end of the Phase 2 pipeline. |

---

## 1. Corpus analysis — what the notebooks actually contain

All 12 notebooks parsed cleanly. Structure is consistent: an intro, optional **worked examples** (`Code from the lab document (Example N)`), then `## Task N` markdown blocks carrying a real-world scenario, sometimes a `<details>` reference solution, and a (often empty) student answer cell.

| Lab | Cells | Worked examples | Source problems* | Reference solution present? |
|---|---|---|---|---|
| 3  | 94 | 1 | 3 tasks | In `<details>` + worked prose (rich) |
| 4  | 13 | 0 | 4 tasks | **No** — answer cells empty |
| 5  | 24 | 2 | 5 tasks | **No** — answer cells empty |
| 6  | 31 | 1 | 5 tasks | Yes — implementation cells filled |
| 7  | 22 | 3 | 5 tasks | Mostly (4/5 via `<details>`) |
| 8  | 17 | 0 | 5 tasks | Yes (all 5) |
| 9  | 35 | 0 | 4 tasks | Partial (1/4) |
| 10 | 23 | 0 | 6 tasks | Yes (all 6) |
| 11 | 21 | 0 | 6 tasks | **No** — answer cells empty |
| 12 | 23 | 0 | 5 tasks | **No** — answer cells empty |
| 13 | 18 | 0 | 5 tasks | Partial (1/5) |
| 14 | 23 | 0 | 5 tasks | **No** — answer cells empty |

*"Source problems" = distinct worked examples + distinct tasks. The raw extractor counter double-counts Labs 3–6 because each task appears as both a `## Task N` prompt cell and a `Task N Solution` implementation cell; the table above is the de-duplicated count.

### Two findings that shape Phase 2

1. **Lab 10 was 17 MB of embedded base64 images.** The extractor strips both code-cell outputs and markdown data-URIs, dropping the per-lab JSON to ~56 KB. Any Phase 2 pipeline must keep this stripping or the dataset balloons.
2. **Solution availability is uneven.** Labs 4, 5, 11, 12, 14 ship as pure student versions — empty answer cells and no `<details>` blocks. Solutions for Labs 3/6/8/10 live in *different places* (`<details>`, filled answer cells, or explanatory prose code-blocks). **Consequence for Professor Mode:** roughly 5 of 12 labs have no original solution to display. In the samples, this is reflected by `professor.hasOriginalSolution: false` (all Lab 4 & Lab 11 tasks) vs `true` (most Lab 3 & Lab 7 tasks).

---

## 2. Curriculum map (Deliverable #1)

Full data in `curriculum.json`. Dependency graph:

```mermaid
graph LR
  lab3[Lab 3 Pyomo Basics] --> lab4[Lab 4 LP Formulation]
  lab4 --> lab5[Lab 5 LP Duality]
  lab4 --> lab6[Lab 6 LP Examples]
  lab5 --> lab6
  lab4 --> lab7[Lab 7 MILP Formulation]
  lab7 --> lab8[Lab 8 MILP Methods]
  lab4 --> lab9[Lab 9 Network + TU Matrices]
  lab7 --> lab9
  lab9 --> lab10[Lab 10 Special Networks]
  lab4 --> lab11[Lab 11 Convex Intro]
  lab11 --> lab12[Lab 12 Convex Duality]
  lab5 --> lab12
  lab11 --> lab13[Lab 13 Convex Examples]
  lab12 --> lab13
  lab11 --> lab14[Lab 14 Conic]
  lab13 --> lab14
```

Six tracks: Foundations → Linear → {Mixed-Integer, Network, Convex} → Conic. Lab 4 is the central hub (gateway to MILP, network, and convex). Duality is a cross-track thread (Lab 5 ↔ Lab 12).

---

## 3. Concept extraction (Deliverable #2)

`concepts.json` holds **46 concepts** with `difficulty`, `prerequisites`, and `relatedLabs`. Distribution:

| Topic family | # concepts | Sample concepts |
|---|---|---|
| Modeling basics | 6 | ConcreteModel, decision-variable, solver-interface |
| Linear optimization | 9 | LP, canonical/standard form, ratio-objective |
| Linear duality | 6 | dual-problem, strong-duality, shadow-price, complementary-slackness |
| Mixed-integer | 11 | binary-variable, Big-M, fixed-cost, either-or, knapsack, branch-and-bound |
| Network | 8 | network-flow, shortest-path, max-flow, totally-unimodular, transportation |
| Convex (+duality) | 10 | convex-set/function, convexity-verification, Lagrangian, KKT |
| Conic | 4 | second-order-cone, conic-constraint, sqrt/cone reformulation |

By difficulty: Beginner 11, Intermediate 14, Advanced 21 — the corpus skews advanced, consistent with the second half being graduate-level convex/conic material.

---

## 4. Estimated task counts & difficulty distribution (Deliverable #4)

Following the Phase 2 rule (≈1 easy + 1 medium + 1 hard per source problem, plus theory/debugging variants), the projected task bank:

| Lab | Topic | Est. tasks | Easy | Medium | Hard |
|---|---|---:|---:|---:|---:|
| 3 | Modeling basics | 12 | 6 | 4 | 2 |
| 4 | LP formulation | 12 | 5 | 4 | 3 |
| 5 | LP duality | 15 | 5 | 6 | 4 |
| 6 | LP examples | 18 | 7 | 7 | 4 |
| 7 | MILP formulation | 24 | 8 | 10 | 6 |
| 8 | MILP methods | 15 | 4 | 6 | 5 |
| 9 | Network + TU | 12 | 3 | 5 | 4 |
| 10 | Special networks | 18 | 6 | 7 | 5 |
| 11 | Convex intro | 18 | 5 | 7 | 6 |
| 12 | Convex duality | 15 | 3 | 6 | 6 |
| 13 | Convex examples | 15 | 4 | 6 | 5 |
| 14 | Conic | 15 | 3 | 6 | 6 |
| **Total** | | **189** | **59** | **74** | **56** |

Overall mix: **Easy 31% · Medium 39% · Hard 30%** — meets the Phase 2 "200+ tasks" target (189 base; reaches 200+ once theory/debugging variants are added). Difficulty shifts harder by track: Foundations/Linear lean easy; Convex/Conic lean hard.

Per **exercise type** (target blend across the bank, matching the quiz distribution 30/30/20/20): ~30% fill-in-blank, ~25% complete-formulation, ~20% debugging, ~25% theory-quiz. The 20 samples already span all four types in every lab.

---

## 5. Solver matrix (important for Phase 2 validation)

| Track | Solver | Notes |
|---|---|---|
| Linear, MILP, Network (Labs 3–10) | **HiGHS** (`appsi_highs` / `highspy`) | What the notebooks use; handles LP + MILP. |
| Convex (Labs 11–13) | **ipopt** | Smooth nonlinear/convex; HiGHS cannot take quadratic/nonlinear objectives. |
| Conic (Lab 14) | **ECOS / Clarabel / Mosek** | General SOCP; **HiGHS and ipopt are not sufficient** for true cone constraints. Confirm a conic backend before validating Lab 14. |

The sample tasks already encode this: Lab 3/4/7 use `appsi_highs`; Lab 11 uses `ipopt` (and `lab11-t05` is a debugging task specifically about choosing the right solver).

---

## 6. Design decisions baked into the schema

- **One unified task schema** (`task.schema.json`) covers all four exercise types via `type` + conditional `blanks`/`quiz` requirements, rather than four divergent shapes.
- **4-level progressive hints** (`conceptual → mathematical → pyomo → almost-complete`) match the Phase 2 hint spec exactly (Phase 1 spec showed 3 levels; Phase 2 added the "almost-complete" 4th — schema supports both via `minItems:1, maxItems:4`).
- **Formulation stored as raw LaTeX strings** for KaTeX rendering — no lossy conversion.
- **Professor block** carries `originalLabReference`, `originalLabSolution` (nullable), and `hasOriginalSolution` so the UI degrades gracefully where no original exists.
- **`validation` block** reserved (solver, expectedObjective, tolerance) but intentionally empty in Phase 1 — it is populated by the Phase 2 validation harness.

---

## 7. Recommended Phase 2 plan (validation-first)

1. **Promote the extractor** into a generator: reuse `extract_notebook.py` to feed an authoring step that emits tasks conforming to `task.schema.json`.
2. **Schema-validate every generated task** in CI (jsonschema) before it enters the bank.
3. **Run the solver-validation loop** from the Phase 2 spec: insert the reference solution → execute → assert `optimal` status and `expectedObjective` within tolerance → mark valid; regenerate invalid tasks. Stand up HiGHS + ipopt + a conic solver first.
4. **Backfill missing originals:** for Labs 4, 5, 11, 12, 14, author reference solutions (or explicitly mark Professor Mode unavailable) so the comparison feature is consistent.
5. **Re-contextualize, don't copy** (per Phase 2): the 20 samples demonstrate the required industry/name/number changes while preserving each concept.

---

## 8. Risks & mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| 5/12 labs lack original solutions → Professor Mode gaps | Medium | Backfill or flag `hasOriginalSolution:false` (already modeled). |
| Conic (Lab 14) needs a solver not yet installed | Medium | Decide ECOS/Clarabel/Mosek before Phase 2 validation. |
| Solution code lives in 3 different places per lab | Medium | Extractor already resolves `<details>` / answer-cell; add prose-code-block extraction for Labs 3/5 in Phase 2. |
| LaTeX fidelity in JSON | Low | Stored verbatim; render with KaTeX, spot-check. |
| Difficulty/concept tagging is subjective | Low | Reviewable JSON/MD; adjust before scaling. |
| Generated tasks could be infeasible/unbounded | Medium | Mandatory solver validation gate in Phase 2 (step 3 above). |

---

## 9. Go / No-Go

**Recommendation: GO to Phase 2**, conditioned on three setup items:
1. Install and smoke-test the solver matrix (HiGHS, ipopt, one conic solver).
2. Approve `task.schema.json` (and the 4-level hint extension) as the frozen contract.
3. Decide the Professor-Mode policy for the 5 solution-less labs (backfill vs. flag).

The corpus is rich and well-structured, the schema is proven against 20 hand-authored samples spanning all four exercise types and all difficulty levels, and the curriculum/concept graphs are complete. No blockers to scaling generation once the validation harness and solver backends are in place.
