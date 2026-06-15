# Project State — Optimization Learning Platform

**Working directory:** `C:\Users\xlilc\Downloads\Optimizing-Algorithams-Coding`
**Last updated:** 2026-06-15
**Current phase:** Phase 2 — Content Generation Engine (IN PROGRESS, ~5% complete)

---

## 1. Project Overview

Convert 12 Pyomo optimization Jupyter notebooks (Labs 3–14) into a three-layer interactive learning platform:
- **Layer 1** — Problem understanding (real-world scenario)
- **Layer 2** — Mathematical formulation (LaTeX rendered with KaTeX)
- **Layer 3** — Pyomo implementation (Monaco Editor, Python mode)

No authentication. No database. JSON files as storage. React + Vite + TailwindCSS frontend.

Data is loaded directly from generated JSON files.

Progress is stored in browser LocalStorage.

No backend required for MVP.

Target deployment: GitHub Pages.

---

## 2. Phase History

| Phase | Status | Description |
|---|---|---|
| Phase 1 — Analysis | ✅ COMPLETE | Corpus analysis, curriculum mapping, concept extraction, JSON schemas, 20 sample tasks, UI wireframes, recommendations |
| Phase 2 — Content Generation | 🔄 IN PROGRESS (5%) | Directory structure created; task bank and quiz bank not yet generated |
| Phase 3 — Application Development | ⬜ NOT STARTED | React implementation |
> [!NOTE]
> **Architecture Decision – FastAPI Removal**
>
> FastAPI was originally planned as part of Phase 2 and Phase 3. However, after reviewing the project requirements and MVP scope, it was determined that a backend introduces unnecessary complexity.
>
> The application's content consists entirely of static JSON files (tasks, quizzes, concepts, curriculum data, and metadata), while user progress can be stored locally using browser LocalStorage.
>
> As a result, FastAPI does not provide enough value to justify the additional development, deployment, maintenance, and hosting overhead.
>
> To keep the architecture simple and aligned with the project's goals, the MVP will be implemented as a fully static React application.
>
> This decision also enables straightforward deployment through GitHub Pages and support for the planned custom domain configuration (e.g., `learn.najt.dev`).

---

## 3. Phase 1 Completed Deliverables

All 8 deliverables were produced and validated. 20 sample tasks pass a structural conformance check (0 problems).

| # | Deliverable | File | Notes |
|---|---|---|---|
| 1 | Curriculum map | `generated/curriculum.json` | 12 labs, 6 tracks, 16 prerequisite edges, suggested order |
| 2 | Concept extraction | `generated/concepts.json` | 46 concepts, 7 topic families, difficulty distribution |
| 3 | JSON schemas | `generated/schemas/task.schema.json` + concept + hint | JSON Schema draft 2020-12 |
| 4 | Lab 3 sample tasks | `generated/samples/lab3.tasks.json` | 5 tasks, all 4 exercise types |
| 5 | Lab 4 sample tasks | `generated/samples/lab4.tasks.json` | 5 tasks, all 4 exercise types |
| 6 | Lab 7 sample tasks | `generated/samples/lab7.tasks.json` | 5 tasks (no debugging type — see Known Issues) |
| 7 | Lab 11 sample tasks | `generated/samples/lab11.tasks.json` | 5 tasks, all 4 exercise types, ipopt solver |
| + | UI wireframes | `generated/UI-WIREFRAMES.md` | 8 screens, ASCII wireframes + component→data mapping |
| 8 | Recommendations | `generated/RECOMMENDATIONS.md` | Corpus analysis, estimated task counts, solver matrix, risks, Go/No-Go |
| tool | Extractor | `tools/extract_notebook.py` | Reads `.ipynb`, strips outputs + base64 images, classifies cells, outputs extraction JSON |

---

## 4. Complete File Inventory

