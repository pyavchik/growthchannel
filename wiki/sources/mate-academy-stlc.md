---
type: source
tags: [interview, fundamentals, mate-academy, stlc, test-plan, test-strategy, entry-exit-criteria]
url: https://mate.academy/en/study/qa/qa-manual/stlc?learnItemsFilter=Theory&section=theory&theoryId=3916
ingested: 2026-05-09
---

# Mate Academy — Software Testing Life Cycle (theory)

First theory page of the **STLC** lesson. Lesson sidebar: this page, QA & QC, Testing Principles, Summary, Useful links, Tech Check Questions.

## STLC Stages (Mate's six)

1. **Requirement Analysis**
2. **Test Planning**
3. **Test Case Development**
4. **Test Environment Setup**
5. **Test Execution**
6. **Test Cycle Closure**

### Requirement Analysis

> Here, the QA team may interact with various stakeholders, for example, clients, business analysts, technical leads, and system architects, to understand the requirements in detail.

Activities:

- Identify types of tests to be performed.
- Gather details about testing priorities and focus.
- Prepare the **requirement traceability matrix (RTM)**.
- Identify test environment details.

**Deliverable**: RTM.

### Test Planning

> A senior QA manager determines effort and cost estimates for the project and prepares and finalizes the **test plan**. Here, the **test strategy** is also determined.

**Inline definitions** Mate gives:

> **Test plan** is a detailed document that outlines the testing approach, objectives, scope, and approach for a specific testing project. It provides a roadmap for the testing process and includes specific details about the testing activities. The test plan is a more **tactical** document focusing on a specific project's testing process.

> **Test strategy** is a high-level document that outlines the overall approach, goals, and objectives of the testing process. It provides a broad overview of the testing process and includes information about the types of testing, the testing environment, the resources needed for testing, and the reporting requirements. The test strategy is a more **strategic** document that sets the direction for the testing process across multiple projects.

Activities:

- Preparation of test plan and strategy documents.
- Test tool selection.
- Test effort estimation.
- Resource planning, roles and responsibilities.

**Deliverable**: test plan document.

### Test Case Development

Activities:

- Create test cases and automation scripts (if applicable).
- Review and baseline test cases and scripts.
- Create test data (if a test environment is available).

**Deliverables**: test cases, scripts, test data.

### Test Environment Setup

Activities:

- Understand required architecture and environment; prepare hardware/software requirement list.
- Setup environment and test data.
- **Perform a smoke test on the build.**

(Smoke test inline-defined: "checks whether the critical functionalities of an application are working correctly and if the application is stable enough to proceed with further testing.")

**Deliverables**: environment ready, smoke test results.

### Test Execution

Activities:

- Execute tests as per plan.
- Document results, log defects.
- Map defects to test cases in RTM.
- Retest defect fixes.
- Track defects to closure.

**Deliverables**: completed RTM with execution status, updated test cases with results, defect reports.

### Test Cycle Closure

Activities:

- Evaluate cycle completion criteria (time, coverage, cost, business objectives, quality).
- Prepare test metrics.
- Qualitative and quantitative reporting to customer.
- Test result analysis (defect distribution by type and severity).

**Deliverable**: test metrics.

## Entry Criteria and Exit Criteria

Mate introduces this as a formal STLC concept.

> **Entry criteria** ensure the testing team has a stable environment and the necessary resources to conduct the testing activities.

Common entry criteria:

- Software build is available for testing.
- Test environment set up and ready.
- Necessary test data available.
- Testing tools installed and configured.
- Test plan and test cases reviewed and approved.
- Development team has completed unit testing.

> **Exit criteria** ensure that the testing team has thoroughly tested the software and it is ready for production release.

Common exit criteria:

- High-priority defects resolved.
- Test cases executed and pass successfully.
- Software meets user requirements and is fit for purpose.
- Performance meets requirements.
- Compatible with intended OSes/browsers/platforms.
- Documentation and reports complete.

## Closing summary

> So, our Testing documentation will be Test Strategy, Test Cases (in Test Suites), Checklists, Bug Reports, and RTM.

(Mate gives the QA documentation set in one sentence — the wiki should capture this.)

## Quotes worth keeping

> The test plan is a more tactical document focusing on a specific project's testing process.

> The test strategy is a more strategic document that sets the direction for the testing process across multiple projects.

> Entry criteria ensure the testing team has a stable environment and the necessary resources to conduct the testing activities.

> Exit criteria ensure that the testing team has thoroughly tested the software and it is ready for production release.

## Open questions / gaps to chase

- **STLC vs SDLC** — Mate doesn't make the parallel explicit, but this is the natural framing: STLC is the testing-side lifecycle that mirrors SDLC. Wiki should make the parallel explicit.
- **ISTQB STLC** has slightly different naming (5 phases): Test planning and control, Test analysis and design, Test implementation and execution, Evaluating exit criteria and reporting, Test closure activities. Mate's six-phase split is finer-grained but compatible. Worth a comparison.
- **Test Plan vs Test Strategy** — Mate's definition is good but the **tactical vs strategic** framing is sometimes contested:
  - Some sources treat **test strategy** as a *section* of the test plan (not a separate document).
  - Others treat **test strategy** as a per-project artifact (Mate's framing implies cross-project).
  - The wiki should note the variance.
- **IEEE 829** — the formal standard for test plan structure. Mate doesn't reference. ISTQB cites.
- The **closing summary on documentation** is interesting:
  - Test Strategy ✓
  - Test Cases in Test Suites ✓
  - **Checklists** ✓ (now properly cataloged with [[concepts/checklist]] in the wiki)
  - Bug Reports ✓
  - RTM ✓
  - But **Test Plan** is curiously *missing* from this closing summary even though it's a deliverable in stage 2. Mate inconsistency. Flag.
- **Multiple test cycles** — STLC describes one test cycle; in Agile/CI you run many cycles per release. Mate's framing is implicitly Waterfall-shaped. Worth a senior add.
- **Test cycle closure metrics** Mate names but doesn't enumerate beyond "defect distribution by type and severity." Real metrics: pass rate (already on the wiki), defect detection rate, test execution rate, escape rate, coverage. Worth cross-linking to [[execution-and-pass-rates]].
