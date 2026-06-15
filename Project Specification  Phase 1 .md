# Optimization Learning Platform - Project Specification

## Project Goal

Build a lightweight web application that converts a collection of Pyomo optimization labs into an interactive learning platform.

The primary goal is not coding practice alone. The platform should teach optimization concepts, mathematical formulation, and Pyomo implementation simultaneously.

The source material consists of multiple Jupyter notebooks located in a folder named:

Labs/

containing:

* Lab_3_(for_Students)_Modeling_and_Solving_Problems_With_Pyomo.ipynb
* Lab_4_(for_Students)_Linear_Optimization_Formulation,_Modeling_Techniques.ipynb
* Lab_5_(for_Students)_Linear_Duality,_Linear_Optimization_Solution_Methods.ipynb
* Lab_6_(for_Students)_Linear_Optimization_Examples.ipynb
* Lab_7_(for_Students)_Mixed_Integer_Linear_Optimization_Formulation,_Modeling_Techniques.ipynb
* Lab_8_(for_Students)_Mixed_Integer_Linear_Optimization_Solution_Methods_and_Examples.ipynb
* Lab_9_(for_Students)_Network_Optimization_Introduction,_Totally_Unimodular_Matrices_and_Integrality_of_the_Solutions.ipynb
* Lab_10_(for_Students)_Modeling_and_Special_Network_Problems,_Network_Optimization_Examples.ipynb
* Lab_11_(for_Students)_Convex_Optimization_Introduction,_Convex_Optimization_Problems_Modeling_and_Verification.ipynb
* Lab_12_(for_Students)_Duality_for_Convex_Optimization,_Solution_Methods_for_Convex_Optimization_Problems.ipynb
* Lab_13_(for_Students)_Convex_Optimization_Examples.ipynb
* Lab_14_(for_Students)_Conic_Optimization.ipynb

---

## Phase 1 Requirements

Do NOT build the final application yet.

First analyze all notebooks and create a structured learning dataset.

For every notebook extract:

* Main topics
* Optimization concepts
* Mathematical formulations
* Decision variables
* Constraints
* Objectives
* Pyomo patterns
* Example problems
* Solution structures

Create a curriculum map showing dependencies between labs.

---

## Learning Philosophy

Every exercise should teach three layers:

Layer 1:
Problem Understanding

Layer 2:
Mathematical Formulation

Layer 3:
Pyomo Implementation

Students should understand where equations come from before writing code.

---

## Exercise Types

### Type 1 - Fill In The Blank

Example:

model.x_A = pyo.Var(___)

Student fills missing code.

---

### Type 2 - Complete The Formulation

Example:

Write the objective function.

Write the demand constraint.

---

### Type 3 - Debugging

Provide incorrect optimization code.

Student fixes it.

---

### Type 4 - Theory Quiz

Multiple choice or short answer.

Examples:

* What is strong duality?
* Is this set convex?
* Which constraint enforces demand satisfaction?

---

## Exercise Structure

Every generated task should follow:

{
"id": "",
"title": "",
"lab": "",
"difficulty": "",
"concepts": [],
"problem": "",
"formulation": {
"variables": "",
"objective": "",
"constraints": ""
},
"starterCode": "",
"tips": [],
"solution": "",
"explanation": ""
}

---

## Hint System

Hints must be progressive.

Hint 1:
Conceptual

Hint 2:
Mathematical

Hint 3:
Implementation

Example:

Hint 1:
What quantity are we minimizing?

Hint 2:
Fatigue increases quadratically.

Hint 3:
0.01 * model.x_A**2

---

## Professor Mode

Each task should retain the original notebook solution.

Allow students to compare:

My Solution

vs

Original Lab Solution

---

## Quiz Mode

Create randomized quizzes using completed topics.

Mix:

* Linear Optimization
* Mixed Integer Optimization
* Network Optimization
* Convex Optimization
* Conic Optimization

---

## MVP Technology Stack

Frontend:

* React
* Vite
* TailwindCSS
* Monaco Editor

Backend:

* FastAPI

Storage:

* JSON files

No authentication.

No database.

No cloud services.

---

## Deliverables

Phase 1 Deliverables:

1. Curriculum map
2. Concept extraction report
3. JSON schema
4. Sample generated tasks from Lab 3
5. Sample generated tasks from Lab 4
6. Sample generated tasks from Lab 7
7. Sample generated tasks from Lab 11
8. Recommendations before implementation

Only after reviewing these outputs should implementation begin.
