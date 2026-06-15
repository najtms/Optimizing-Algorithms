# UI Wireframes — Optimization Learning Platform (Phase 1 deliverable)

Low-fidelity ASCII wireframes for the Phase 3 MVP. These are **layout intent only** — not final visual design. They map every screen in `Application Development Phase 3.md` to the Phase 1 data model (`curriculum.json`, `concepts.json`, `schemas/task.schema.json`, `samples/`).

Stack assumed: React + Vite + TypeScript + TailwindCSS + Monaco Editor; FastAPI serving JSON; no auth, no DB.

---

## 1. Global Shell / Navigation

```
+--------------------------------------------------------------------------+
|  ◆ OptiLearn        Home   Labs   Quiz   Progress            [Prof Mode ▢]|
+--------------------------------------------------------------------------+
|                                                                          |
|   <page content renders here>                                            |
|                                                                          |
+--------------------------------------------------------------------------+
```
- Persistent top bar; `Prof Mode` is a global toggle (reveals original-lab solutions everywhere).
- Routes: `/` `/labs` `/labs/:labId` `/labs/:labId/tasks/:taskId` `/quiz` `/progress`.

---

## 2. Dashboard (Home)

```
+--------------------------------------------------------------------------+
|  Course Progress                                            Overall  67% |
|  [██████████████████████████░░░░░░░░░░░]                                 |
|                                                                          |
|  Tracks                                  Recent Activity                 |
|  Foundations    ██████████ 100%          • lab7-t02 solved   (2h ago)    |
|  Linear         ████████░░  80%          • lab3-t05 quiz 4/5 (1d ago)    |
|  Mixed-Integer  █████░░░░░  50%          • lab4-t04 attempted(1d ago)    |
|  Network        ███░░░░░░░  30%                                          |
|  Convex         ██░░░░░░░░  20%          Upcoming Topics                 |
|  Conic          ░░░░░░░░░░   0%          → Convex Duality (lab12)        |
|                                          → Conic Optimization (lab14)    |
|  [ Continue where you left off → lab7-t03 ]                              |
+--------------------------------------------------------------------------+
```
- Track bars come from `curriculum.json.tracks` + per-task completion in progress JSON.
- "Upcoming" = next labs whose prerequisites are satisfied (curriculum `edges`).

---

## 3. Labs Page (catalog)

```
+--------------------------------------------------------------------------+
|  Labs                                       Filter: [All Topics ▼] [🔍]   |
+--------------------------------------------------------------------------+
|  +------------------------+  +------------------------+                   |
|  | Lab 3                  |  | Lab 4                  |                   |
|  | Pyomo Modeling Basics  |  | LP Formulation         |                   |
|  | Foundations · Beginner |  | Linear · Beginner      |                   |
|  | 12 tasks · ~150 min    |  | 12 tasks · ~160 min    |                   |
|  | [██████████] 100%      |  | [████████░░] 80%       |                   |
|  +------------------------+  +------------------------+                   |
|  +------------------------+  +------------------------+                   |
|  | Lab 7                  |  | Lab 11   🔒(needs Lab4)|                   |
|  | MILP Formulation       |  | Convex Intro           |                   |
|  | Mixed-Integer · Adv    |  | Convex · Advanced      |                   |
|  | 24 tasks · ~220 min    |  | 18 tasks · ~200 min    |                   |
|  | [█████░░░░░] 50%       |  | [░░░░░░░░░░] 0%        |                   |
|  +------------------------+  +------------------------+                   |
+--------------------------------------------------------------------------+
```
- Card fields straight from `curriculum.json.labs[]`: title, track, concepts count, `estimatedTasks`, `estimatedStudyMinutes`, completion %.
- 🔒 shown when prerequisite labs are incomplete (soft gate — clickable with a warning).

---

## 4. Lab Detail Page