### Source Inputs (read-only)
```
Labs/
  Lab_3_(for_Students)_Modeling_and_Solving_Problems_With_Pyomo.ipynb
  Lab_4_(for_Students)_Linear_Optimization_Formulation,_Modeling_Techniques.ipynb
  Lab_5_(for_Students)_Linear_Duality,_Linear_Optimization_Solution_Methods.ipynb
  Lab_6_(for_Students)_Linear_Optimization_Examples.ipynb
  Lab_7_(for_Students)_Mixed_Integer_Linear_Optimization_Formulation,_Modeling_Techniques.ipynb
  Lab_8_(for_Students)_Mixed_Integer_Linear_Optimization_Solution_Methods_and_Examples.ipynb
  Lab_9_(for_Students)_Network_Optimization_Introduction,_Totally_Unimodular_Matrices_and_Integrality_of_the_Solutions.ipynb
  Lab_10_(for_Students)_Modeling_and_Special_Network_Problems,_Network_Optimization_Examples.ipynb
  Lab_11_(for_Students)_Convex_Optimization_Introduction,_Convex_Optimization_Problems_Modeling_and_Verification.ipynb
  Lab_12_(for_Students)_Duality_for_Convex_Optimization,_Solution_Methods_for_Convex_Optimization_Problems.ipynb
  Lab_13_(for_Students)_Convex_Optimization_Examples.ipynb
  Lab_14_(for_Students)_Conic_Optimization.ipynb
```

### Specification Files
```
Project Specification  Phase 1 .md   — original Phase 1 requirements
Content Generation Engine Phase 2.md — Phase 2 spec (task bank, quiz bank, validation)
Application Development Phase 3.md   — Phase 3 spec (React )
```

### Generated Files — Extraction Layer (populated, do not modify)
```
generated/extraction/
  lab3.extract.json    (65 KB)   — 94 cells, 1 worked example, 3 tasks (rich <details> solutions)
  lab4.extract.json    (70 KB)   — 13 cells, 0 worked examples, 4 tasks (empty answer cells)
  lab5.extract.json    (43 KB)   — 24 cells, 2 worked examples, 5 tasks (empty answer cells)
  lab6.extract.json    (65 KB)   — 31 cells, 1 worked example, 5 tasks (filled answer cells)
  lab7.extract.json    (46 KB)   — 22 cells, 3 worked examples, 5 tasks (4/5 via <details>)
  lab8.extract.json    (58 KB)   — 17 cells, 0 worked examples, 5 tasks (all filled)
  lab9.extract.json    (62 KB)   — 35 cells, 0 worked examples, 4 tasks (1/4 filled)
  lab10.extract.json   (56 KB)   — 23 cells, 0 worked examples, 6 tasks (all filled; was 17 MB, stripped)
  lab11.extract.json   (97 KB)   — 21 cells, 0 worked examples, 6 tasks (empty answer cells)
  lab12.extract.json   (86 KB)   — 23 cells, 0 worked examples, 5 tasks (empty answer cells)
  lab13.extract.json   (70 KB)   — 18 cells, 0 worked examples, 5 tasks (1/5 filled)
  lab14.extract.json   (23 KB)   — 23 cells, 0 worked examples, 5 tasks (empty answer cells)
```

### Generated Files — Phase 1 Artifacts (populated, frozen)
```
generated/curriculum.json             (8 KB)  — 12 labs, 6 tracks, 16 edges
generated/concepts.json               (17 KB) — 46 concepts, 7 families
generated/RECOMMENDATIONS.md          (10 KB) — full analysis report
generated/UI-WIREFRAMES.md            (14 KB) — 8 screens ASCII wireframes
generated/schemas/task.schema.json    (6 KB)  — formal task contract (draft 2020-12)
generated/schemas/concept.schema.json (1.5 KB)
generated/schemas/hint.schema.json    (1 KB)
generated/samples/lab3.tasks.json     (21 KB) — 5 Phase 1 sample tasks
generated/samples/lab4.tasks.json     (19 KB) — 5 Phase 1 sample tasks
generated/samples/lab7.tasks.json     (20 KB) — 5 Phase 1 sample tasks
generated/samples/lab11.tasks.json    (18 KB) — 5 Phase 1 sample tasks
```

