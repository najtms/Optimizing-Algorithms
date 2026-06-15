# Phase 2 - Content Generation Engine

## Goal

Transform the extracted notebook knowledge into a structured learning database.

At the end of Phase 2, the application should have enough exercises, quizzes, hints, explanations, and solutions to support learning across all labs.

No frontend implementation should occur during this phase.

---

# Inputs

Source:

Labs/

Outputs:

generated/

---

# Directory Structure

generated/

├── curriculum.json

├── concepts/
│
├── tasks/
│   ├── lab3/
│   ├── lab4/
│   ├── lab5/
│   ├── ...
│   └── lab14/
│
├── quizzes/
│
├── hints/
│
└── metadata/

---

# Concept Extraction

For every lab extract:

{
"concept": "",
"description": "",
"difficulty": "",
"prerequisites": [],
"relatedLabs": []
}

Example:

{
"concept": "Linear Programming",
"difficulty": "Beginner",
"prerequisites": [
"Decision Variables",
"Constraints"
]
}

---

# Exercise Generation Rules

For every major notebook example generate:

1 Easy Exercise
1 Medium Exercise
1 Hard Exercise

Do not simply copy the original numbers.

Change:

* Context
* Industry
* Names
* Numerical values

while preserving the optimization concept.

Example:

Original:
Delivery Drivers

Generated:
Hospital Scheduling

Generated:
Production Planning

Generated:
Warehouse Distribution

---

# Required Exercise Types

## Type A

Fill In The Blank

Example:

model.x = pyo.Var(___)

---

## Type B

Complete Missing Formula

Example:

Minimize:

---

---

## Type C

Complete Constraint

Example:

return ___

---

## Type D

Debugging

Provide incorrect code.

Student fixes it.

---

## Type E

Concept Check

Short theory questions.

---

# Difficulty Levels

Easy

Student fills obvious blanks.

Medium

Student writes portions of objective or constraints.

Hard

Student derives full formulation.

---

# Hint Generation

Every task must include:

Hint 1
Conceptual Hint

Hint 2
Mathematical Hint

Hint 3
Pyomo Hint

Hint 4
Almost Complete Solution

Example:

Hint 1:
What are we minimizing?

Hint 2:
Fatigue cost increases quadratically.

Hint 3:
Use model.x_A**2

Hint 4:
0.01 * model.x_A**2

---

# Explanation Generation

Every task must include:

Why this formulation works.

Explain:

* Decision variables
* Objective
* Constraints
* Interpretation

Students should learn optimization, not memorize code.

---

# Professor Solution Preservation

For every generated task store:

{
"generatedSolution": "...",
"originalLabReference": "...",
"originalLabSolution": "..."
}

This allows comparison later.

---

# Quiz Generation

Generate:

Topic Quizzes

Examples:

Linear Optimization Quiz

Mixed Integer Quiz

Convex Optimization Quiz

Network Optimization Quiz

Conic Optimization Quiz

---

Generate:

Comprehensive Exam Quizzes

Containing random questions from all completed topics.

Question distribution:

30% Coding

30% Formulation

20% Theory

20% Debugging

---

# Progress Metadata

For every task store:

{
"topic": "",
"difficulty": "",
"estimatedMinutes": 0,
"concepts": []
}

This will later drive progress tracking.

---

# Validation

Every generated coding exercise must be validated.

Validation Script:

1. Insert correct solution.
2. Execute code.
3. Verify solver runs.
4. Verify expected result.
5. Mark task as valid.

Invalid tasks must be regenerated.

---

# Phase 2 Deliverables

1. curriculum.json

2. concept map

3. complete task bank

4. quiz bank

5. hint bank

6. explanation bank

7. validation report

8. sample statistics

Example:

Lab 3:
15 Tasks

Lab 4:
24 Tasks

Lab 5:
18 Tasks

...

Total:
200+ Tasks

---

Do NOT build React components yet.

Do NOT build FastAPI routes yet.

Focus entirely on creating a high-quality learning dataset that can later power the application.
