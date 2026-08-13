---
name: design-review-fix
description: "Use when reviewing a web page or UI for design issues, correcting visual inconsistencies, fixing frontend bugs, and validating that the result matches the intended design and behavior."
---

# Design Review, Correction, and Bug Fixes

## Purpose

Review UI and frontend implementation for design drift, logic errors, and quality issues. Fix the root cause with the smallest safe change, keep the visual intent intact, and verify the outcome before finishing.

## When to Use

Use this skill when you need to:
- review a page or component for visual inconsistencies or broken layout
- fix CSS, HTML, or JavaScript issues in a frontend project
- debug a behavior that is inconsistent with the intended design
- validate whether a fix is correct across common breakpoints and interaction states
- improve polish without broad, unrelated refactors

## Workflow

### 1. Define the target

Start by clarifying the expected result:
- what is the page or component supposed to look like?
- what is broken or inconsistent?
- what device, viewport, or state is affected?
- is the issue visual, responsive, interaction-based, accessibility-related, or functional?

If the request is ambiguous, confirm the expected outcome before editing.

### 2. Inspect the evidence

Review the relevant files and interface behavior:
- read the HTML structure, CSS rules, and JavaScript handlers tied to the issue
- open the page in the browser or run a local preview
- inspect selectors, spacing, layout rules, breakpoints, and event handlers
- check whether the bug is caused by missing styles, conflicting rules, state logic, or DOM assumptions

Prefer direct evidence from the implementation and the rendered result over guessing.

### 3. Reproduce and isolate the root cause

Verify the bug or defect before fixing it:
- reproduce the issue in the current codebase
- confirm whether it is a layout issue, styling issue, logic bug, state bug, or missing validation
- trace the data flow or render path to the exact source of the defect
- identify what changed or what assumptions are no longer valid

If the issue is visual, focus on the component and style cascade. If it is behavioral, focus on the event flow, state updates, and DOM interactions.

### 4. Choose the fix type by issue category

#### Visual design issue
- adjust spacing, alignment, typography, contrast, borders, shadows, or layout structure
- keep design consistency with the surrounding UI rather than introducing a one-off style
- avoid unrelated visual changes outside the affected area

#### Responsive or layout bug
- inspect media queries, flex/grid behavior, overflow, and width constraints
- test the relevant breakpoints and container sizes
- fix the minimum necessary rule set to restore intended layout without destabilizing the rest of the page

#### Interaction or logic bug
- inspect event listeners, conditional logic, timing, state changes, and DOM queries
- check for incorrect assumptions about element existence, values, or asynchronous updates
- keep the fix narrow and targeted to the failing behavior

#### Accessibility issue
- ensure focus states, contrast, semantic structure, and keyboard support remain usable
- fix the root issue without harming the overall design and behavior

### 5. Apply a minimal, high-quality fix

Implementation rules:
- make the smallest change that resolves the cause
- do not broaden scope or clean up unrelated code during a bug fix
- preserve the existing design language and functionality unless the task explicitly asks for redesign
- prefer clear, maintainable code over clever but brittle patches

### 6. Validate the change

Check the result using the relevant proof:
- open the affected page or component in the browser
- verify the original bug no longer occurs
- validate the expected behavior in the relevant state or breakpoint
- test for regressions in nearby UI and interactions
- check console errors and visible warnings when applicable

### 7. Report the outcome clearly

Before finishing, summarize:
- the root cause identified
- what changed and why
- which files or components were adjusted
- how the fix was validated
- any remaining limitations or follow-up items

## Decision Points

Use this branching logic:
- If the issue is a pure visual mismatch, fix the styling and verify alignment, spacing, and typography.
- If the issue is a behavioral bug, trace the event or state flow and repair the root logic.
- If the issue appears only on mobile or a specific breakpoint, inspect container sizing and media query behavior.
- If the issue affects accessibility, prioritize semantic correctness, focus behavior, and readable contrast.
- If the issue has multiple symptoms, fix the shared cause rather than patching each visible symptom separately.

## Quality Criteria

A fix is complete only when all of the following are true:
- the problem is reproduced or clearly understood from evidence
- the root cause is identified before patching
- the edit is minimal, targeted, and consistent with the current design system
- the fix works in the relevant browser state and viewport
- no obvious nearby regressions were introduced
- the final result is documented with validation evidence

## Completion Checklist

- [ ] expected behavior is clearly defined
- [ ] issue is reproduced or inspected with evidence
- [ ] root cause has been identified
- [ ] fix is minimal and directly tied to the cause
- [ ] affected UI states and breakpoints were checked
- [ ] final validation confirms the issue is resolved
- [ ] summary explains the fix and verification result

## Example Prompts

- "Review this page for spacing and alignment issues and fix them."
- "Find and fix the broken mobile layout caused by the section container."
- "Debug the button interaction and correct the JavaScript state bug."
- "Compare the current UI to the design intent and correct the visual discrepancies."
- "Fix the rendering issue without widening scope or changing unrelated components."

## Good Practice

- fix the cause, not merely the symptom
- keep the solution scoped to the affected component or flow
- test the actual interface behavior, not just the code path
- prefer small, reviewable changes over broad rewrites
- leave the project in a cleaner and more stable state than before