```
+--------------------------------------------------------------------------+
|  ‹ Labs    Lab 7 — Mixed-Integer Linear Optimization                     |
+--------------------------------------------------------------------------+
|  [ Overview ] [ Concept Map ] [ Tasks ] [ Quiz ] [ Professor Notes ]     |
+--------------------------------------------------------------------------+
|  Concepts Covered                     Tasks                              |
|  • Binary Variables                   ✓ T1 Food Truck Activation  easy   |
|  • Big-M Method                       ✓ T2 Pop-up Event (Big-M)   med    |
|  • Fixed (Setup) Cost                 ○ T3 3D-Print Batch         med    |
|  • Either-Or Constraint               ○ T4 Either-Or Delivery     hard   |
|  • Knapsack / Selection               ○ T5 What Does Big-M Do?    med    |
|                                                                          |
|  Concept Map (prerequisites)                                             |
|     integer-var → binary-var → big-m → {indicator, fixed-cost, either-or}|
|                                                                          |
|  Difficulty:  Advanced     Est. study time: ~220 min                     |
+--------------------------------------------------------------------------+
```
- Concept Map edges from `concepts.json.prerequisites`.
- Task rows from `samples/lab7.tasks.json` (✓ completed / ○ open, with difficulty chip).

---

## 5. Task Page (the core 3-panel workspace)

```
+--------------------------------------------------------------------------+
|  ‹ Lab 7   Task 2 — Pop-up Event (Big-M)        medium · ~18 min   ◐ 2/4 |
+------------------+--------------------------------------+------------------+
|  LEFT            |  CENTER (workspace)                  |  RIGHT           |
|  Task List       |  [Problem][Formulation][Code]        |  Hints           |
|                  |  [Hints][Solution][Explanation]      |   ▸ Hint 1 ●     |
|  ✓ T1 Food Truck |  ----------------------------------- |   ▸ Hint 2 ●     |
|  ▸ T2 Pop-up  ◄  |  PROBLEM                              |   ▸ Hint 3 ○     |
|  ○ T3 3D Print   |  A company may run a pop-up event... |   ▸ Hint 4 ○     |
|  ○ T4 Either-Or  |  (real-world scenario, markdown)     |  (progressive    |
|  ○ T5 Big-M?     |                                      |   reveal)        |
|                  |  FORMULATION (KaTeX)                  |                  |
|  Problem Info    |   max 15a − 500y                     |  Concept Notes   |
|  Topic: MILP     |   s.t. a ≥ 60 − M(1−y);  a ≤ 100y    |  • Big-M Method  |
|  Concepts: 3     |                                      |  • Binary Var    |
|  Type: formula   |  CODE  (Monaco)                      |                  |
|                  |  +-------------------------------+   |  Progress        |
|                  |  | @m.Objective(...)            |   |  Attempts: 1     |
|                  |  | def profit(mm):              |   |  Hints used: 2   |
|                  |  |     return ____              |   |  Status: ◐ open  |
|                  |  +-------------------------------+   |                  |
|                  |  [ Run / Check ]  [ Reset ]          |                  |
+------------------+--------------------------------------+------------------+
```

### Tab behaviors
- **Problem** — `task.problem` (markdown). Layer 1.
- **Formulation** — `task.formulation.{variables,objective,constraints}` rendered with KaTeX. Layer 2.
- **Code** — Monaco editor seeded with `task.starterCode`; `___` blanks highlighted. Layer 3.
  - For `fill-in-blank`: per-blank inputs validated against `blanks[].answer`/`acceptable`.
  - For `debugging`: editable buggy code; check compares behavior/structure.
  - For `theory-quiz`: Code tab is replaced by a multiple-choice card from `task.quiz`.
- **Hints** — mirrored in the right rail; 4-level progressive reveal (conceptual → mathematical → pyomo → almost-complete) from `task.hints[]`.
- **Solution** — locked until N attempts or manual unlock; shows generated `solution` and, in Professor Mode, `professor.originalLabSolution` side-by-side.
- **Explanation** — `task.explanation`.

