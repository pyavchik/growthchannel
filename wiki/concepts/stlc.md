---
type: concept
tags: [fundamentals, stlc, sdlc, process, methodology]
sources: 1
updated: 2026-05-09
---

# Software Testing Life Cycle (STLC)

The **lifecycle of a testing engagement** — the sequenced stages a QA team works through, from understanding requirements to closing the test cycle. ([[sources/mate-academy-stlc]])

The natural parallel to [[sdlc]]: where SDLC is "how the product is built," STLC is "how the testing happens around it."

## STLC ↔ SDLC

```
SDLC                 STLC
────                 ────
Requirements   ◄───  Requirement Analysis
Design                Test Planning
Implementation        Test Case Development
                      Test Environment Setup
Verification    ◄───  Test Execution
Maintenance           Test Cycle Closure
```

In sequential models ([[waterfall-model]], [[v-model]]) the two lifecycles run in lockstep. In iterative models ([[agile]], [[scrum]], [[kanban]]) they overlap and interleave per sprint or per item.

## The six stages (Mate's framing)

| # | Stage | Deliverable |
|---|---|---|
| 1 | **Requirement Analysis** | [[requirements-traceability-matrix\|RTM]] |
| 2 | **Test Planning** | [[test-plan]] |
| 3 | **Test Case Development** | [[test-case\|Test cases]], scripts, [[test-data]] |
| 4 | **Test Environment Setup** | Configured environment + [[smoke-testing\|smoke test]] results |
| 5 | **Test Execution** | Completed RTM with status, updated test cases, [[bug-report\|defect reports]] |
| 6 | **Test Cycle Closure** | Test metrics |

### 1. Requirement Analysis

QA interacts with stakeholders (clients, BAs, tech leads, architects) to *understand* the requirements — not just to read them. Outputs are the test types/priorities and the [[requirements-traceability-matrix|RTM]]. This is *also* where requirement defects are caught — surfacing ambiguities before code is the highest-leverage QA work.

### 2. Test Planning

Owned by the senior QA manager. Two artifacts:

- [[test-plan]] — *tactical* per-project document.
- [[test-strategy]] — *strategic* cross-project direction.

Plus tool selection, effort estimation, resource planning.

### 3. Test Case Development

Create test cases (and automation scripts where applicable). Review and baseline. Create test data. The test design techniques ([[equivalence-class-testing]], [[boundary-value-analysis]], [[decision-table-testing]], [[state-transition-testing]], [[pairwise-testing]]) all live here.

### 4. Test Environment Setup

Hardware, software, data. Ends with a **smoke test on the build** — the gate that confirms the environment + build are stable enough to start serious testing. ([[smoke-testing]])

### 5. Test Execution

Run cases. Log defects. Map defects to test cases in the RTM. Retest fixes ([[retesting]]). Track defects through the [[bug-lifecycle|lifecycle]] to closure.

### 6. Test Cycle Closure

Compile metrics ([[execution-and-pass-rates]], plus defect distribution by type and severity). Report qualitatively and quantitatively. **Run a retrospective** — what to do differently next cycle.

## Entry and Exit Criteria — the formal stage gates

Two senior-level concepts Mate explicitly introduces. ([[entry-and-exit-criteria]])

- **Entry criteria** — what must be true to *start* a testing stage.
- **Exit criteria** — what must be true to declare the stage *done*.

Without explicit criteria, "ready" and "done" are subjective. Senior testers define them up front and write them into the [[test-plan]].

## QA documentation set (Mate's closing summary)

> Our Testing documentation will be Test Strategy, Test Cases (in Test Suites), Checklists, Bug Reports, and RTM.

The wiki has all five:

- [[test-strategy]]
- [[test-case]] in [[test-suite]]
- [[checklist]]
- [[bug-report]]
- [[requirements-traceability-matrix]]

(Note: Mate's closing summary curiously omits the **Test Plan** even though they make it a separate deliverable in stage 2. Consistency lapse.)

## STLC in Agile

Mate's six-stage framing reads as Waterfall-shaped — sequential, single-cycle. Reality in Agile:

- All six stages happen *every sprint*, compressed.
- Requirement Analysis = grooming / refinement.
- Test Planning happens at sprint planning, not as a separate phase.
- Test Case Development happens alongside development within the sprint.
- Test Environment Setup is amortized via stable CI environments.
- Test Execution runs continuously per build.
- Test Cycle Closure happens at the sprint review/retro.

The names stay; the cadence changes from "once per project" to "once per sprint."

## ISTQB STLC vs Mate's STLC

ISTQB defines five fundamental test process activities (different naming, similar shape):

| Mate (6) | ISTQB (5) |
|---|---|
| Requirement Analysis | Test planning and control |
| Test Planning | (combined above) |
| Test Case Development | Test analysis and design |
| Test Environment Setup | Test implementation and execution |
| Test Execution | (combined above) |
| Test Cycle Closure | Evaluating exit criteria + Test closure |

Mate's split is finer-grained (separating planning from analysis); ISTQB combines the early stages and splits closure. Both are acceptable in interviews — name your framework when answering.

## Related

- [[sdlc]] — the development-side lifecycle this parallels.
- [[test-plan]], [[test-strategy]] — the artifacts of stage 2.
- [[requirements-traceability-matrix]] — the artifact of stage 1.
- [[entry-and-exit-criteria]] — formal stage gates.
- [[execution-and-pass-rates]] — closure-stage metrics.
- [[smoke-testing]] — the environment-setup gate.
- [[bug-lifecycle]] — defects flow through this within stage 5.

## Open threads

- **IEEE 829** — formal test documentation standard; defines structure for test plan, test design, test case, test report. Worth ingesting.
- **ISTQB Foundation Level Syllabus** — primary source for the alternative phase naming. Worth ingesting.
- **STLC metrics deep dive** — escape rate, MTTD/MTTR, defect detection rate, defect leakage, test execution velocity. Senior topic.
- **STLC in DevOps** — continuous testing, shift-right (production observability as part of STLC). Modern extension; not yet sourced.
