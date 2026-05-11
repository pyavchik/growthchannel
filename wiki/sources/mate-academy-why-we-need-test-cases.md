---
type: source
tags: [interview, fundamentals, mate-academy, test-case, workflow]
url: https://mate.academy/en/study/qa/qa-manual/test-cases?learnItemsFilter=Theory&section=theory&theoryId=3889
ingested: 2026-05-09
---

# Mate Academy — Why We Need Test Cases (theory)

Second theory page of the **Test Cases** lesson. Covers five reasons to use test cases, two anti-patterns to avoid, a workflow flow, and the first naming of dedicated **test management tools**.

## Why test cases (5 reasons)

1. **Provide quality for large products with many functions** — without instructions some features get tested often, others get forgotten.
2. **Rationalize and optimize testing time** — multiple testers can divide work by case ownership; planning becomes possible.
3. **Allow you to follow the progress of test execution** — see how fast/slow testing runs, current stage.
4. **Trace where bugs occur most frequently** — execution history shows which modules fail more.
5. **Partially or entirely substitute documentation** — a fully-described product via test cases is navigable without separate docs.

## Anti-patterns (2 explicit)

- **Don't make test cases dependent on each other.** If something has to be prepared, use a precondition. (Reinforces the "atomic, independent" point already on [[concepts/test-case]].)
- **Don't over-detail.** Excess detail kills maintainability.

## Workflow tips (6)

> The flow of work with test cases typically involves the following steps:
> [diagram referenced — image not described in text]

> Here are some tips from us:
>
> - Start writing at the **first phase (RA)** — you won't have enough time further.
> - Separate modules between QA engineers to avoid duplication.
> - Set the test cases for one functionality into test suites.
> - Use **test design techniques** to reduce the number of test cases and optimize coverage.
> - Show your test cases to your team — improves coverage.
> - Use test management tools to store cases: **TestRail, Zephyr, Qase, TestLink, etc.**

## NEW: First-named test management tools

This is the first time Mate names dedicated test management tools (distinct from bug trackers like Jira):

- **TestRail** — most-used dedicated test management product.
- **Zephyr** — Atlassian-ecosystem-friendly (Jira plugin or standalone).
- **Qase** — newer, modern product.
- **TestLink** — open-source, free.

## Quotes worth keeping

> Test cases trace in which functionality bugs occur more frequently.

> Don't make them dependent on each other. If something has to be prepared in the test case before execution — put it into the precondition.

> Start writing at the first phase (RA) — you won't have enough time further.

## Open questions / gaps to chase

- **"RA"** is an undefined abbreviation. Almost certainly **Requirements Analysis** — the early SDLC phase where requirements are reviewed before development. Mate is implicitly referencing the SDLC, which they haven't covered yet. Flag as an open thread (SDLC phases — likely a coming lesson).
- **"Test design techniques"** — referenced again (Mate has alluded to these on [[compatibility-testing]] and [[decomposition]] without ever covering them). Equivalence partitioning, boundary-value analysis, decision tables, pairwise testing, state-transition testing are the standard set. Likely a coming lesson; almost certainly a Tech-Check question.
- **Test execution history** as a metric layer — Mate mentions it but doesn't define metrics. Test pass rate, flake rate, time-to-execute, coverage trends are all senior-relevant. The next theory page in this lesson is "Execution & Pass rates" — likely covers some of this.
- **Reason 5** ("test cases substitute documentation") is contestable — many teams keep specs and tests separate; using tests as docs (BDD-style) is one approach but not universal. Worth a soft flag.
- The five reasons are real but Mate omits one of the most common: **regression safety net** — test cases are the institutional memory that catches regressions when developers change code. See [[regression-testing]].
