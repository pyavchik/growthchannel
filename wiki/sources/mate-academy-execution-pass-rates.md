---
type: source
tags: [interview, fundamentals, mate-academy, test-case, metrics]
url: https://mate.academy/en/study/qa/qa-manual/test-cases?learnItemsFilter=Theory&section=theory&theoryId=3891
ingested: 2026-05-09
---

# Mate Academy — Execution Rate & Pass Rate (theory)

Fourth theory page of the **Test Cases** lesson. Short page introducing two metrics for [[concepts/test-case|test case]] / [[concepts/test-suite|test suite]] runs.

> These indicators allow evaluation of the product's quality in numbers.

## The two metrics

### Execution rate

Number of *executed* test cases divided by number of *planned* test cases.

```
Execution rate = (Executed / Planned) * 100
```

> This coefficient should be around `90+%` (unexecuted test percentages must not include critical checks).

### Pass rate

Two formulas Mate gives, both valid:

```
Pass rate = (Passed / Executed) * 100
Pass rate = (Passed / Planned) * 100
```

> This rate should also be around `90%`. Not-passed test cases must not include critical checks.

## Quotes worth keeping

> Execution rate ... should be around 90+%. Unexecuted test percentages must not include critical checks.

> Not-passed test cases must not include critical checks.

## Open questions / gaps to chase

- **The two pass-rate formulas measure different things.**
  - `Passed / Executed` — quality of *what was tested*. Closer to "quality of the build."
  - `Passed / Planned` — quality + execution discipline. A team that planned 100 cases and ran 50, all of which passed, has 100% by the first formula and 50% by the second.
  - Mate doesn't say which to prefer. Worth flagging on the concept page.
- **The "90%" target is a heuristic, not universal.** Mature regulated software targets 100% on critical-path suites. Early-stage products may live at 70%. The number depends on context.
- **Pass rate is a single-snapshot metric.** Trend is what matters: a stable 85% is better than a 90% that's declining.
- **Pass rate vs other quality metrics** — Mate doesn't compare:
  - **Defect detection rate** — bugs found / total bugs (in test vs in prod).
  - **Code/test coverage** — % of code touched by tests.
  - **Reopen rate** — % of fixed bugs that come back. Already on [[concepts/bug-lifecycle]] open threads.
  - **Mean time to detect / mean time to resolve.**
- **The "exclude critical from the unexecuted/not-passed bucket" rule** is buried but important: you can't claim a 95% execution rate if the 5% that didn't run are the critical checks. The metric is meaningful only when calibrated against severity.
- Mate names no specific reporting tools. Most test management products ([[entities/testrail|TestRail]], [[entities/zephyr|Zephyr]], [[entities/qase|Qase]], [[entities/testlink|TestLink]]) compute these automatically.
