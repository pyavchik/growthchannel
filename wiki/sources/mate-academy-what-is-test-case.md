---
type: source
tags: [interview, fundamentals, mate-academy, test-case, test-design]
url: https://mate.academy/en/study/qa/qa-manual/test-cases?learnItemsFilter=Theory&section=theory&theoryId=3888
ingested: 2026-05-09
---

# Mate Academy — What is Test Case (theory)

First theory page of the **Test Cases** lesson. Sidebar: What is Test Case (this page), Why we need Test Cases, Test Cases structure, Execution & Pass rates, Summary, Tech-check Questions.

## Definitions

### Test case

> A set of **input information**, **execution conditions**, and **expected results** that are designed for a specific purpose. Test cases include examinations of a specific software path or verification of compliance with special requirements.

> A single piece of test documentation that says how a particular element of the program should function. **There are no standards for how big or small a test case should be.**

> Used, for example, to exercise a particular program path (sequences of user and system actions) or to verify compliance with a specific requirement.

### Test Suite

> A set of Test Cases that are intended for testing certain functionality. For example, Test Suite for testing the login form, registration or for testing smoke, or Regression Test Suite.

## Quotes worth keeping

> Test case is a single piece of test documentation that says how a particular element of the program should function.

> There are no standards for how big or small a test case should be.

> A Test Suite is a set of Test Cases intended for testing certain functionality.

## Open questions / gaps to chase

- Mate's definition is structural (inputs / conditions / expected results) and silent on:
  - **Test case ID** — every tracker has one.
  - **Steps** as a separately addressable element (vs lumped into "input information").
  - **Postcondition / cleanup** — what state the system should be left in.
  - **Author / date / version metadata.**
  - These are common in test management tools (TestRail, Zephyr, Xray).
- The "no standards for size" claim is *technically* true but practically misleading. Senior teams have an *implicit* size guideline: one test case per logical assertion, atomic enough to fail for one reason. A 30-step test case mixing five behaviors is a red flag, not a virtue.
- Mate doesn't distinguish:
  - **Test case** — documented procedure.
  - **Test script** — automated implementation of a test case.
  - **Test charter** — a goal for an exploratory testing session.
  - These are commonly confused; senior interviews care about the difference.
- The relationship between **test case** and **test suite** is one-to-many here, but real systems also have:
  - **Test plan** — higher-level strategy document (which suites we'll run, when, why).
  - **Test cycle / test run** — an execution instance of a suite at a point in time.
- The wiki has used "test case" terminology in many prior pages ([[concepts/scripted-testing]], [[concepts/regression-testing]], [[concepts/smoke-testing]], [[concepts/sanity-testing]], [[concepts/retesting]]) without a definition. This source closes that retroactive gap.