### Solution tab (Professor Mode ON)
```
+--------------------------- SOLUTION (unlocked) --------------------------+
|  My Solution                      |  Original Lab Solution               |
|  ----------------------------     |  ----------------------------        |
|  @m.Objective(...)                |  def workshop_planning():            |
|    return 15*mm.a - 500*mm.y      |    ... (Lab 7, Task 2)               |
|  @m.Constraint() min_if_run...    |    return mm.a >= min_p - M*(1-mm.y) |
|                                   |                                      |
|  ⓘ Same Big-M pattern; numbers    |  hasOriginalSolution: true           |
|     differ (re-contextualized).   |                                      |
+--------------------------------------------------------------------------+
```
- If `professor.hasOriginalSolution = false`, right pane shows: "Original answer cell was empty in the notebook — see RECOMMENDATIONS.md." (Lab 4 & Lab 11 samples hit this case.)

---

## 6. Quiz Mode

```
+--------------------------------------------------------------------------+
|  Quiz Mode                                                               |
|  Choose: ( ) Lab Quiz   ( ) Topic Quiz   (•) Final Exam                  |
|  Mix:  Linear · MILP · Network · Convex · Conic                          |
|  [ Start 10-question quiz → ]                                            |
+--------------------------------------------------------------------------+
|  Q4 / 10                                          ⏱ 06:12   Topic: MILP  |
|  Which constraint makes the 'at least 60' rule optional when y = 0?      |
|   ( ) a ≥ 60                                                             |
|   (•) a ≥ 60 − M(1 − y)                                                  |
|   ( ) a ≤ 100y                                                          |
|   ( ) a = 60y                                                            |
|                                   [ ‹ Prev ]   [ Next › ]   [ Submit ]   |
+--------------------------------------------------------------------------+
```
Question distribution (from Phase 2 spec): 30% coding · 30% formulation · 20% theory · 20% debugging, drawn across completed topics.

### Quiz Results
```
+--------------------------------------------------------------------------+
|  Score 8 / 10  (80%)                                                     |
|  Concept Breakdown            Weak Areas        Recommended Review        |
|  Linear      ████████ 90%     • Big-M (60%)     → lab7-t02, lab7-t05      |
|  MILP        ██████░░ 60%     • Either-Or       → lab7-t04                 |
|  Convex      ███████░ 75%                                                 |
+--------------------------------------------------------------------------+
```
- "Recommended Review" uses `concepts.json.prerequisites` + tasks tagged with the weak concept.

---

## 7. Progress Page

```
+--------------------------------------------------------------------------+
|  Progress                                                                |
|  Mastery per Topic            Completed   Avg Attempts   Hints   Quiz Avg|
|  Linear Optimization  85%        22/26         1.4         0.8     82%   |
|  Mixed-Integer        60%        14/39         2.1         1.6     71%   |
|  Network              30%         5/30         1.9         1.2     —     |
|  Convex               20%         6/48         2.6         2.0     —     |
|  Conic                 0%         0/15          —           —      —     |
+--------------------------------------------------------------------------+
```
- Backed by per-task progress JSON: `{attempts, hintsUsed, completionTime, status}`.
- Mastery per topic = weighted completion × quiz score for that topic.

---

## 8. Search (global)

```
  🔍 "duality"
  ── Labs ───────────────  ── Concepts ──────────  ── Tasks ─────────────
  Lab 5  LP Duality        strong-duality           lab4-t03 Canonical...
  Lab 12 Convex Duality    weak-duality             (related quizzes →)
```
- Indexes `curriculum.json`, `concepts.json`, and all `samples/*.tasks.json`.

---

## Component → Data mapping (summary)

| Screen | Primary data source |
|---|---|
| Dashboard | `curriculum.json` + progress JSON |
| Labs catalog | `curriculum.json.labs[]` |
| Lab detail | `curriculum.json` + `concepts.json` + `samples/<lab>.tasks.json` |
| Task page | one task object (`task.schema.json`) |
| Quiz | tasks (`type` field) + `curriculum.json.tracks` |
| Progress | progress JSON keyed by task `id` |
| Search | all of the above |

## Build notes for Phase 3
- Render LaTeX with **KaTeX** (formulation fields are raw LaTeX strings).
- Monaco in Python mode; treat `___` blanks as decorations; never execute student code in the browser — validation runs server-side in Phase 2's harness.
- Keep Professor Mode a pure read toggle over `professor.*` fields; gracefully handle `originalLabSolution: null`.
