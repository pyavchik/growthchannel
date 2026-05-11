---
type: concept
tags: [fundamentals, stlc, test-plan, documentation, planning]
sources: 2
updated: 2026-05-09
---

# Test Plan

A **detailed, tactical document** that outlines the testing approach, objectives, scope, and approach for a specific testing project. ([[sources/mate-academy-stlc]])

> The test plan is a more **tactical** document focusing on a specific project's testing process.

The output of stage 2 of the [[stlc|STLC]] (Test Planning).

## What goes in a test plan

Mate doesn't enumerate the sections; the standard structure (per IEEE 829 and ISTQB) is:

1. **Test plan identifier** — name, version.
2. **Introduction** — what's being tested, why.
3. **Test items** — the specific software components / features.
4. **Features to be tested** — in scope.
5. **Features NOT to be tested** — explicit out-of-scope. Senior practice: writing these out forces clarity.
6. **Approach** — strategies, techniques, tooling.
7. **Pass/fail criteria** — see [[entry-and-exit-criteria]].
8. **Suspension and resumption criteria** — when to stop a test run; when to restart.
9. **Test deliverables** — what the QA team will produce.
10. **Testing tasks** — specific activities.
11. **Environmental needs** — hardware, software, network.
12. **Responsibilities** — who does what.
13. **Staffing and training needs**.
14. **Schedule** — milestones, dependencies.
15. **Risks and contingencies**.
16. **Approvals** — who signs off.

(IEEE 829 framing; not all teams use all sections.)

## Test plan vs test strategy

The two are paired but distinct:

| | [[test-plan]] | [[test-strategy]] |
|---|---|---|
| Scope | One project | Cross-project, organizational |
| Granularity | Tactical (this release) | Strategic (the team's approach generally) |
| Audience | The team running this test cycle | The organization |
| Update cadence | Per project / release | Per organizational change |

Some sources treat the test strategy as a *section* of the test plan. Senior interview answer: name your team's convention.

## Where it sits in STLC

```
Stage 1: Requirement Analysis     →  RTM
Stage 2: Test Planning            →  TEST PLAN  ← here
Stage 3: Test Case Development    →  Test cases, scripts, data
Stage 4: Test Environment Setup   →  Environment + smoke results
Stage 5: Test Execution           →  Defect reports
Stage 6: Test Cycle Closure       →  Test metrics
```

The Test Plan is the document *the rest of STLC executes against*. If the plan is wrong, every later stage compounds the error.

## How to create one — Mate's 8-step process

Mate's dedicated *Test Plan* lesson gives an 8-step authoring process. ([[sources/mate-academy-test-plan-detailed]])

| Step | What to do |
|---|---|
| 1. **Analyze the product** | Who will use it? What for? How does it work? |
| 2. **Develop test strategy** | Objectives, scope, types, risks, logistics, effort, costs |
| 3. **Define test objective** | Features to test + the goals |
| 4. **Define test criteria** | [[entry-and-exit-criteria\|Suspension and exit criteria]] |
| 5. **Resource planning** | Human and system |
| 6. **Plan test environment** | Hardware/software/data; capacity questions |
| 7. **Schedule and estimation** | Milestones, time, budget |
| 8. **Test deliverables** | Artifacts the test cycle will produce |

> ⚠️ **Mate inconsistency to know about for interviews.** Step 2 positions **Test Strategy as a *step inside* the Test Plan**. The STLC lesson positioned [[test-strategy|Test Strategy]] as a *separate, cross-project document*. Both views exist in industry; Mate uses both depending on the lesson. Senior interview answer: "Some sources treat the strategy as a section of the plan; some as a separate cross-project document. My team did [X]."

The 8 steps are Mate's pedagogical organization — **not an industry standard** (IEEE 829 and ISTQB structure plans differently). Useful as a checklist, not as a canon.

## Senior tips

- **"Features NOT to be tested" is the most valuable section** — explicit out-of-scope statements protect the team from creep and stakeholder expectations.
- **Tie risks to test priority.** A risks section that doesn't change what tests get run is theater.
- **Living document.** In Agile, the test plan is updated per sprint, not written once and frozen.
- **Pair with [[entry-and-exit-criteria]]** — they're inputs to the plan.

## Related

- [[stlc]] — parent process; Test Planning is stage 2.
- [[test-strategy]] — the higher-level paired document.
- [[entry-and-exit-criteria]] — included as pass/fail criteria.
- [[requirements-traceability-matrix]] — input from stage 1.
- [[test-case]] — produced from the plan in stage 3.

## Open threads

- **IEEE 829** test documentation standard — primary source not yet ingested.
- **Test plan templates** — many organizations have organizational templates worth a topic page.
- **Master Test Plan vs Level Test Plan** — IEEE 829's hierarchy (one master, multiple per-level plans for unit/integration/system/acceptance). Senior depth.
