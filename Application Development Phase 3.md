# Phase 3 - Application Development (Revised)

## Goal

Build a lightweight, fully static learning platform that uses the generated optimization tasks, quizzes, hints, formulations, and solutions from Phase 2.

Students should be able to:

* Navigate through labs
* Solve exercises
* View mathematical formulations
* Reveal hints and solutions
* Take quizzes
* Track progress
* Prepare for exams

The application should be deployable on GitHub Pages without requiring a backend server.

---

# Technology Stack

Frontend

* React
* Vite
* TypeScript
* TailwindCSS
* Monaco Editor

Storage

* JSON Files
* Browser LocalStorage

No backend.

No FastAPI.

No database.

No authentication.

---

# Deployment Target

Primary Deployment:

* GitHub Pages

Optional Future Deployment:

* Vercel
* Netlify

---

# Application Structure

Home

Labs

Quiz Mode

Progress

Settings

---

# Dashboard

Display:

* Overall Course Progress
* Recent Activity
* Completed Labs
* Upcoming Topics

Example:

Overall Progress

67%

Lab Progress

Lab 3 ██████████

Lab 4 ████████░░

Lab 5 █████░░░░░

---

# Labs Page

Display all available labs.

Example:

Lab 3
Modeling and Solving Problems with Pyomo

Lab 4
Linear Optimization Formulation

Lab 5
Linear Duality

...

Lab 14
Conic Optimization

---

Each lab displays:

* Concepts Covered
* Difficulty
* Number of Tasks
* Completion Percentage

---

# Lab Detail Page

Each lab contains:

* Overview
* Concepts
* Tasks
* Quiz

Example:

Lab 7

Concepts

* Binary Variables
* Integer Variables
* Mixed Integer Constraints

Tasks

* Task 1
* Task 2
* Task 3

...

---

# Task Page

Primary learning screen.

Layout:

Left Panel

* Task Navigation
* Lab Navigation
* Task List

Center Panel

* Problem Description
* Mathematical Formulation
* Code Exercise

Right Panel

* Hints
* Notes
* Progress

---

# Task Tabs

Every task contains:

1. Problem
2. Formulation
3. Code
4. Hints
5. Solution
6. Explanation

---

# Problem Tab

Displays the real-world optimization scenario.

Examples:

* Hospital Scheduling
* Production Planning
* Warehouse Distribution
* Network Flow

---

# Formulation Tab

Displays:

Decision Variables

Objective Function

Constraints

Mathematical Model

This mirrors the derivation process shown in the original notebooks.

---

# Code Tab

Monaco Editor

Features:

* Python Syntax Highlighting
* Auto Indentation
* Copy / Paste
* Reset Exercise

Supports:

* Fill-in-the-Blank Tasks
* Debugging Tasks
* Formulation Tasks

---

# Hints Tab

Progressive Reveal System

Hint 1

Conceptual Hint

Hint 2

Mathematical Hint

Hint 3

Implementation Hint

Hint 4

Near-Solution Hint

Students choose when to reveal hints.

---

# Solution Tab

Locked by default.

Unlock Options:

* Manual Reveal
* After Multiple Attempts

Displays:

* Generated Solution
* Original Lab Solution

Side-by-side comparison available.

---

# Explanation Tab

Explains:

* Why the formulation works
* Why each constraint exists
* Interpretation of results
* Common mistakes

---

# Task Completion Logic

A task is marked complete when:

* Required blanks are correct

OR

* Expected answer matches

Store:

* Attempts
* Hints Used
* Completion Time

All progress stored in LocalStorage.

---

# Quiz Mode

Quiz Types:

* Lab Quiz
* Topic Quiz
* Final Exam Quiz

---

Example Final Exam

2 Linear Optimization Questions

2 Duality Questions

2 MILP Questions

2 Network Optimization Questions

2 Convex Optimization Questions

---

Quiz Results

Display:

* Score
* Topic Breakdown
* Weak Areas
* Recommended Review Labs

---

# Progress System

Track:

* Completed Tasks
* Quiz Scores
* Hints Used
* Completion Rate

Example:

Linear Optimization

85%

Network Optimization

60%

Conic Optimization

30%

Progress stored locally in the browser.

---

# Professor Mode

Special Learning Feature

Toggle:

Show Original Lab

Displays:

* Original Formulation
* Original Code
* Original Solution

Allows direct comparison with notebook material.

---

# Search System

Search:

* Labs
* Concepts
* Tasks
* Topics

Example:

Search: "Duality"

Results:

* Lab 5
* Lab 12
* Related Tasks
* Related Quizzes

---

# Data Flow

JSON Files

↓

React Application

↓

User Interaction

↓

LocalStorage

↓

Progress Persistence

---

# MVP Deliverables

* Dashboard
* Lab Navigation
* Task Viewer
* Monaco Editor
* Hint System
* Solutions
* Progress Tracking
* Quiz Mode
* Professor Mode
* Search Functionality

---

# Success Criteria

A student should be able to:

1. Open any lab.
2. Understand the mathematical formulation.
3. Complete optimization exercises.
4. Use hints when stuck.
5. Compare solutions with the original notebook.
6. Take quizzes.
7. Track learning progress.
8. Prepare for exams without reopening the notebooks.

---

# Future Expansion (Optional)

Potential future additions:

* FastAPI Backend
* User Accounts
* Cloud Sync
* AI Task Generation
* Adaptive Learning
* Shared Progress Across Devices

These are not required for the MVP.
