---
type: source
tags: [interview, fundamentals, mate-academy, test-plan, suspension-criteria]
url: https://mate.academy/en/study/qa/qa-manual/test-plan?learnItemsFilter=Theory&section=theory&theoryId=797
ingested: 2026-05-09
---

# Mate Academy — Test Plan (theory)

The single content theory page of the **Test Plan** lesson — Mate's deep-dive on creating a test plan, paired with a Useful Links page. Sidebar has only 2 items.

## Definition (with light variation from STLC version)

> **Test plan** is a detailed document describing the **test strategy, objectives, schedule, estimation, deliverables, and resources required** for testing.

(The STLC lesson said "approach, objectives, scope, and approach for a specific testing project" — slightly different wording. Same idea.)

## Why test plans

> Test plans are created to:
>
> - **Help** people outside the test team (devs, business managers, customers) **understand** the testing details.
> - **Guide** thinking — like a rule book to follow.
> - **Document** important aspects (estimation, scope, strategy) for management review and reuse.

## Mate's 8 steps for creating a test plan

### Step 1. Analyze the Product

Three guiding questions:

- *Who will use the product?*
- *What is it used for?*
- *How will it work?*

### Step 2. Develop Test Strategy

> Includes the project's testing objectives and the means to achieve them; testing effort and costs.

Activities:

- Define scope of testing.
- Identify testing type.
- Document risks and issues.
- Create test logistics.

> ⚠️ **This contradicts the STLC lesson's framing** — there, Test Strategy was a *separate, cross-project document* distinct from the test plan. Here, it's a *step inside* developing the plan. Mate's internal inconsistency. (See the wiki's [[concepts/test-strategy]] page where the variance is already flagged.)

### Step 3. Define Test Objective

- List all software features (functionality, performance, GUI, etc.) needing testing.
- Set the goal of the test based on those features.

### Step 4. Define Test Criteria

> Test criteria are the conditions or requirements that must be met for the software or application to be considered acceptable or "pass" the testing process.

Mate names **two** criteria types:

- **Suspension criteria** — *"specifies the critical suspension criteria for a test. If the suspension criteria are met during testing, the active test cycle will be suspended until the criteria are resolved."*
- **Exit criteria** — *"specifies the criteria denoting successful test phase completion. ... For example, 95% of all critical test cases must pass."*

> In this step, **execution rate must be 100% unless a clear reason is given**. **Pass rate depends on project scope**, but achieving a high pass rate is a goal.

### Step 5. Resource Planning

- Human resource planning.
- System resource planning.

### Step 6. Plan Test Environment

> A testing environment is a setup of software and hardware on which the testing team executes test cases. The test environment consists of **real business and user environment**, as well as physical environments, such as servers and frontend running environment.

Three guiding questions:

- *What is the maximum user connection that this product can handle at the same time?*
- *What are the hardware and software requirements to install this product?*
- *Does the user's computer need any particular setting to use our product?*

### Step 7. Schedule and Estimation

> Effective scheduling and estimation help to ensure that the testing process is completed on time and within budget.

### Step 8. Test Deliverables

> Test deliverables are the artifacts produced during the testing process that provide evidence of the testing efforts and the software or application's quality.

## Quotes worth keeping

> Test plan is a detailed document describing the test strategy, objectives, schedule, estimation, deliverables, and resources required for testing.

> Suspension specifies the critical suspension criteria for a test. If the suspension criteria are met during testing, the active test cycle will be suspended until the criteria are resolved.

> Execution rate must be 100% unless a clear reason is given.

## Slide deck

- https://docs.google.com/presentation/d/1Xl02Ur9-FOPOYpn1bnS80piRaieJs3tbpZdKKAYh2QI/edit?usp=sharing

## Open questions / gaps to chase

- ⚠️ **NEW concept: Suspension criteria.** Mate introduces it for the first time here. Pairs with entry/exit criteria as the third gate type. The wiki's [[concepts/entry-and-exit-criteria]] page should be expanded to a *triplet*: entry, suspension, exit. (ISTQB also lists these as the standard three.)
- ⚠️ **Mate inconsistency surfaced**: this lesson positions **Test Strategy as Step 2 of the Test Plan**. The STLC lesson positioned them as **separate documents** (test strategy = cross-project, test plan = per-project). The wiki already noted this variance on [[concepts/test-strategy]]; Mate confirms the inconsistency by holding both views across two lessons.
- **Mate's 8 steps aren't an industry standard** — they're Mate's pedagogical organization. IEEE 829 has different sections; ISTQB's test plan structure is different. Worth noting.
- **The "execution rate must be 100%" claim** is an Exit-criteria-style absolute that contradicts real-world experience — many teams ship with 95–98% execution. Mate's claim is overstated.
- Test plan as a *living document* (Agile reality) vs as a written-once document (Mate's framing). Senior add.