### Generated Files — Phase 2 Targets (directories created, EMPTY)
```
generated/tasks/
  lab3/   ← target: 12 task JSON files (lab3-t01.json … lab3-t12.json)
  lab4/   ← target: 12 task JSON files
  lab5/   ← target: 15 task JSON files
  lab6/   ← target: 18 task JSON files
  lab7/   ← target: 24 task JSON files
  lab8/   ← target: 15 task JSON files
  lab9/   ← target: 12 task JSON files
  lab10/  ← target: 18 task JSON files
  lab11/  ← target: 18 task JSON files
  lab12/  ← target: 15 task JSON files
  lab13/  ← target: 15 task JSON files
  lab14/  ← target: 15 task JSON files
generated/quizzes/         ← target: 6 quiz JSON files (5 topic + 1 comprehensive)
generated/metadata/        ← target: stats.json, progress_schema.json
```

### Tools
```
tools/extract_notebook.py  — Phase 1 extractor (stdlib only, no deps). DO NOT modify.
tools/generate_phase2.py   ← DOES NOT EXIST YET — must be created in Phase 2
tools/validate_tasks.py    ← DOES NOT EXIST YET — must be created in Phase 2
```

---

## 5. Architecture Decisions (Frozen)

### 5.1 Output Directory
- Use `generated/` not `analysis/` (user modification #1 from Phase 1 approval)

### 5.2 Task Schema Contract
- File: `generated/schemas/task.schema.json` (JSON Schema draft 2020-12)
- **Frozen as the contract for Phase 2** — all generated tasks must conform
- Required fields for every task: `id, title, lab, type, difficulty, concepts, problem, formulation, starterCode, tips, hints, solution, explanation`
- Conditional required fields:
  - `fill-in-blank` type → `blanks[]` array required
  - `theory-quiz` type → `quiz{choices, answer, rationale}` object required
- ID pattern: `^lab(3|4|5|6|7|8|9|10|11|12|13|14)-t[0-9]{2}[a-z]?$`
- Variants: append letter suffix (e.g. `lab7-t03b`)

### 5.3 Exercise Types (4 canonical)
Maps to Phase 2 spec Types A/B/C/D/E:
1. `fill-in-blank` — student fills `___` blanks in Pyomo code (Types A/B/C)
2. `complete-formulation` — student writes objective/constraints from scratch
3. `debugging` — student fixes incorrect Pyomo code
4. `theory-quiz` — multiple-choice conceptual question

### 5.4 Progressive Hint System (4 levels)
```
Level 1: conceptual   — what quantity/concept is involved?
Level 2: mathematical — which formula/inequality to use?
Level 3: pyomo        — which Pyomo construct to use?
Level 4: almost-complete — near-verbatim snippet
```

### 5.5 Professor Mode
Every task stores:
```json
"professor": {
  "originalLabReference": "lab3, Task 1 - Cafeteria Meal Planning",
  "originalLabSolution": "...verbatim code or null...",
  "hasOriginalSolution": true
}
```
- `hasOriginalSolution: false` for Labs 4, 5, 11, 12, 14 (empty student cells, no solutions in notebooks)
- UI degrades gracefully with an explanatory message when `originalLabSolution: null`

### 5.6 Solver Matrix (enforced in validation block)
| Lab track | Solver | Notes |
|---|---|---|
| Linear, MILP, Network (Labs 3–10) | `appsi_highs` | HiGHS; handles LP + MILP |
| Convex (Labs 11–13) | `ipopt` | Smooth nonlinear; HiGHS cannot take quadratic objectives |
| Conic (Lab 14) | `ecos` or `clarabel` | True SOCP; HiGHS and ipopt are NOT sufficient |

### 5.7 Re-Contextualization Rule
Phase 2 task generation must change: industry, names, numerical values, scenario
Must preserve: optimization concept, mathematical structure, constraint type, solver
Example: "Delivery Driver Scheduling" → "Hospital Nurse Shift Allocation"

### 5.8 Formulation Storage
LaTeX stored as raw strings in `formulation.{variables, objective, constraints}` fields.
Frontend renders with KaTeX. No pre-rendering in JSON.

### 5.9 Validation Block
```json
"validation": {
  "solver": "appsi_highs",
  "expectedStatus": "optimal",
  "expectedObjective": 160.0,
  "tolerance": 1e-4,
  "validated": false
}
```
All tasks shipped with `validated: false` until `tools/validate_tasks.py` runs and inserts the real values.

### 5.10 Task File Layout
Each task is one JSON file: `generated/tasks/lab{N}/lab{N}-t{NN}.json`
(Not bundled per-lab like Phase 1 samples — individual files for easier CRUD and lazy loading)

### 5.11 Concept Taxonomy
46 concepts across 7 families (from `generated/concepts.json`):
- Modeling basics (6): concrete-model, decision-variable, objective-function, linear-constraint, solver-interface, pyomo-expression
- Linear optimization (9): linear-program, canonical-form, standard-form, bounds, ratio-objective, modeling-techniques, resource-allocation, blending, scheduling-lp
- Linear duality (6): dual-problem, weak-duality, strong-duality, shadow-price, complementary-slackness, simplex-method
- Mixed-integer (11): integer-variable, binary-variable, big-m, indicator-constraint, fixed-cost, either-or-constraint, knapsack, branch-and-bound, lp-relaxation, logical-constraint, if-then-constraint
- Network (8): network-flow, shortest-path, maximum-flow, totally-unimodular, integrality-property, incidence-matrix, transportation-problem, assignment-problem, minimum-cost-flow
- Convex (10): convex-set, convex-function, convexity-verification, nonlinear-objective, quadratic-objective, ipopt-solver, lagrangian, lagrangian-dual, kkt-conditions, gradient-method
- Conic (4): second-order-cone, conic-constraint, sqrt-cone-reformulation, conic-solver

---

## 6. Curriculum Map Summary

```
lab3 → lab4 → lab5 → lab6
              ↓
lab4 → lab7 → lab8
       ↓
lab4 → lab9 → lab10
       ↓
lab4 → lab11 → lab12 → lab13 → lab14
        ↑
       lab5 (also feeds lab12)
```

**Lab 4 is the central hub** — prerequisite for MILP, Network, and Convex tracks.

6 Tracks: Foundations → Linear → {Mixed-Integer, Network, Convex} → Conic

---

## 7. Target Task Count (from RECOMMENDATIONS.md §4)

| Lab | Topic | Target | Easy | Med | Hard | Status |
|---|---|---:|---:|---:|---:|---|
| 3 | Pyomo basics | 12 | 6 | 4 | 2 | 5 exist (samples), 7 needed |
| 4 | LP formulation | 12 | 5 | 4 | 3 | 5 exist (samples), 7 needed |
| 5 | LP duality | 15 | 5 | 6 | 4 | 0 exist, 15 needed |
| 6 | LP examples | 18 | 7 | 7 | 4 | 0 exist, 18 needed |
| 7 | MILP formulation | 24 | 8 | 10 | 6 | 5 exist (samples), 19 needed |
| 8 | MILP methods | 15 | 4 | 6 | 5 | 0 exist, 15 needed |
| 9 | Network + TU | 12 | 3 | 5 | 4 | 0 exist, 12 needed |
| 10 | Special networks | 18 | 6 | 7 | 5 | 0 exist, 18 needed |
| 11 | Convex intro | 18 | 5 | 7 | 6 | 5 exist (samples), 13 needed |
| 12 | Convex duality | 15 | 3 | 6 | 6 | 0 exist, 15 needed |
| 13 | Convex examples | 15 | 4 | 6 | 5 | 0 exist, 15 needed |
| 14 | Conic | 15 | 3 | 6 | 6 | 0 exist, 15 needed |
| **Total** | | **189** | **59** | **74** | **56** | **20 exist, 169 needed** |

Exercise type target distribution: 30% fill-in-blank · 25% complete-formulation · 20% debugging · 25% theory-quiz

---

## 8. Known Issues

### Issue 1: 5 Labs Have No Reference Solutions
**Labs affected:** 4, 5, 11, 12, 14
**Root cause:** These notebooks shipped as pure student versions — answer cells are empty, no `<details>` blocks.
**Current mitigation:** `professor.hasOriginalSolution = false`, `originalLabSolution: null` in all tasks from these labs.
**Decision needed:** Either backfill solutions or keep permanently flagged. If backfilling, author must write correct Pyomo solutions from scratch for each task.

### Issue 2: Lab 14 Requires a Conic Solver Not Typically Installed
**Impact:** Validation of Lab 14 tasks will fail unless ECOS, Clarabel, or Mosek is installed.
**Install command:** `pip install ecos` (free) or `pip install clarabel` (free, SOCP-capable)
**HiGHS and ipopt are NOT sufficient** for general SOCP constraints.
**Workaround for Phase 2:** Mark Lab 14 validation tasks with `"validated": false` and note the solver dependency. Validate Lab 14 separately after solver installation.

### Issue 3: Lab 5 Extraction Has Duplicate Task Records
**Root cause:** Each Lab 5 task appears twice in the extraction JSON — once as a conceptual problem cell (`## Task N`) and once as a Pyomo implementation cell (`### Task N - Pyomo Implementation`). The extractor's task-pairing logic handles this for Labs 3–6; be aware when counting "source tasks."
**Actual distinct tasks in Lab 5:** 5 (Task 1 through Task 5, with Task 5 marked Optional)

### Issue 4: Lab 7 Phase 1 Samples Missing Debugging Type
**Current:** lab7 samples cover fill-in-blank, complete-formulation, theory-quiz — NOT debugging.
**Fix in Phase 2:** Add at least one debugging task to Lab 7 in the new `generated/tasks/lab7/` directory.

### Issue 5: jsonschema Not Installed for Automated Validation
**Impact:** Cannot run `jsonschema` against `task.schema.json` automatically.
**Fix:** `pip install jsonschema` before running the Phase 2 validation script.
**Workaround used in Phase 1:** Manual structural check script (verified 20 tasks, 0 errors).

### Issue 6: Lab 10 Worked Examples Are Image-Heavy
**Status:** Resolved in extractor — base64 data URIs stripped from markdown cells via `DATA_URI_RE` regex. Lab 10 extraction dropped from 29 MB → 56 KB. Any future re-extraction must keep the stripping logic.

### Issue 7: Solution Code Lives in 3 Different Locations Per Lab
**Locations:** (a) `<details>` HTML blocks, (b) filled student answer cells, (c) explanatory prose code blocks.
**Current extractor:** Handles (a) and (b). Type (c) (prose code blocks in Labs 3/5) not yet extracted.
**Impact for Phase 2:** Some tasks will show `hasOriginalSolution: false` even though the notebook has prose solutions. Prose extraction is a Phase 2 enhancement item.

---

## 9. Remaining Work — Phase 2

### 9.1 Must-Do (Phase 2 blockers)

**Step 1: Migrate Phase 1 samples to new task structure**
- Read each task object from `generated/samples/lab3.tasks.json` (the `"tasks"` array)
- Write each task as an individual file: `generated/tasks/lab3/lab3-t01.json`, `lab3-t02.json`, etc.
- Repeat for lab4, lab7, lab11
- Result: 20 files written, task IDs t01–t05 consumed for these four labs

**Step 2: Write `tools/generate_phase2.py`**
- Framework: read extraction JSONs, author task content, write individual task JSON files
- Task content: 169 new tasks across all 12 labs (see §7 for counts per lab)
- Each task needs: id, title, lab, labTitle, topic, type, difficulty, concepts, estimatedMinutes, problem (markdown), formulation.{variables, objective, constraints} (LaTeX), starterCode (Pyomo), blanks[] (if fill-in-blank), quiz{} (if theory-quiz), tips[], hints[] (4 levels), solution, explanation, professor{}, validation{}
- Re-contextualize from notebook content: change industry/names/numbers, preserve concept
- Output: one JSON file per task in `generated/tasks/lab{N}/`

**Step 3: Write `tools/validate_tasks.py`**
- For coding tasks: insert solution code, execute via subprocess, capture solver output, compare objective to `validation.expectedObjective` within tolerance
- For theory-quiz tasks: structural validation only
- Mark `validation.validated = true` for passing tasks, fill `expectedObjective`
- Output: `generated/metadata/validation_report.json`
- Prerequisites: `pip install jsonschema pyomo highspy`, confirm ipopt and ecos

**Step 4: Generate Quiz Bank**
- `generated/quizzes/linear.quiz.json` — LP questions from Labs 4, 5, 6
- `generated/quizzes/milp.quiz.json` — MILP questions from Labs 7, 8
- `generated/quizzes/network.quiz.json` — Network questions from Labs 9, 10
- `generated/quizzes/convex.quiz.json` — Convex questions from Labs 11, 12, 13
- `generated/quizzes/conic.quiz.json` — Conic questions from Lab 14
- `generated/quizzes/comprehensive.quiz.json` — mixed all topics
- Question distribution target: 30% coding · 30% formulation · 20% theory · 20% debugging
- Source: draw from `theory-quiz` and `debugging` type tasks in the bank

**Step 5: Generate `generated/metadata/stats.json`**
- Lab-by-lab task counts, type distribution, difficulty distribution
- Concept coverage map (which tasks cover which concepts)
- Validation pass/fail counts
- Estimated total study time across all labs

### 9.2 Nice-to-Have (Phase 2 quality improvements)
- Backfill reference solutions for Labs 4, 5, 11, 12, 14 (set `hasOriginalSolution: true`)
- Extract prose code blocks from Labs 3/5 to improve solution coverage
- Add `validation.expectedObjective` for all coding tasks before Phase 3
- Add a Lab 7 debugging task (currently missing from Phase 1 samples)

### 9.3 Pre-Phase 3 Checklist
- [ ] `generated/tasks/lab3/` through `generated/tasks/lab14/` all populated
- [ ] All tasks conform to `task.schema.json` (run jsonschema check)
- [ ] `generated/quizzes/` has all 6 quiz files
- [ ] `generated/metadata/stats.json` exists
- [ ] Validation script run (or documented as pending solver install)

---

## 10. Phase 3 Architecture Preview (NOT STARTED)

Frontend stack:
- React
- Vite
- TypeScript
- TailwindCSS
- Monaco Editor

Storage:
- JSON Files
- Browser LocalStorage

Deployment:
- GitHub Pages

No backend required for MVP.

Key frontend routes:
```
/                         → Dashboard (progress bars per track)
/labs                     → Labs catalog (cards with lock icons for unmet prereqs)
/labs/:labId              → Lab detail (concepts, task list with completion status)
/labs/:labId/tasks/:taskId → Task workspace (3-panel: task list | workspace | hints)
/quiz                     → Quiz mode selector + results
/progress                 → Progress tracking page
```

Data Loading

curriculum.json
concepts.json
tasks/
quizzes/

loaded directly by React using fetch().

Wireframe specification: `generated/UI-WIREFRAMES.md` (8 screens fully specified with ASCII layouts)

---

## 11. Decision Log

| Date | Decision | Reason |
|---|---|---|
| Session 1 | Use `generated/` not `analysis/` | User modification #1 from Phase 1 approval |
| Session 1 | 5 sample tasks per lab (not 3) | User modification #2 |
| Session 1 | Add UI wireframe deliverable | User modification #3 |
| Session 1 | Add task count estimates and difficulty distribution | User modification #4 |
| Session 1 | Keep Phase 1 to analysis only (no React/FastAPI) | User modification #5 |
| Session 1 | 4-level hint system (added "almost-complete" level) | Phase 2 spec extended Phase 1's 3-level system |
| Session 1 | Professor Mode uses nullable `originalLabSolution` | 5 labs have no reference solutions |
| Session 2 | Individual task files, not bundled per-lab | Easier CRUD and lazy loading for FastAPI |
| Session 2 | Phase 2 directory structure created this session | Prepared `generated/tasks/lab3-lab14/`, `quizzes/`, `metadata/` |

---

## 12. Environment Notes

- **OS:** Windows 10 Pro, PowerShell 5.1 (primary shell) + Bash available
- **Model:** Claude Sonnet 4.6
- **Python:** Available (used to run `tools/extract_notebook.py`)
- **Pyomo:** Likely installed — confirm: `python -c "import pyomo.environ; print('ok')"`
- **HiGHS:** Likely installed — confirm: `python -c "import highspy; print('ok')"`
- **ipopt:** Confirm: `python -c "import pyomo.environ as pyo; print(pyo.SolverFactory('ipopt').available())"`
- **jsonschema:** NOT confirmed — install: `pip install jsonschema`
- **ECOS/Clarabel:** NOT confirmed — required for Lab 14 — install: `pip install ecos` or `pip install clarabel`

---

## 13. Reference: Existing Phase 1 Sample Task IDs (do not reuse)

```
lab3-t01  Bakery Daily Production           fill-in-blank    easy    (samples/lab3.tasks.json)
lab3-t02  Web Hosting Resource Allocation   fill-in-blank    easy    (samples/lab3.tasks.json)
lab3-t03  Coffee Roastery Production Mix    complete-form    medium  (samples/lab3.tasks.json)
lab3-t04  Solar Panel Installation Bug      debugging        medium  (samples/lab3.tasks.json)
lab3-t05  Is This Model Unbounded?          theory-quiz      medium  (samples/lab3.tasks.json)

lab4-t01  Cloud Storage Allocation          fill-in-blank    easy    (samples/lab4.tasks.json)
lab4-t02  Canonical Form Rewrite            fill-in-blank    easy    (samples/lab4.tasks.json)
lab4-t03  Canonical vs Standard Form        complete-form    medium  (samples/lab4.tasks.json)
lab4-t04  Charnes-Cooper Ratio Transform    complete-form    hard    (samples/lab4.tasks.json)
lab4-t05  Debug Wrong Bounds                debugging        medium  (samples/lab4.tasks.json)

lab7-t01  Food Truck Activation             fill-in-blank    easy    (samples/lab7.tasks.json)
lab7-t02  Pop-up Event Big-M Constraint     complete-form    medium  (samples/lab7.tasks.json)
lab7-t03  3D-Print Batch Fixed Cost         complete-form    medium  (samples/lab7.tasks.json)
lab7-t04  Either-Or Delivery Route          complete-form    hard    (samples/lab7.tasks.json)
lab7-t05  What Does Big-M Do?               theory-quiz      medium  (samples/lab7.tasks.json)

lab11-t01 Workload Balancing Quadratic      fill-in-blank    easy    (samples/lab11.tasks.json)
lab11-t02 Is This Set Convex?               theory-quiz      easy    (samples/lab11.tasks.json)
lab11-t03 GPU Render Farm Allocation        complete-form    medium  (samples/lab11.tasks.json)
lab11-t04 Hessian PSD Verification          complete-form    hard    (samples/lab11.tasks.json)
lab11-t05 Debug Wrong Solver (HiGHS→ipopt)  debugging        medium  (samples/lab11.tasks.json)
```

New tasks for these labs start at: `lab3-t06`, `lab4-t06`, `lab7-t06`, `lab11-t06`.
All other labs start at: `lab5-t01`, `lab6-t01`, `lab8-t01`, `lab9-t01`, `lab10-t01`, `lab12-t01`, `lab13-t01`, `lab14-t01`.

---

## 14. Next Recommended Prompt

### Option A — Migrate samples + generate Labs 3–4 extension tasks

```
Continue Phase 2 content generation.

Step 1 — Migrate Phase 1 samples:
Read generated/samples/lab3.tasks.json. It has a top-level "tasks" array.
Extract each task object and write to individual files:
  generated/tasks/lab3/lab3-t01.json
  generated/tasks/lab3/lab3-t02.json
  ... through lab3-t05.json
Repeat for lab4, lab7, lab11 from their samples files.
(20 files total; these are the 5 existing tasks per lab)

Step 2 — New tasks for Labs 3 and 4 (7 each):
Lab 3 new IDs: lab3-t06 through lab3-t12
Lab 4 new IDs: lab4-t06 through lab4-t12

Lab 3 concept coverage needed: solver-interface, pyomo-expression, linear-constraint variations
Lab 4 concept coverage needed: canonical-form, standard-form, bounds, ratio-objective

For each task, include all required fields from generated/schemas/task.schema.json:
  id, title, lab, labTitle, topic, type, difficulty, concepts, estimatedMinutes,
  problem (markdown scenario), formulation.{variables, objective, constraints} (LaTeX),
  starterCode (Pyomo with ___ blanks for fill-in-blank),
  blanks[] (required if fill-in-blank), quiz{} (required if theory-quiz),
  tips[], hints (4 levels: conceptual/mathematical/pyomo/almost-complete),
  solution (complete runnable Pyomo), explanation,
  professor.{originalLabReference, originalLabSolution, hasOriginalSolution},
  validation.{solver, expectedStatus, expectedObjective, tolerance, validated}

Lab 3 uses solver "appsi_highs". Lab 3 hasOriginalSolution: true (lab3 has <details> solutions).
Lab 4 uses solver "appsi_highs". Lab 4 hasOriginalSolution: false (empty answer cells).
Re-contextualize: change industry/names/numbers from the notebook; preserve the concept.

Write each as an individual JSON file (not a bundle).
```

### Option B — Generate all 169 remaining tasks in one pass (ambitious)

```
Continue Phase 2 content generation. Generate the complete task bank.

First: migrate all 20 Phase 1 samples from generated/samples/ to generated/tasks/ 
(individual files, one task per file, using the task's "id" field as filename).

Then generate new tasks for each lab per these counts:
  lab3: t06–t12 (7 new)  | topic: modeling-basics  | solver: appsi_highs
  lab4: t06–t12 (7 new)  | topic: linear-optimization | solver: appsi_highs
  lab5: t01–t15 (15 new) | topic: linear-duality | solver: appsi_highs
  lab6: t01–t18 (18 new) | topic: linear-optimization | solver: appsi_highs
  lab7: t06–t24 (19 new) | topic: mixed-integer-optimization | solver: appsi_highs
  lab8: t01–t15 (15 new) | topic: mixed-integer-optimization | solver: appsi_highs
  lab9: t01–t12 (12 new) | topic: network-optimization | solver: appsi_highs
  lab10: t01–t18 (18 new)| topic: network-optimization | solver: appsi_highs
  lab11: t06–t18 (13 new)| topic: convex-optimization | solver: ipopt
  lab12: t01–t15 (15 new)| topic: convex-duality | solver: ipopt
  lab13: t01–t15 (15 new)| topic: convex-optimization | solver: ipopt
  lab14: t01–t15 (15 new)| topic: conic-optimization | solver: ecos

All tasks must conform to generated/schemas/task.schema.json.
Re-contextualize from notebook content: different industry, same math.
Labs 4, 5, 11, 12, 14 → hasOriginalSolution: false.
Labs 3, 6, 7, 8, 9, 10, 13 → hasOriginalSolution: true where solution exists.

After writing all tasks, run a Python parse-check to confirm all JSON files are valid.
```

### Option C — Generate quiz bank (after tasks are complete)

```
Generate the quiz bank in generated/quizzes/ from the completed task bank.

Create 6 quiz files:
  linear.quiz.json     — 20 questions from Labs 4, 5, 6 tasks
  milp.quiz.json       — 20 questions from Labs 7, 8 tasks
  network.quiz.json    — 15 questions from Labs 9, 10 tasks
  convex.quiz.json     — 20 questions from Labs 11, 12, 13 tasks
  conic.quiz.json      — 10 questions from Lab 14 tasks
  comprehensive.quiz.json — 30 questions mixed from all labs

Quiz file schema per question:
{
  "id": "q-lab5-t03-1",
  "taskRef": "lab5-t03",
  "type": "theory-quiz",
  "topic": "linear-duality",
  "difficulty": "medium",
  "question": "...",
  "choices": ["...", "...", "...", "..."],
  "answer": 1,
  "rationale": "...",
  "concepts": ["shadow-price"]
}

Also generate generated/metadata/stats.json with:
  totalTasks, tasksByLab, tasksByType, tasksByDifficulty,
  conceptCoverage (concept → [task ids]),
  estimatedTotalMinutes
```
Architecture Update:

Remove FastAPI from the project.

Rework Phase 3 into a fully static application.

Requirements:

- React
- Vite
- TypeScript
- TailwindCSS
- Monaco Editor

Storage:
- generated/*.json
- LocalStorage

Deployment target:
- GitHub Pages
- learn.najt.dev

Update:
- PROJECT_STATE.md
- HANDOFF.md
- Phase 3 specification
- Architecture diagrams

Remove all FastAPI endpoints and backend assumptions.